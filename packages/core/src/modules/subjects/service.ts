import { and, inArray, sql } from "drizzle-orm";
import { Array, Context, Effect, Layer, Schema } from "effect";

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

export type ListSubjectsOptions = {
  readonly ids?: readonly Subject["id"][];
};

export class Subjects extends Context.Service<
  Subjects,
  {
    readonly upsert: (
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
    readonly list: (
      opts?: ListSubjectsOptions,
    ) => Effect.Effect<
      readonly Subject[],
      DatabaseReadError | Schema.SchemaError
    >;

    readonly removeFromFeeds: (
      eventIds: readonly EventId[],
      subjectTags: readonly Subject["_tag"][],
    ) => Effect.Effect<void, DatabaseWriteError>;

    readonly addToFeed: (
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
      function* (subjects) {
        if (Array.isReadonlyArrayEmpty(subjects)) return [];

        const insertables = yield* Effect.forEach(subjects, (subject) =>
          encodeSubject(subject),
        );

        return yield* Effect.forEach(
          Array.chunksOf(insertables, BatchSize),
          (chunk) =>
            database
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
                mapToWriteError("Subjects.upsert", {
                  batchSize: chunk.length,
                }),
                Effect.flatMap((rows) => decodeSubjects(rows)),
              ),
        ).pipe(Effect.map(Array.flatten));
      },
    );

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
      function* (opts) {
        if (opts?.ids !== undefined) {
          const ids = Array.dedupe(opts.ids);
          if (Array.isReadonlyArrayEmpty(ids)) return [];

          return yield* Effect.forEach(
            Array.chunksOf(ids, BatchSize),
            (chunk) =>
              database.query.subjectsTable
                .findMany({
                  where: { id: { in: chunk } },
                  orderBy: { id: "asc" },
                })
                .pipe(
                  mapToReadError("Subjects.list", { batchSize: chunk.length }),
                  Effect.flatMap((rows) => decodeSubjects(rows)),
                ),
          ).pipe(Effect.map(Array.flatten));
        }

        const rows = yield* database.query.subjectsTable
          .findMany({
            orderBy: { id: "asc" },
          })
          .pipe(mapToReadError("Subjects.list"));

        return yield* decodeSubjects(rows);
      },
    );

    const addToFeed: Subjects["Service"]["addToFeed"] = Effect.fn(
      "Subjects.addToFeed",
    )(function* (inputs) {
      if (Array.isReadonlyArrayEmpty(inputs)) return;

      const insertables = yield* Effect.forEach(inputs, (input) =>
        encodeSubjectEvent(input),
      );

      yield* Effect.forEach(
        Array.chunksOf(insertables, BatchSize),
        (chunk) =>
          database
            .insert(subjectEventsTable)
            .values(chunk)
            .onConflictDoNothing()
            .pipe(
              mapToWriteError("Subjects.addToFeed", {
                batchSize: chunk.length,
              }),
            ),
        { discard: true },
      );
    });

    const removeFromFeeds: Subjects["Service"]["removeFromFeeds"] = Effect.fn(
      "Subjects.removeFromFeeds",
    )(function* (eventIds, subjectTags) {
      if (
        Array.isReadonlyArrayEmpty(eventIds) ||
        Array.isReadonlyArrayEmpty(subjectTags)
      ) {
        return;
      }

      yield* Effect.forEach(
        Array.chunksOf(eventIds, BatchSize),
        (chunk) =>
          database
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
              mapToWriteError("Subjects.removeFromFeeds", {
                batchSize: chunk.length,
              }),
            ),
        { discard: true },
      );
    });

    return Subjects.of({
      upsert,
      get,
      list,
      addToFeed,
      removeFromFeeds,
    });
  }),
);
