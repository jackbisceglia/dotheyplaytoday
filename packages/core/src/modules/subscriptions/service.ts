import { and, count, eq, notInArray } from "drizzle-orm";
import {
  Array,
  Context,
  DateTime,
  Effect,
  HashSet,
  Layer,
  Option,
  Schema,
} from "effect";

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
import { Subject, SubjectId } from "../subjects/schema.js";
import { User, usersTable } from "../users/schema.js";
import { InvalidSubjectSelection, SubjectCapacityReached } from "./errors.js";
import {
  Schedule,
  Subscription,
  SubscriptionId,
  SubscriptionInsert,
  SubscriptionWithSubject,
  subscriptionsTable,
} from "./schema.js";
import { hasConflictingSelections } from "./selection.js";
import { SubscriptionPolicy } from "./policy.js";
import { SubscriptionTiming } from "./time.js";

export type NotificationRecipient = typeof NotificationRecipient.Type;
export const NotificationRecipient = Schema.Struct({
  user: User,
  subscription: SubscriptionWithSubject,
});

export class Subscriptions extends Context.Service<
  Subscriptions,
  {
    readonly list: () => Effect.Effect<
      readonly Subscription[],
      DatabaseReadError | Schema.SchemaError
    >;

    readonly listForUser: (
      userId: User["id"],
    ) => Effect.Effect<
      readonly SubscriptionWithSubject[],
      DatabaseReadError | Schema.SchemaError
    >;

    readonly listNotificationRecipients: () => Effect.Effect<
      readonly NotificationRecipient[],
      DatabaseReadError | Schema.SchemaError
    >;

    /**
     * Skips and logs unreadable rows. `recipients` may include people who are
     * not due, so callers must still check each one.
     */
    readonly listDueNotificationRecipients: (
      nowUtc: DateTime.Utc,
    ) => Effect.Effect<
      {
        readonly recipients: readonly NotificationRecipient[];
        readonly notDue: number;
      },
      DatabaseReadError
    >;

    readonly replaceForUser: (input: {
      readonly user: User;
      readonly subjectIds: Array.NonEmptyReadonlyArray<SubjectId>;
      readonly schedule: Subscription["schedule"];
    }) => Effect.Effect<
      readonly Subject[],
      | InvalidSubjectSelection
      | SubjectCapacityReached
      | DatabaseReadError
      | DatabaseTransactionError
      | DatabaseWriteError
      | Schema.SchemaError
    >;

    readonly markSent: (input: {
      readonly subscriptionId: SubscriptionId;
      readonly sentAt: DateTime.Utc;
    }) => Effect.Effect<void, DatabaseWriteError | Schema.SchemaError>;
  }
>()("@dtpt/core/Subscriptions") {}

const decodeSubscriptions = Schema.decodeUnknownEffect(
  Schema.Array(Subscription),
);
const decodeSubscriptionsWithSubject = Schema.decodeUnknownEffect(
  Schema.Array(SubscriptionWithSubject),
);
const decodeSubjects = Schema.decodeUnknownEffect(Schema.Array(Subject));
const decodeNotificationRecipients = Schema.decodeUnknownEffect(
  Schema.Array(NotificationRecipient),
);
const decodeNotificationRecipient = Schema.decodeUnknownEffect(
  NotificationRecipient,
);
const decodeSendTime = Schema.decodeUnknownEffect(
  Schema.Struct({
    timezone: User.fields.timezone,
    schedule: Schedule,
  }),
);
const encodeSubscription = Schema.encodeEffect(SubscriptionInsert);
const encodeLastSentAt = Schema.encodeEffect(Schema.DateTimeUtcFromString);

const shapeNotificationRecipient = <TUser, TSubject, TSubscription>({
  user,
  subject,
  ...subscription
}: TSubscription & { readonly user: TUser; readonly subject: TSubject }) => ({
  user,
  subscription: { ...subscription, subject },
});

export const SubscriptionsLayer = Layer.effect(
  Subscriptions,
  Effect.gen(function* () {
    const database = yield* Database;
    const id = yield* Id;
    const SubjectPolicy = SubscriptionPolicy.subject;

    const assertSubjectsExist = Effect.fn(function* (
      subjectIds: Array.NonEmptyReadonlyArray<SubjectId>,
    ) {
      const rows = yield* database.query.subjectsTable
        .findMany({
          where: { id: { in: Array.fromIterable(subjectIds) } },
          orderBy: { id: "asc" },
        })
        .pipe(
          mapToReadError("Subscriptions.replaceForUser.subjects", {
            subjectCount: subjectIds.length,
          }),
        );

      const foundIds = HashSet.fromIterable(rows.map((row) => row.id));
      const invalidIds = subjectIds.filter(
        (subjectId) => !HashSet.has(foundIds, subjectId),
      );

      if (Array.isReadonlyArrayEmpty(invalidIds)) {
        return yield* decodeSubjects(rows);
      }

      return yield* new InvalidSubjectSelection({ invalidIds });
    });

    const list: Subscriptions["Service"]["list"] = Effect.fn(
      "Subscriptions.list",
    )(function* () {
      const rows = yield* database.query.subscriptionsTable
        .findMany({
          orderBy: { id: "asc" },
        })
        .pipe(mapToReadError("Subscriptions.list"));

      const subscriptions = yield* decodeSubscriptions(rows);

      return subscriptions;
    });

    const listForUser: Subscriptions["Service"]["listForUser"] = Effect.fn(
      "Subscriptions.listForUser",
    )(function* (userId) {
      const rows = yield* database.query.subscriptionsTable
        .findMany({
          where: { userId },
          with: { subject: true },
          orderBy: { id: "asc" },
        })
        .pipe(mapToReadError("Subscriptions.listForUser", { userId }));

      return yield* decodeSubscriptionsWithSubject(rows);
    });

    const findVerifiedRecipients = Effect.fn(function* () {
      const rows = yield* database.query.subscriptionsTable
        .findMany({
          where: { user: { emailVerified: true } },
          with: {
            user: true,
            subject: true,
          },
          orderBy: { id: "asc" },
        })
        .pipe(mapToReadError("Subscriptions.listNotificationRecipients"));

      return rows.map(shapeNotificationRecipient);
    });

    const listNotificationRecipients: Subscriptions["Service"]["listNotificationRecipients"] =
      Effect.fn("Subscriptions.listNotificationRecipients")(function* () {
        return yield* decodeNotificationRecipients(
          yield* findVerifiedRecipients(),
        );
      });

    // One unreadable row must not cost every other recipient their email.
    const decodeReadableRecipients = Effect.fn(function* (
      rows: Effect.Success<ReturnType<typeof findVerifiedRecipients>>,
    ) {
      const decoded = yield* Effect.forEach(rows, (row) =>
        decodeNotificationRecipient(row).pipe(
          Effect.asSome,
          Effect.catchTag("SchemaError", (error) =>
            Effect.logError("Skipping unreadable notification recipient", {
              subscription: row.subscription.id,
              error: error.message,
            }).pipe(Effect.as(Option.none<NotificationRecipient>())),
          ),
        ),
      );

      return Array.getSomes(decoded);
    });

    const listDueNotificationRecipients: Subscriptions["Service"]["listDueNotificationRecipients"] =
      Effect.fn("Subscriptions.listDueNotificationRecipients")(
        function* (nowUtc) {
          const mapError = mapToReadError(
            "Subscriptions.listDueNotificationRecipients",
          );

          const sendTimes = yield* database
            .select({
              timezone: usersTable.timezone,
              schedule: subscriptionsTable.schedule,
              subscriptions: count(),
            })
            .from(subscriptionsTable)
            .innerJoin(usersTable, eq(usersTable.id, subscriptionsTable.userId))
            .where(eq(usersTable.emailVerified, true))
            .groupBy(usersTable.timezone, subscriptionsTable.schedule)
            .pipe(mapError);

          // The database only matches exact stored values, so isDue stays the
          // single definition of due.
          const decoded = yield* Effect.forEach(sendTimes, (stored) =>
            decodeSendTime(stored).pipe(
              Effect.map(({ timezone, schedule }) =>
                Option.some({
                  ...stored,
                  isDue: SubscriptionTiming.isDue({
                    nowUtc,
                    user: { timezone },
                    subscription: { schedule },
                  }),
                }),
              ),
              Effect.catchTag("SchemaError", (error) =>
                Effect.logError("Skipping unreadable notification send time", {
                  ...stored,
                  error: error.message,
                }).pipe(Effect.as(Option.none())),
              ),
            ),
          );
          const checked = Array.getSomes(decoded);
          const due = checked.filter((sendTime) => sendTime.isDue);
          const notDue = checked
            .filter((sendTime) => !sendTime.isDue)
            .reduce((total, { subscriptions }) => total + subscriptions, 0);

          if (Array.isReadonlyArrayEmpty(due)) {
            return { recipients: [], notDue };
          }

          const rows = yield* database.query.subscriptionsTable
            .findMany({
              where: {
                user: { emailVerified: true },
                OR: due.map(({ timezone, schedule }) => ({
                  user: { timezone },
                  schedule: { eq: schedule },
                })),
              },
              with: {
                user: true,
                subject: true,
              },
              orderBy: { id: "asc" },
            })
            .pipe(mapError);

          const expected = due.reduce(
            (total, { subscriptions }) => total + subscriptions,
            0,
          );

          // A subscription removed between the two reads also lands here, which
          // costs one slower run. A missed recipient would get no email today.
          if (rows.length < expected) {
            yield* Effect.logError(
              "Due recipients are missing; loading everyone instead",
              { expected, loaded: rows.length },
            );

            return {
              recipients: yield* decodeReadableRecipients(
                yield* findVerifiedRecipients(),
              ),
              notDue: 0,
            };
          }

          return {
            recipients: yield* decodeReadableRecipients(
              rows.map(shapeNotificationRecipient),
            ),
            notDue,
          };
        },
      );

    const replaceForUser: Subscriptions["Service"]["replaceForUser"] =
      Effect.fn("Subscriptions.replaceForUser")(function* (input) {
        const subjectIds = Array.dedupe(input.subjectIds);

        yield* SubjectPolicy.ensureAllowance(input.user, subjectIds.length);

        const insertableSubscriptions = yield* Effect.forEach(
          subjectIds,
          (subjectId) =>
            Effect.gen(function* () {
              const subscriptionId =
                yield* id.makeFromBrandedSchema(SubscriptionId);

              return yield* encodeSubscription({
                id: subscriptionId,
                userId: input.user.id,
                subjectId,
                schedule: input.schedule,
                lastSentAt: null,
              });
            }),
        );

        const metadata = {
          userId: input.user.id,
          subscriptionCount: insertableSubscriptions.length,
        };

        return yield* database
          .transaction(() =>
            Effect.gen(function* () {
              // Lock the user so concurrent edits cannot merge their team lists,
              // including when the user has no subscriptions yet. Postgres holds
              // the row lock until this transaction commits or rolls back.
              yield* database
                .select({ id: usersTable.id })
                .from(usersTable)
                .where(eq(usersTable.id, input.user.id))
                .for("update")
                .pipe(
                  mapToReadError("Subscriptions.replaceForUser.lock", metadata),
                );

              const subjects = yield* assertSubjectsExist(subjectIds);

              if (hasConflictingSelections(subjects)) {
                return yield* new InvalidSubjectSelection({
                  invalidIds: subjectIds,
                });
              }

              // Remove dropped teams; retained rows keep their ID and last send.
              yield* database
                .delete(subscriptionsTable)
                .where(
                  and(
                    eq(subscriptionsTable.userId, input.user.id),
                    notInArray(subscriptionsTable.subjectId, subjectIds),
                  ),
                )
                .pipe(
                  Effect.catchTag(
                    "EffectDrizzleQueryError",
                    toWriteError("Subscriptions.replaceForUser", metadata),
                  ),
                );

              yield* database
                .insert(subscriptionsTable)
                .values(insertableSubscriptions)
                .onConflictDoUpdate({
                  target: [
                    subscriptionsTable.userId,
                    subscriptionsTable.subjectId,
                  ],
                  // Retained teams keep their identity and last successful send.
                  set: { schedule: input.schedule },
                })
                .pipe(
                  Effect.catchTag(
                    "EffectDrizzleQueryError",
                    toWriteError("Subscriptions.replaceForUser", metadata),
                  ),
                );

              return subjects;
            }),
          )
          .pipe(
            mapToTransactionError("Subscriptions.replaceForUser", metadata),
          );
      });

    const markSent: Subscriptions["Service"]["markSent"] = Effect.fn(
      "Subscriptions.markSent",
    )(function* (input) {
      const lastSentAt = yield* encodeLastSentAt(input.sentAt);
      const rows = yield* database
        .update(subscriptionsTable)
        .set({ lastSentAt })
        .where(eq(subscriptionsTable.id, input.subscriptionId))
        .returning({ id: subscriptionsTable.id })
        .pipe(
          mapToWriteError("Subscriptions.markSent", {
            subscriptionId: input.subscriptionId,
          }),
        );

      const row = Array.head(rows);

      if (Option.isNone(row)) {
        return yield* new DatabaseWriteError({
          operation: "Subscriptions.markSent",
          metadata: { subscriptionId: input.subscriptionId },
        });
      }
    });

    return Subscriptions.of({
      list,
      listForUser,
      listNotificationRecipients,
      listDueNotificationRecipients,
      replaceForUser,
      markSent,
    });
  }),
);
