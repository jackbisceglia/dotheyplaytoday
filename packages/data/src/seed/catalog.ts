import {
  Database,
  DatabaseWriteError,
  EventId,
  EventSourceId,
  Events,
  mapToTransactionError,
  StringParts,
  Subjects,
} from "@dtpt/core";
import { DateTime, Effect, HashMap, Option, Predicate, Schema } from "effect";

import {
  type SeedCollection,
  type SeedCollectionInput,
  SeedCollectionList,
} from "../schema/catalog.js";
import type { MmaSubjectSeed } from "../schema/mma.js";
import { validateMmaEvent, validateMmaSubjects } from "./mma.js";
import { SeedCollections } from "./index.js";

export class SeedEventResolutionError extends Schema.TaggedError<SeedEventResolutionError>()(
  "SeedEventResolutionError",
  {
    collectionId: Schema.String,
    subjectId: Schema.String,
    sourceId: Schema.String,
  },
) {}

export class SeedDuplicateEventSourceIdError extends Schema.TaggedError<SeedDuplicateEventSourceIdError>()(
  "SeedDuplicateEventSourceIdError",
  {
    sourceId: Schema.String,
    firstEventId: Schema.String,
    duplicateEventId: Schema.String,
  },
) {}

type SeedSubject = SeedCollection["subjects"][number];
type EventIndex = HashMap.HashMap<EventSourceId, EventId>;

export const decodeSeedCollections =
  Schema.decodeUnknownEffect(SeedCollectionList);

export const summarizeCatalog = (collections: readonly SeedCollection[]) => {
  const summary = {
    collections: collections.length,
    subjects: collections.reduce(
      (total, collection) => total + collection.subjects.length,
      0,
    ),
    events: collections.reduce(
      (total, collection) => total + collection.events.length,
      0,
    ),
    feedEdges: collections.reduce(
      (total, collection) =>
        total +
        collection.subjects.reduce(
          (subjectTotal, subject) => subjectTotal + subject.feedIds.length,
          0,
        ),
      0,
    ),
    participants: collections.reduce(
      (total, collection) =>
        total +
        collection.events.reduce(
          (eventTotal, event) => eventTotal + event.participants.length,
          0,
        ),
      0,
    ),
  };

  return StringParts()
    .add("seed:catalog")
    .add(`collections=${summary.collections.toString()}`)
    .add(`subjects=${summary.subjects.toString()}`)
    .add(`events=${summary.events.toString()}`)
    .add(`feedEdges=${summary.feedEdges.toString()}`)
    .add(`participants=${summary.participants.toString()}`)
    .make();
};

const validateFeedIds = Effect.fn("DataSeed.validateFeedIds")(function* (
  collections: readonly SeedCollection[],
) {
  const buildEventIdsBySourceId = Effect.fn(function* () {
    const eventIdsBySourceId = new Map<EventSourceId, EventId>();

    for (const event of collections.flatMap(
      (collection) => collection.events,
    )) {
      const existingEventId = eventIdsBySourceId.get(event.sourceId);

      if (existingEventId) {
        // If a duplicate source id is found, error early in the import process.
        return yield* new SeedDuplicateEventSourceIdError({
          sourceId: event.sourceId,
          firstEventId: existingEventId,
          duplicateEventId: event.id,
        });
      }

      eventIdsBySourceId.set(event.sourceId, event.id);
    }

    return eventIdsBySourceId;
  });

  const validateSubjectFeedIds = Effect.fn(function* (
    eventIdsBySourceId: Map<EventSourceId, EventId>,
  ) {
    for (const collection of collections) {
      for (const subject of collection.subjects) {
        for (const sourceId of subject.feedIds) {
          if (!eventIdsBySourceId.has(sourceId)) {
            return yield* new SeedEventResolutionError({
              collectionId: collection.id,
              subjectId: subject.id,
              sourceId,
            });
          }
        }
      }
    }
  });

  const eventIdsBySourceId = yield* buildEventIdsBySourceId();

  yield* validateSubjectFeedIds(eventIdsBySourceId);
});

const selectFutureEvents = (
  collections: readonly SeedCollection[],
  cutoff: DateTime.Utc,
) => {
  const skippedSourceIds = new Set<EventSourceId>();

  // If catalogs guarantee startsAt ordering, find the cutoff with an O(log n)
  // binary search. Filtering feed references would still require a linear scan.
  const selected = collections.map((collection) => {
    const events = collection.events.filter((event) => {
      if (DateTime.isGreaterThanOrEqualTo(event.startsAt, cutoff)) return true;

      skippedSourceIds.add(event.sourceId);
      return false;
    });

    return { ...collection, events };
  });

  return selected.map((collection) => {
    const subjects = collection.subjects.map((subject) => {
      const feedIds = subject.feedIds.filter(
        (sourceId) => !skippedSourceIds.has(sourceId),
      );

      return { ...subject, feedIds };
    });

    return { ...collection, subjects };
  });
};

export type CatalogSeedOptions = {
  readonly collections?: readonly SeedCollectionInput[];
  readonly strategy?: "future" | "all";
};

export const seedCatalog = Effect.fn("DataSeed.seedCatalog")(function* (
  options?: CatalogSeedOptions,
) {
  const decoded = yield* decodeSeedCollections(
    options?.collections ?? SeedCollections,
  );

  yield* validateFeedIds(decoded);

  const strategy = options?.strategy ?? "future";
  let collections = decoded;

  if (strategy === "future") {
    const now = yield* DateTime.now;
    const today = DateTime.startOf(now, "day");
    const cutoff = DateTime.subtract(today, { days: 1 });

    collections = selectFutureEvents(decoded, cutoff);
  }

  const subjects = yield* Subjects;
  const events = yield* Events;
  const database = yield* Database;

  yield* database
    .transaction(
      Effect.fn(function* () {
        const subjectInputs: Omit<SeedSubject, "feedIds">[] = [];
        const mmaSubjects: MmaSubjectSeed[] = [];

        for (const collection of collections) {
          for (const subjectSeed of collection.subjects) {
            if (!Predicate.isTagged(subjectSeed, "sports_team")) {
              mmaSubjects.push(subjectSeed);
            }

            const { feedIds: _feedIds, ...subject } = subjectSeed;
            subjectInputs.push(subject);
          }
        }

        yield* validateMmaSubjects(mmaSubjects);
        yield* subjects.upsert(subjectInputs);

        const allEvents = collections.flatMap(
          (collection) => collection.events,
        );
        const eventInputs = allEvents.map(
          ({ participants: _participants, ...eventInput }) => eventInput,
        );

        const upsertedEvents = yield* events.upsert(eventInputs);
        const eventIndex = HashMap.fromIterable(
          upsertedEvents.map((event) => [event.sourceId, event.id] as const),
        );

        const participantEntries: {
          readonly eventId: EventId;
          readonly participants: (typeof allEvents)[number]["participants"];
        }[] = [];
        const mmaEventIds: EventId[] = [];

        for (const eventSeed of allEvents) {
          const persistedId = HashMap.get(eventIndex, eventSeed.sourceId);

          if (Option.isNone(persistedId)) {
            return yield* new DatabaseWriteError({
              operation: "DataSeed.seedCatalog",
              metadata: { sourceId: eventSeed.sourceId },
            });
          }

          if (Predicate.isTagged(eventSeed, "mma_card")) {
            yield* validateMmaEvent(eventSeed, persistedId.value);
            mmaEventIds.push(persistedId.value);
          }

          participantEntries.push({
            eventId: persistedId.value,
            participants: eventSeed.participants,
          });
        }

        yield* events.setParticipants(participantEntries);
        yield* subjects.removeFromFeeds(mmaEventIds, [
          "mma_fighter",
          "mma_tracking",
        ]);

        const feedEdges = yield* Effect.forEach(collections, (collection) =>
          Effect.forEach(collection.subjects, (subject) =>
            Effect.forEach(subject.feedIds, (sourceId) =>
              Effect.gen(function* () {
                const eventId = yield* resolveEventSource({
                  collectionId: collection.id,
                  eventIndex,
                  sourceId,
                  subjectId: subject.id,
                });

                return { eventId, subjectId: subject.id };
              }),
            ),
          ),
        ).pipe(Effect.map((edges) => edges.flat(2)));

        yield* subjects.addToFeed(feedEdges);
      }),
    )
    .pipe(
      mapToTransactionError("DataSeed.seedCatalog", {
        collectionCount: collections.length,
      }),
    );

  return collections;
});

const resolveEventSource = Effect.fn("DataSeed.resolveEventSource")(
  function* (input: {
    readonly collectionId: string;
    readonly eventIndex: EventIndex;
    readonly sourceId: EventSourceId;
    readonly subjectId: SeedSubject["id"];
  }) {
    const eventId = HashMap.get(input.eventIndex, input.sourceId);

    if (Option.isSome(eventId)) return eventId.value;

    return yield* new SeedEventResolutionError({
      collectionId: input.collectionId,
      sourceId: input.sourceId,
      subjectId: input.subjectId,
    });
  },
);
