import { Database, Events, Subjects, Subject } from "@dtpt/core";
import { describe, expect, it } from "@effect/vitest";
import { Effect, Layer, Schema } from "effect";
import { TestClock } from "effect/testing";
import { vi } from "vitest";

import {
  decodeSeedCollections,
  seedCatalog,
  summarizeCatalog,
} from "./catalog.js";
import { ufcCollection } from "../mma/ufc/index.js";
import { SeedCollections } from "./index.js";

const template = SeedCollections[0];
const input = [
  {
    ...template,
    events: [
      "2026-10-06T23:59:59.999Z",
      "2026-10-07T00:00:00Z",
      "2026-10-07T00:00:00.001Z",
      "2026-10-09T00:00:00Z",
    ].map((startsAt, index) => {
      const event = template.events[index];
      if (!event) throw new Error("Missing seed fixture event");
      return { ...event, startsAt };
    }),
    subjects: template.subjects.map((subject) => ({
      ...subject,
      feedIds: template.events.slice(0, 4).map((event) => event.sourceId),
    })),
  },
];

const decodedUfcSubjects = ufcCollection.subjects.map((subject) =>
  Schema.decodeSync(Subject)(subject),
);

const seedServices = (
  existingSubjects: readonly Subject[] = decodedUfcSubjects,
) => {
  const upsertSubjects = vi.fn<Subjects["Service"]["upsert"]>((subjects) =>
    Effect.succeed(subjects),
  );
  const upsertEvents = vi.fn<Events["Service"]["upsert"]>((events) => {
    const missing = events.find((event) => !event.id);
    if (missing) return Effect.die("Missing fixture event ID");
    return Effect.succeed(
      events.map((event) => {
        if (!event.id) throw new Error("Missing fixture event ID");
        return { ...event, id: event.id };
      }),
    );
  });
  const setParticipants = vi.fn<Events["Service"]["setParticipants"]>(
    () => Effect.void,
  );
  const addFeeds = vi.fn<Subjects["Service"]["addToFeed"]>(() => Effect.void);
  const reconcile = vi.fn<Subjects["Service"]["removeFromFeeds"]>(
    () => Effect.void,
  );
  const listSubjects = vi.fn<Subjects["Service"]["list"]>(() =>
    Effect.succeed(existingSubjects),
  );
  const transaction = vi.fn((body: () => Effect.Effect<void>) => body());

  const layer = Layer.mergeAll(
    // lint(anti-slop/require-safety-comment-for-type-assertion): Only the database methods used by catalog seeding are supplied; domain writes use service fakes.
    // oxlint-disable-next-line anti-slop/no-chained-type-assertions -- This fixture intentionally omits unused Drizzle methods.
    Layer.succeed(Database, {
      transaction,
    } as unknown as Database),
    Layer.mock(Events, {
      upsert: upsertEvents,
      setParticipants,
    }),
    Layer.mock(Subjects, {
      upsert: upsertSubjects,
      addToFeed: addFeeds,
      removeFromFeeds: reconcile,
      list: listSubjects,
    }),
  );

  return {
    upsertSubjects,
    upsertEvents,
    setParticipants,
    addFeeds,
    reconcile,
    listSubjects,
    transaction,
    layer,
  };
};

describe("catalog seed cutoff", () => {
  for (const { options, now, skip, name } of [
    {
      options: {},
      now: "2026-10-08T00:30:00Z",
      skip: 1,
      name: "keeps the inclusive yesterday UTC boundary",
    },
    {
      options: { strategy: "all" },
      now: "2026-10-08T00:30:00Z",
      skip: 0,
      name: "imports historical corrections explicitly",
    },
    {
      options: { strategy: "future" },
      now: "2026-10-11T23:30:00Z",
      skip: 4,
      name: "skips all historical events and feed references without reconciliation errors",
    },
  ] as const) {
    it.effect(name, () =>
      Effect.gen(function* () {
        // The boundary case is still October 7 in New York; use UTC.
        yield* TestClock.setTime(Date.parse(now));
        const decoded = yield* decodeSeedCollections(input);
        const collection = decoded[0];
        if (!collection) throw new Error("Missing decoded fixture");
        const expected = collection.events.slice(skip);
        const {
          upsertSubjects,
          upsertEvents,
          setParticipants,
          addFeeds,
          listSubjects,
          transaction,
          layer,
        } = seedServices();

        const result = yield* seedCatalog({
          ...options,
          collections: input,
        }).pipe(Effect.provide(layer));

        const imported = result[0];
        if (!imported) throw new Error("Missing imported fixture");
        expect(transaction).toHaveBeenCalledTimes(1);
        expect(listSubjects).not.toHaveBeenCalled();
        expect(upsertSubjects).toHaveBeenCalledTimes(1);
        expect(upsertEvents).toHaveBeenCalledTimes(1);
        expect(setParticipants).toHaveBeenCalledTimes(1);
        expect(addFeeds).toHaveBeenCalledTimes(1);
        expect(imported.events).toEqual(expected);
        expect(
          upsertEvents.mock.calls[0]?.[0].map((event) => event.sourceId),
        ).toEqual(expected.map((event) => event.sourceId));
        expect(setParticipants.mock.calls[0]?.[0]).toEqual(
          expected.map((event) => ({
            eventId: event.id,
            participants: event.participants,
          })),
        );
        expect(addFeeds.mock.calls[0]?.[0]).toEqual(
          collection.subjects.flatMap((subject) =>
            expected.map((event) => ({
              eventId: event.id,
              subjectId: subject.id,
            })),
          ),
        );
        expect(imported.subjects.map((subject) => subject.id)).toEqual(
          collection.subjects.map((subject) => subject.id),
        );
      }),
    );
  }
});

describe("UFC uses the shared catalog workflow", () => {
  for (const strategy of ["future", "all"] as const) {
    it.effect(`applies the ${strategy} strategy to UFC events and feeds`, () =>
      Effect.gen(function* () {
        yield* TestClock.setTime(
          Math.max(
            ...ufcCollection.events.map((event) => Date.parse(event.startsAt)),
          ) +
            3 * 24 * 60 * 60 * 1000,
        );
        const { upsertEvents, reconcile, addFeeds, listSubjects, layer } =
          seedServices();
        const collections = yield* seedCatalog({
          collections: [ufcCollection],
          strategy,
        }).pipe(Effect.provide(layer));
        const expectedCount =
          strategy === "all" ? ufcCollection.events.length : 0;
        expect(listSubjects).toHaveBeenCalledTimes(1);
        expect(listSubjects).toHaveBeenCalledWith({
          ids: ufcCollection.subjects.map((subject) => subject.id),
        });
        expect(upsertEvents).toHaveBeenCalledTimes(1);
        expect(upsertEvents.mock.calls[0]?.[0]).toHaveLength(expectedCount);
        expect(reconcile).toHaveBeenCalledTimes(1);
        expect(reconcile.mock.calls[0]?.[0]).toHaveLength(expectedCount);
        expect(addFeeds).toHaveBeenCalledTimes(1);
        expect(addFeeds.mock.calls[0]?.[0]).toHaveLength(
          strategy === "all"
            ? ufcCollection.subjects.flatMap((subject) => subject.feedIds)
                .length
            : 0,
        );
        expect(summarizeCatalog(collections)).toContain(
          `events=${expectedCount.toString()}`,
        );
        expect(collections[0]?.subjects).toHaveLength(
          ufcCollection.subjects.length,
        );
      }),
    );
  }

  it.effect(
    "rejects MMA subjects whose ID already belongs to another subject type in one lookup",
    () =>
      Effect.gen(function* () {
        const fighter = decodedUfcSubjects[0];
        const firstTeam = template.subjects[0];
        if (!fighter || !firstTeam) throw new Error("Missing subject fixtures");
        const team = yield* Schema.decodeEffect(Subject)(firstTeam);

        const conflicting: Subject = {
          ...team,
          id: fighter.id,
        };
        const { listSubjects, upsertSubjects, layer } = seedServices([
          conflicting,
        ]);

        const error = yield* seedCatalog({
          collections: [ufcCollection],
          strategy: "all",
        }).pipe(Effect.provide(layer), Effect.flip);

        expect(error._tag).toBe("InvalidMmaSeed");
        expect(listSubjects).toHaveBeenCalledTimes(1);
        expect(listSubjects).toHaveBeenCalledWith({
          ids: ufcCollection.subjects.map((subject) => subject.id),
        });
        expect(upsertSubjects).not.toHaveBeenCalled();
      }),
  );
});

describe("catalog revision boundaries", () => {
  it.effect(
    "accepts fixtures without a release revision and keeps revision metadata out of DB writes",
    () =>
      Effect.gen(function* () {
        yield* TestClock.setTime(Date.parse("2026-10-08T00:30:00Z"));
        const fixture = input[0];
        if (!fixture) throw new Error("Missing seed fixture");
        const { revision: _omitted, ...fixtureWithoutRevision } = fixture;

        const withoutRevServices = seedServices();
        const importedWithoutRevision = yield* seedCatalog({
          collections: [fixtureWithoutRevision],
          strategy: "all",
        }).pipe(Effect.provide(withoutRevServices.layer));
        expect(importedWithoutRevision[0]?.revision).toBeUndefined();
        expect(withoutRevServices.upsertEvents.mock.calls[0]?.[0]).toHaveLength(
          4,
        );

        const withRevServices = seedServices();
        yield* seedCatalog({
          collections: [fixture],
          strategy: "all",
        }).pipe(Effect.provide(withRevServices.layer));

        for (const subject of withRevServices.upsertSubjects.mock
          .calls[0]?.[0] ?? []) {
          expect(subject).not.toHaveProperty("revision");
        }
        for (const event of withRevServices.upsertEvents.mock.calls[0]?.[0] ??
          []) {
          expect(event).not.toHaveProperty("revision");
        }
        for (const entry of withRevServices.setParticipants.mock
          .calls[0]?.[0] ?? []) {
          for (const participant of entry.participants) {
            expect(participant).not.toHaveProperty("revision");
          }
        }
        for (const edge of withRevServices.addFeeds.mock.calls[0]?.[0] ?? []) {
          expect(edge).not.toHaveProperty("revision");
        }
      }),
  );

  it.effect("rejects duplicate collection IDs during catalog decoding", () =>
    Effect.gen(function* () {
      const fixture = input[0];
      if (!fixture) throw new Error("Missing seed fixture");

      const error = yield* decodeSeedCollections([
        fixture,
        { ...fixture, subjects: [], events: [] },
      ]).pipe(Effect.flip);
      expect(error._tag).toBe("SchemaError");
    }),
  );

  it.effect(
    "rejects duplicate subject IDs across collections during catalog decoding",
    () =>
      Effect.gen(function* () {
        const fixture = input[0];
        const sharedSubject = fixture?.subjects[0];
        if (!fixture || !sharedSubject) throw new Error("Missing seed fixture");

        const error = yield* decodeSeedCollections([
          fixture,
          {
            id: "sports.other",
            subjects: [{ ...sharedSubject, feedIds: [] }],
            events: [],
          },
        ]).pipe(Effect.flip);
        expect(error._tag).toBe("SchemaError");
      }),
  );
});
