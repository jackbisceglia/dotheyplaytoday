import { describe, expect, it } from "@effect/vitest";
import { Effect, Layer, Schema } from "effect";
import { vi } from "vitest";

import { Database } from "../../../lib/database/service.js";
import { EventId } from "../../events/schema.js";
import { Subject, SubjectId } from "../schema.js";
import { Subjects, SubjectsLayer } from "../service.js";

const makeTeam = (index: number) => {
  const suffix = String(index).padStart(12, "0");
  return Schema.decodeSync(Subject)({
    id: `00000000-0000-4000-8000-${suffix}`,
    _tag: "sports_team",
    details: {
      _tag: "sports_team",
      league: { id: "nba", conferenceId: "east" },
      display: `Team ${String(index)}`,
      name: `Team ${String(index)}`,
      location: "City",
      abbreviation: "NBA",
    },
  });
};

describe("batched subject writes", () => {
  it.effect("chunks upsert, addToFeed, and removeFromFeeds at 500 rows", () =>
    Effect.gen(function* () {
      const upsertChunks: number[] = [];
      const feedChunks: number[] = [];
      const deleteChunks: number[] = [];

      const insert = vi.fn(() => ({
        values: (rows: readonly unknown[]) => ({
          onConflictDoUpdate: () => {
            upsertChunks.push(rows.length);
            return {
              returning: () => Effect.succeed(rows),
            };
          },
          onConflictDoNothing: () => {
            feedChunks.push(rows.length);
            return Effect.void;
          },
        }),
      }));
      const del = vi.fn(() => ({
        where: () => {
          deleteChunks.push(1);
          return Effect.void;
        },
      }));

      const layer = SubjectsLayer.pipe(
        Layer.provide(
          // lint(anti-slop/require-safety-comment-for-type-assertion): This test only invokes insert and delete on Database; other Drizzle methods are never accessed.
          // oxlint-disable-next-line anti-slop/no-chained-type-assertions -- This fixture intentionally omits unused Drizzle methods.
          Layer.succeed(Database, {
            insert,
            delete: del,
          } as unknown as Database),
        ),
      );

      const subjects = yield* Subjects.pipe(Effect.provide(layer));

      expect(yield* subjects.upsert([])).toEqual([]);
      yield* subjects.addToFeed([]);
      yield* subjects.removeFromFeeds([], ["mma_fighter"]);
      yield* subjects.removeFromFeeds(
        [EventId.make("00000000-0000-4000-8000-000000000001")],
        [],
      );
      expect(insert).not.toHaveBeenCalled();
      expect(del).not.toHaveBeenCalled();

      const teamBatch = Array.from({ length: 501 }, (_, index) =>
        makeTeam(index + 1),
      );
      const upserted = yield* subjects.upsert(teamBatch);
      expect(upserted).toHaveLength(501);
      expect(upsertChunks).toEqual([500, 1]);

      const subjectId = SubjectId.make("00000000-0000-4000-8000-000000000001");
      const edges = Array.from({ length: 502 }, (_, index) => ({
        subjectId,
        eventId: EventId.make(
          `00000000-0000-4000-8000-${String(index + 1).padStart(12, "0")}`,
        ),
      }));
      yield* subjects.addToFeed(edges);
      expect(feedChunks).toEqual([500, 2]);

      yield* subjects.removeFromFeeds(
        edges.map((edge) => edge.eventId),
        ["mma_fighter", "mma_tracking"],
      );
      expect(deleteChunks).toHaveLength(2);
    }),
  );

  it.effect(
    "lists all subjects by default and chunks filtered id lookups at 500 rows",
    () =>
      Effect.gen(function* () {
        const findManyCalls: {
          readonly where?: {
            readonly id?: { readonly in?: readonly string[] };
          };
        }[] = [];
        const team = makeTeam(1);
        const encodedTeam = yield* Schema.encodeEffect(Subject)(team);

        const findMany = vi.fn(
          (options: {
            readonly where?: {
              readonly id?: { readonly in?: readonly string[] };
            };
          }) => {
            findManyCalls.push(options);
            return Effect.succeed([encodedTeam]);
          },
        );

        const layer = SubjectsLayer.pipe(
          Layer.provide(
            // lint(anti-slop/require-safety-comment-for-type-assertion): This test only invokes query.subjectsTable.findMany on Database; other Drizzle methods are never accessed.
            // oxlint-disable-next-line anti-slop/no-chained-type-assertions -- This fixture intentionally omits unused Drizzle methods.
            Layer.succeed(Database, {
              query: { subjectsTable: { findMany } },
            } as unknown as Database),
          ),
        );

        const subjects = yield* Subjects.pipe(Effect.provide(layer));

        expect(yield* subjects.list({ ids: [] })).toEqual([]);
        expect(findMany).not.toHaveBeenCalled();

        expect(yield* subjects.list()).toEqual([team]);
        expect(findManyCalls[0]?.where).toBeUndefined();

        const ids = Array.from({ length: 501 }, (_, index) =>
          SubjectId.make(
            `00000000-0000-4000-8000-${String(index + 1).padStart(12, "0")}`,
          ),
        );
        const firstId = ids[0];
        if (!firstId) throw new Error("Expected fixture ID");
        const filtered = yield* subjects.list({ ids: [...ids, firstId] });
        expect(filtered).toHaveLength(2);
        expect(
          findManyCalls.slice(1).map((call) => call.where?.id?.in?.length),
        ).toEqual([500, 1]);
      }),
  );
});
