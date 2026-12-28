import { inArray, sql } from "drizzle-orm";
import { Array, Context, DateTime, Effect, Layer, Match, Schema } from "effect";

import {
  DatabaseReadError,
  DatabaseTransactionError,
  DatabaseWriteError,
  mapToReadError,
  mapToTransactionError,
  mapToWriteError,
  toWriteError,
} from "../../lib/database/errors.js";
import { Database } from "../../lib/database/service.js";
import { Id } from "../../lib/id/service.js";
import type { WithOptionalKeys } from "../../lib/types.js";
import { exactOptional } from "../../lib/utils.js";
import { SubjectId } from "../subjects/schema.js";
import { EventNotFound } from "./errors.js";
import { EventWithParticipants } from "./joined.js";
import {
  Participant,
  ParticipantInsert,
  participantsTable,
} from "./participants/schema.js";
import {
  Event,
  EventAvailability,
  EventId,
  EventInsert,
  eventsTable,
} from "./schema.js";
import { SubscriptionTiming, type Range } from "../subscriptions/time.js";
import type { SubscriptionWithEvents } from "../subscriptions/schema.js";
import { Subscriptions } from "../subscriptions/service.js";
import type { UserId } from "../users/schema.js";
import { Users, type UserNotFound } from "../users/service.js";

export { EventWithParticipants } from "./joined.js";

export type DateRangeUtc = Range<DateTime.Utc>;

export type ListBySubjectOptions = {
  readonly range?: Range<DateTime.Utc>;
  readonly availability?: EventAvailability | "all";
};

// Local weeks to read instead of the next fourteen days, from the local date
// `week` or else this week's Monday.
export type ListForUserOptions = {
  readonly week: string | undefined;
  readonly weeks: number;
};

const BatchSize = 500;

export class Events extends Context.Service<
  Events,
  {
    readonly get: (
      eventId: EventId,
    ) => Effect.Effect<
      Event,
      EventNotFound | DatabaseReadError | Schema.SchemaError
    >;

    readonly listBySubject: (
      subjectId: SubjectId,
      opts?: ListBySubjectOptions,
    ) => Effect.Effect<
      readonly EventWithParticipants[],
      DatabaseReadError | Schema.SchemaError
    >;

    readonly listForUser: (
      userId: UserId,
      opts?: ListForUserOptions,
    ) => Effect.Effect<
      readonly SubscriptionWithEvents[],
      UserNotFound | DatabaseReadError | Schema.SchemaError
    >;

    readonly upsert: (
      events: readonly WithOptionalKeys<EventInsert, "id">[],
    ) => Effect.Effect<
      readonly Event[],
      DatabaseWriteError | Schema.SchemaError
    >;

    readonly setParticipants: (
      entries: readonly {
        readonly eventId: EventId;
        readonly participants: readonly Omit<
          ParticipantInsert,
          "id" | "eventId"
        >[];
      }[],
    ) => Effect.Effect<
      void,
      DatabaseTransactionError | DatabaseWriteError | Schema.SchemaError
    >;
  }
>()("@dtpt/core/Events") {}

const decodeEvent = Schema.decodeUnknownEffect(Event);
const decodeEvents = Schema.decodeUnknownEffect(Schema.Array(Event));
const decodeEventWithParticipants = Schema.decodeUnknownEffect(
  Schema.Array(EventWithParticipants),
);
const encodeEvent = Schema.encodeEffect(EventInsert);
const encodeParticipant = Schema.encodeEffect(ParticipantInsert);
const encodeDateTimeUtc = Schema.encodeEffect(Schema.DateTimeUtcFromString);

export const EventsLayer = Layer.effect(
  Events,
  Effect.gen(function* () {
    const database = yield* Database;
    const id = yield* Id;
    const users = yield* Users;
    const subscriptions = yield* Subscriptions;

    const get: Events["Service"]["get"] = Effect.fn("Events.get")(
      function* (eventId) {
        const row = yield* database.query.eventsTable
          .findFirst({
            where: { id: eventId },
          })
          .pipe(mapToReadError("Events.get", { eventId }));

        if (!row) {
          return yield* new EventNotFound({ eventId });
        }

        const event = yield* decodeEvent(row);

        return event;
      },
    );

    const eventQuery = Effect.fn("Events.eventQuery")(function* (
      opts?: ListBySubjectOptions,
    ) {
      const availabilityFilter = Match.value(opts?.availability).pipe(
        Match.when(undefined, () => "active" as const),
        // undefined means no availability filter.
        Match.when("all", () => undefined),
        Match.orElse((availability) => availability),
      );

      const startsAt = yield* Match.value(opts?.range).pipe(
        Match.when(undefined, () => Effect.void.pipe(Effect.as(undefined))),
        Match.orElse(
          Effect.fn(function* (range: Range<DateTime.Utc>) {
            return {
              gte: yield* encodeDateTimeUtc(range.from),
              lt: yield* encodeDateTimeUtc(range.to),
            };
          }),
        ),
      );

      return {
        where: {
          ...exactOptional(availabilityFilter, (availability) => ({
            availability,
          })),
          ...exactOptional(startsAt, (startsAt) => ({ startsAt })),
        },
        with: { participants: { orderBy: { id: "asc" } } },
        orderBy: { startsAt: "asc", id: "asc" },
      } as const;
    });

    const listBySubject: Events["Service"]["listBySubject"] = Effect.fn(
      "Events.listBySubject",
    )(function* (subjectId, opts) {
      const query = yield* eventQuery(opts);
      const rows = yield* database.query.eventsTable
        .findMany({
          ...query,
          where: { ...query.where, subjectEvents: { subjectId } },
        })
        .pipe(mapToReadError("Events.listBySubject", { subjectId, opts }));

      const eventsWithParticipants = yield* decodeEventWithParticipants(rows);

      return eventsWithParticipants;
    });

    const listForUser: Events["Service"]["listForUser"] = Effect.fn(
      "Events.listForUser",
    )(function* (userId, opts) {
      const user = yield* users.get(userId);
      const nowUtc = yield* DateTime.now;
      const range = Match.value(opts).pipe(
        Match.when(Match.undefined, () =>
          SubscriptionTiming.localUtcRange({
            nowUtc,
            timezone: user.timezone,
            days: 14,
          }),
        ),
        Match.orElse(({ week, weeks }) =>
          SubscriptionTiming.localWeeksUtcRange({
            nowUtc,
            timezone: user.timezone,
            week:
              week ?? SubscriptionTiming.formatLocalWeek(nowUtc, user.timezone),
            weeks,
          }),
        ),
      );

      const picks = yield* subscriptions.listForUser(userId);

      if (Array.isReadonlyArrayEmpty(picks)) return [];

      const query = yield* eventQuery({ range });
      const subjectEvents = {
        subjectId: { in: picks.map((pick) => pick.subjectId) },
      };
      const rows = yield* database.query.eventsTable
        .findMany({
          ...query,
          where: { ...query.where, subjectEvents },
          with: {
            ...query.with,
            subjectEvents: {
              columns: { subjectId: true },
              where: subjectEvents,
            },
          },
        })
        .pipe(mapToReadError("Events.listForUser", { userId, opts }));

      // Decode each event once, then keep it in every matching feed in query order.
      const events = yield* decodeEventWithParticipants(rows);
      const bySubject = new Map<string, EventWithParticipants[]>();
      for (const [row, event] of Array.zip(rows, events)) {
        for (const { subjectId } of row.subjectEvents) {
          const feed = bySubject.get(subjectId);
          if (feed) feed.push(event);
          else bySubject.set(subjectId, [event]);
        }
      }

      return picks.map((pick) => ({
        ...pick,
        events: bySubject.get(pick.subjectId) ?? [],
      }));
    });

    const upsert: Events["Service"]["upsert"] = Effect.fn("Events.upsert")(
      function* (events) {
        if (Array.isReadonlyArrayEmpty(events)) return [];

        const insertables = yield* Effect.forEach(
          events,
          Effect.fn(function* (event) {
            const eventId =
              event.id ?? (yield* id.makeFromBrandedSchema(Event.fields.id));

            return yield* encodeEvent({ ...event, id: eventId });
          }),
        );

        return yield* Effect.forEach(
          Array.chunksOf(insertables, BatchSize),
          (chunk) =>
            database
              .insert(eventsTable)
              .values(chunk)
              .onConflictDoUpdate({
                target: [eventsTable._tag, eventsTable.sourceId],
                set: {
                  startsAt: sql`excluded.starts_at`,
                  availability: sql`excluded.availability`,
                  details: sql`excluded.details`,
                },
              })
              .returning()
              .pipe(
                mapToWriteError("Events.upsert", { batchSize: chunk.length }),
                Effect.flatMap((rows) => decodeEvents(rows)),
              ),
        ).pipe(Effect.map(Array.flatten));
      },
    );

    const setParticipants: Events["Service"]["setParticipants"] = Effect.fn(
      "Events.setParticipants",
    )(function* (entries) {
      if (Array.isReadonlyArrayEmpty(entries)) return;

      const latestEntries = [
        ...new Map(entries.map((entry) => [entry.eventId, entry])).values(),
      ];
      const eventIds = latestEntries.map((entry) => entry.eventId);
      const insertableParticipants = yield* Effect.forEach(
        latestEntries,
        (entry) =>
          Effect.forEach(
            entry.participants,
            Effect.fn(function* (participant) {
              const participantId = yield* id.makeFromBrandedSchema(
                Participant.fields.id,
              );

              return yield* encodeParticipant({
                ...participant,
                id: participantId,
                eventId: entry.eventId,
              });
            }),
          ),
      ).pipe(Effect.map(Array.flatten));

      yield* database
        .transaction(
          Effect.fn(function* () {
            yield* Effect.forEach(
              Array.chunksOf(eventIds, BatchSize),
              (eventIdChunk) =>
                database
                  .delete(participantsTable)
                  .where(inArray(participantsTable.eventId, eventIdChunk))
                  .pipe(
                    Effect.catchTag(
                      "EffectDrizzleQueryError",
                      toWriteError("Events.setParticipants", {
                        eventCount: eventIdChunk.length,
                      }),
                    ),
                  ),
              { discard: true },
            );

            yield* Effect.forEach(
              Array.chunksOf(insertableParticipants, BatchSize),
              (participantChunk) =>
                database
                  .insert(participantsTable)
                  .values(participantChunk)
                  .pipe(
                    Effect.catchTag(
                      "EffectDrizzleQueryError",
                      toWriteError("Events.setParticipants", {
                        participantCount: participantChunk.length,
                      }),
                    ),
                  ),
              { discard: true },
            );
          }),
        )
        .pipe(
          mapToTransactionError("Events.setParticipants", {
            eventCount: eventIds.length,
          }),
        );
    });

    return Events.of({
      get,
      listBySubject,
      listForUser,
      setParticipants,
      upsert,
    });
  }),
);
