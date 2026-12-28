import * as PgClient from "@effect/sql-pg/PgClient";
import * as Drizzle from "drizzle-orm/effect-postgres";
import { Reactivity } from "effect/reactivity";
import type { Connection } from "effect/sql/SqlConnection";
import { makeTestPgClient } from "../../../lib/database/__tests__/fixtures.js";
import { relations } from "../../../lib/database/definitions/relations.js";
import { TestClock } from "effect/testing";
import { describe, expect, it } from "@effect/vitest";
import { DateTime, Effect, Layer, Schema, Stream } from "effect";
import { SecureRandom } from "effect/crypto";
import { vi } from "vitest";

import { Subject } from "../../subjects/schema.js";
import {
  SubscriptionWithSubject,
  SubscriptionWithEvents,
} from "../../subscriptions/schema.js";

import { Users } from "../../users/service.js";
import { User } from "../../users/schema.js";
import { EventId } from "../schema.js";
import { Events, EventsLayer, EventWithParticipants } from "../service.js";
import { Database } from "../../../lib/database/service.js";
import { Id, IdLayer } from "../../../lib/id/service.js";

const user = Schema.decodeUnknownSync(User)({
  id: "00000000-0000-4000-8000-000000000001",
  email: "user@example.com",
  timezone: "America/New_York",
  name: null,
  emailVerified: true,
  unsubscribeToken: "00000000-0000-4000-8000-000000000002",
  createdAt: new Date("2026-01-01"),
  updatedAt: new Date("2026-01-01"),
});
const team = (id: string, name: string) =>
  Schema.decodeUnknownSync(Subject)({
    id,
    _tag: "sports_team",
    details: {
      _tag: "sports_team",
      league: { id: "nba", conferenceId: "east" },
      display: name,
      name,
      location: name,
      abbreviation: "NBA",
    },
  });
const celtics = team("00000000-0000-4000-8000-000000000003", "Boston Celtics");
const knicks = team("00000000-0000-4000-8000-000000000004", "New York Knicks");
const pick = (subject: Subject) =>
  Schema.decodeUnknownSync(SubscriptionWithSubject)({
    id: subject.id,
    subjectId: subject.id,
    userId: user.id,
    subject,
    schedule: { _tag: "fixed_local_time", sendAtSecondsLocal: 32400 },
    lastSentAt: null,
  });
const game = (id: string, startsAt: string) =>
  Schema.decodeUnknownSync(EventWithParticipants)({
    id,
    startsAt,
    _tag: "sports_game",
    availability: "active",
    sourceId: `sports_game:manual:${id}`,
    details: { _tag: "sports_game", leagueId: "nba" },
    participants: [
      {
        id: "00000000-0000-4000-8000-000000000011",
        eventId: id,
        _tag: "sports_game",
        details: { _tag: "sports_game", title: "Boston Celtics", role: "home" },
      },
    ],
  });
const utc = Schema.decodeUnknownSync(Schema.DateTimeUtcFromString);

describe("user schedule", () => {
  const fixture = (rows: readonly SubscriptionWithEvents[]) => {
    const encoded = Schema.encodeSync(Schema.Array(SubscriptionWithEvents))(
      rows,
    );
    // Let Drizzle compile the relation and decode the driver's positional rows.
    const execute = vi.fn<Connection["executeValues"]>(() =>
      Effect.succeed(
        encoded.map((row) => [
          row.id,
          row.userId,
          row.subjectId,
          row.schedule,
          row.lastSentAt,
          row.subject,
          row.events,
        ]),
      ),
    );
    const database = Layer.effect(
      Database,
      Effect.gen(function* () {
        const client = yield* makeTestPgClient({
          execute: () => Effect.die("Unexpected object query"),
          executeValues: execute,
          executeValuesUnprepared: () =>
            Effect.die("Unexpected unprepared array query"),
          executeRaw: () => Effect.die("Unexpected raw query"),
          executeUnprepared: () => Effect.die("Unexpected unprepared query"),
          executeStream: () => Stream.die("Unexpected stream"),
        });
        return yield* Drizzle.makeWithDefaults({ relations }).pipe(
          Effect.provideService(PgClient.PgClient, client),
        );
      }).pipe(Effect.provide(Reactivity.layer)),
    );
    const layer = EventsLayer.pipe(
      Layer.provide([
        database,
        Layer.mock(Id, {}),
        Layer.mock(Users, { get: () => Effect.succeed(user) }),
      ]),
    );
    return { execute, layer };
  };

  it.effect(
    "reads the whole roster once across DST and preserves shared events, order and empty feeds",
    () => {
      const shared = game(
        "00000000-0000-4000-8000-000000000010",
        "2026-03-09T23:00:00.000Z",
      );
      const earlier = game(
        "00000000-0000-4000-8000-000000000020",
        "2026-03-08T06:00:00.000Z",
      );
      const idle = team("00000000-0000-4000-8000-000000000005", "Idle");
      const rows = [
        { ...pick(celtics), events: [earlier, shared] },
        { ...pick(idle), events: [] },
        { ...pick(knicks), events: [shared] },
      ];
      const { execute, layer } = fixture(rows);
      return Effect.gen(function* () {
        yield* TestClock.setTime(
          DateTime.toEpochMillis(utc("2026-03-08T12:00:00.000Z")),
        );
        const events = yield* Events;
        expect(yield* events.listForUser(user.id)).toEqual(rows);
        expect(execute).toHaveBeenCalledOnce();
        const [sql, params] = execute.mock.calls[0] ?? [];
        expect(sql).toContain('from "subscriptions"');
        expect(sql).toContain('join "subject_events"');
        expect(sql).toContain('from "participants"');
        expect(sql).toMatch(/order by "\w+"\."starts_at" asc, "\w+"\."id" asc/);
        expect(params).toEqual(
          expect.arrayContaining([
            user.id,
            "active",
            "2026-03-08T05:00:00.000Z",
            "2026-03-22T04:00:00.000Z",
          ]),
        );
      }).pipe(Effect.provide(layer));
    },
  );

  it.effect("returns an empty schedule for an empty roster", () => {
    const { execute, layer } = fixture([]);
    return Effect.gen(function* () {
      const events = yield* Events;
      expect(yield* events.listForUser(user.id)).toEqual([]);
      expect(execute).toHaveBeenCalledOnce();
    }).pipe(Effect.provide(layer));
  });
});

describe("batched event writes", () => {
  const makeEventInput = (index: number) => {
    const suffix = String(index).padStart(12, "0");
    const id = EventId.make(`00000000-0000-4000-8000-${suffix}`);
    return {
      id,
      _tag: "sports_game" as const,
      sourceId: Schema.decodeSync(EventWithParticipants.fields.sourceId)(
        `sports_game:manual:${id}`,
      ),
      startsAt: utc("2026-10-10T18:00:00.000Z"),
      availability: "active" as const,
      details: { _tag: "sports_game" as const, leagueId: "nba" as const },
    };
  };

  it.effect("chunks upsert at 500 rows and short-circuits empty input", () =>
    Effect.gen(function* () {
      const insertedBatches: number[] = [];
      const insert = vi.fn(() => ({
        values: (rows: readonly unknown[]) => {
          insertedBatches.push(rows.length);
          return {
            onConflictDoUpdate: () => ({
              returning: () => Effect.succeed(rows),
            }),
          };
        },
      }));

      const layer = EventsLayer.pipe(
        Layer.provide([
          Layer.mock(Users, {}),
          Layer.mock(Id, {}),
          // lint(anti-slop/require-safety-comment-for-type-assertion): This test only invokes insert on Database; other Drizzle methods are never accessed.
          // oxlint-disable-next-line anti-slop/no-chained-type-assertions -- This fixture intentionally omits unused Drizzle methods.
          Layer.succeed(Database, { insert } as unknown as Database),
        ]),
      );

      const events = yield* Events.pipe(Effect.provide(layer));
      expect(yield* events.upsert([])).toEqual([]);
      expect(insert).not.toHaveBeenCalled();

      const batch = Array.from({ length: 502 }, (_, index) =>
        makeEventInput(index + 1),
      );
      const upserted = yield* events.upsert(batch);
      expect(upserted).toHaveLength(502);
      expect(insertedBatches).toEqual([500, 2]);
    }),
  );

  it.effect(
    "replaces participants in one transaction, clearing empty-participant events and chunking inserts",
    () =>
      Effect.gen(function* () {
        const deletedChunks: number[] = [];
        const insertedChunks: number[] = [];
        const transaction = vi.fn((body: () => Effect.Effect<void>) => body());
        const del = vi.fn(() => ({
          where: () => {
            deletedChunks.push(1);
            return Effect.void;
          },
        }));
        const insert = vi.fn(() => ({
          values: (rows: readonly unknown[]) => {
            insertedChunks.push(rows.length);
            return Effect.void;
          },
        }));

        const layer = EventsLayer.pipe(
          Layer.provide([
            Layer.mock(Users, {}),
            IdLayer.pipe(Layer.provide(SecureRandom.layerWebCrypto)),
            // lint(anti-slop/require-safety-comment-for-type-assertion): This test only invokes transaction, delete, and insert on Database; other Drizzle methods are never accessed.
            // oxlint-disable-next-line anti-slop/no-chained-type-assertions -- This fixture intentionally omits unused Drizzle methods.
            Layer.succeed(Database, {
              transaction,
              delete: del,
              insert,
            } as unknown as Database),
          ]),
        );

        const events = yield* Events.pipe(Effect.provide(layer));
        yield* events.setParticipants([]);
        expect(transaction).not.toHaveBeenCalled();

        const clearedEventId = EventId.make(
          "00000000-0000-4000-8000-000000000999",
        );
        yield* events.setParticipants([
          {
            eventId: clearedEventId,
            participants: [
              {
                _tag: "sports_game" as const,
                details: {
                  _tag: "sports_game" as const,
                  title: "Boston Celtics",
                  role: "home" as const,
                },
              },
            ],
          },
          { eventId: clearedEventId, participants: [] },
        ]);
        expect(transaction).toHaveBeenCalledTimes(1);
        expect(deletedChunks).toHaveLength(1);
        expect(insertedChunks).toEqual([]);

        const entries = Array.from({ length: 501 }, (_, index) => ({
          eventId: makeEventInput(index + 1).id,
          participants: [
            {
              _tag: "sports_game" as const,
              details: {
                _tag: "sports_game" as const,
                title: "Boston Celtics",
                role: "home" as const,
              },
            },
          ],
        }));

        yield* events.setParticipants(entries);
        expect(transaction).toHaveBeenCalledTimes(2);
        expect(deletedChunks).toHaveLength(3);
        expect(insertedChunks).toEqual([500, 1]);
      }),
  );
});
