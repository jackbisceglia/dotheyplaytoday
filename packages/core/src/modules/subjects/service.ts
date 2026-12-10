import { and, eq, inArray, sql } from "drizzle-orm";
import { Array, Context, Effect, Layer, Option, Schema } from "effect";

import {
  DatabaseReadError,
  DatabaseWriteError,
  mapToReadError,
  mapToWriteError,
} from "../../lib/database/errors.js";
import { Database } from "../../lib/database/service.js";
import type { EventId } from "../events/schema.js";
import { SubjectEventInsert, subjectEventsTable } from "./feed/schema.js";
import { Subject, SubjectInsert, subjectsTable } from "./schema.js";

const BatchSize = 500;

export class SubjectNotFound extends Schema.TaggedError<SubjectNotFound>()(
  "SubjectNotFound",
  { key: Schema.Literal("id"), value: Schema.String },
) {}

export class Subjects extends Context.Service<
  Subjects,
  {
    readonly upsert: (
      subject: SubjectInsert,
    ) => Effect.Effect<Subject, DatabaseWriteError | Schema.SchemaError>;

    readonly upsertMany: (
      subjects: readonly SubjectInsert[],
    ) => Effect.Effect<
      readonly Subject[],
      DatabaseWriteError | Schema.SchemaError
    >;

    readonly get: (
      subjectId: Subject["id"],
    ) => Effect.Effect<
      Subject,
      SubjectNotFound | DatabaseReadError | Schema.SchemaError
    >;
    readonly list: () => Effect.Effect<
      readonly Subject[],
      DatabaseReadError | Schema.SchemaError
    >;

    readonly removeEventFromFeeds: (
      eventId: EventId,
      subjectTags: readonly Subject["_tag"][],
    ) => Effect.Effect<void, DatabaseWriteError>;

    readonly removeEventsFromFeeds: (
      eventIds: readonly EventId[],
      subjectTags: readonly Subject["_tag"][],
    ) => Effect.Effect<void, DatabaseWriteError>;

    readonly addEventToFeed: (input: {
      readonly subjectId: Subject["id"];
      readonly eventId: EventId;
    }) => Effect.Effect<void, DatabaseWriteError | Schema.SchemaError>;

    readonly addEventsToFeeds: (
      inputs: readonly {
        readonly subjectId: Subject["id"];
        readonly eventId: EventId;
      }[],
    ) => Effect.Effect<void, DatabaseWriteError | Schema.SchemaError>;
  }
>()("@dtpt/core/Subjects") {}

const decodeSubject = Schema.decodeUnknownEffect(Subject);
const decodeSubjects = Schema.decodeUnknownEffect(Schema.Array(Subject));
const encodeSubject = Schema.encodeEffect(SubjectInsert);
const encodeSubjectEvent = Schema.encodeEffect(SubjectEventInsert);

export const SubjectsLayer = Layer.effect(
  Subjects,
  Effect.gen(function* () {
    const database = yield* Database;

    const upsert: Subjects["Service"]["upsert"] = Effect.fn("Subjects.upsert")(
      function* (subject) {
        const insertable = yield* encodeSubject(subject);

        const rows = yield* database
          .insert(subjectsTable)
          .values(insertable)
          .onConflictDoUpdate({
            target: subjectsTable.id,
            set: {
              _tag: insertable._tag,
              details: insertable.details,
            },
          })
          .returning()
          .pipe(mapToWriteError("Subjects.upsert", { subjectId: subject.id }));

        const row = Array.head(rows);

        if (Option.isNone(row)) {
          return yield* new DatabaseWriteError({
            operation: "Subjects.upsert",
            metadata: { subjectId: subject.id },
          });
        }

        const upserted = yield* decodeSubject(row.value);

        return upserted;
      },
    );

    const upsertMany: Subjects["Service"]["upsertMany"] = Effect.fn(
      "Subjects.upsertMany",
    )(function* (subjects) {
      if (Array.isReadonlyArrayEmpty(subjects)) return [];

      const insertables = yield* Effect.forEach(subjects, (subject) =>
        encodeSubject(subject),
      );
      const chunks = Array.chunksOf(insertables, BatchSize);
      const upserted: Subject[] = [];

      for (const chunk of chunks) {
        const rows = yield* database
          .insert(subjectsTable)
          .values(chunk)
          .onConflictDoUpdate({
            target: subjectsTable.id,
            set: {
              _tag: sql`excluded._tag`,
              details: sql`excluded.details`,
            },
          })
          .returning()
          .pipe(
            mapToWriteError("Subjects.upsertMany", {
              batchSize: chunk.length,
            }),
          );

        const decoded = yield* decodeSubjects(rows);
        upserted.push(...decoded);
      }

      return upserted;
    });

    const get: Subjects["Service"]["get"] = Effect.fn("Subjects.get")(
      function* (subjectId: Subject["id"]) {
        const row = yield* database.query.subjectsTable
          .findFirst({
            where: { id: subjectId },
          })
          .pipe(mapToReadError("Subjects.get", { subjectId }));

        if (!row) {
          return yield* new SubjectNotFound({ key: "id", value: subjectId });
        }

        const subject = yield* decodeSubject(row);

        return subject;
      },
    );

    const list: Subjects["Service"]["list"] = Effect.fn("Subjects.list")(
      function* () {
        const rows = yield* database.query.subjectsTable
          .findMany({
            orderBy: { id: "asc" },
          })
          .pipe(mapToReadError("Subjects.list"));

        const subjects = yield* decodeSubjects(rows);

        return subjects;
      },
    );

    const addEventToFeed: Subjects["Service"]["addEventToFeed"] = Effect.fn(
      "Subjects.addEventToFeed",
    )(function* (input) {
      const insertable = yield* encodeSubjectEvent(input);

      yield* database
        .insert(subjectEventsTable)
        .values(insertable)
        .onConflictDoNothing()
        .pipe(mapToWriteError("Subjects.addEventToFeed", input));
    });

    const addEventsToFeeds: Subjects["Service"]["addEventsToFeeds"] = Effect.fn(
      "Subjects.addEventsToFeeds",
    )(function* (inputs) {
      if (Array.isReadonlyArrayEmpty(inputs)) return;

      const insertables = yield* Effect.forEach(inputs, (input) =>
        encodeSubjectEvent(input),
      );

      for (const chunk of Array.chunksOf(insertables, BatchSize)) {
        yield* database
          .insert(subjectEventsTable)
          .values(chunk)
          .onConflictDoNothing()
          .pipe(
            mapToWriteError("Subjects.addEventsToFeeds", {
              batchSize: chunk.length,
            }),
          );
      }
    });

    const removeEventFromFeeds: Subjects["Service"]["removeEventFromFeeds"] =
      Effect.fn("Subjects.removeEventFromFeeds")(
        function* (eventId, subjectTags) {
          yield* database
            .delete(subjectEventsTable)
            .where(
              and(
                eq(subjectEventsTable.eventId, eventId),
                inArray(
                  subjectEventsTable.subjectId,
                  sql`(select ${subjectsTable.id} from ${subjectsTable}
                where ${inArray(subjectsTable._tag, subjectTags)})`,
                ),
              ),
            )
            .pipe(
              mapToWriteError("Subjects.removeEventFromFeeds", { eventId }),
            );
        },
      );

    const removeEventsFromFeeds: Subjects["Service"]["removeEventsFromFeeds"] =
      Effect.fn("Subjects.removeEventsFromFeeds")(
        function* (eventIds, subjectTags) {
          if (
            Array.isReadonlyArrayEmpty(eventIds) ||
            Array.isReadonlyArrayEmpty(subjectTags)
          ) {
            return;
          }

          for (const chunk of Array.chunksOf(eventIds, BatchSize)) {
            yield* database
              .delete(subjectEventsTable)
              .where(
                and(
                  inArray(subjectEventsTable.eventId, chunk),
                  inArray(
                    subjectEventsTable.subjectId,
                    sql`(select ${subjectsTable.id} from ${subjectsTable}
                  where ${inArray(subjectsTable._tag, subjectTags)})`,
                  ),
                ),
              )
              .pipe(
                mapToWriteError("Subjects.removeEventsFromFeeds", {
                  batchSize: chunk.length,
                }),
              );
          }
        },
      );

    return Subjects.of({
      upsert,
      upsertMany,
      get,
      list,
      addEventToFeed,
      addEventsToFeeds,
      removeEventFromFeeds,
      removeEventsFromFeeds,
    });
  }),
);
