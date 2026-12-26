import { Email } from "@dtpt/core/modules/email/service";
import { Events } from "@dtpt/core/modules/events/service";
import {
  Subscriptions,
  type NotificationRecipient,
} from "@dtpt/core/modules/subscriptions/service";
import { renderWeeklyDigest } from "@dtpt/core/modules/weekly-digest/email";
import { WeeklyDigest } from "@dtpt/core/modules/weekly-digest/schema";
import { weeklyDigestWindow } from "@dtpt/core/modules/weekly-digest/time";
import { supportsWeeklyDigest } from "@dtpt/core/modules/weekly-digest/scope";
import { Array, DateTime, Effect, Predicate, Result, Schedule } from "effect";

import { NotifyOptions } from "../notify/index.js";

export const WeeklyDigestOptions = NotifyOptions;
export type WeeklyDigestOptions = NotifyOptions;

const constraints = {
  read: { retries: 2 },
  send: { timeout: "10 seconds", retries: 1 },
} as const;

const readRetry = {
  schedule: Schedule.exponential("250 millis"),
  times: constraints.read.retries,
  while: Predicate.isTagged("DatabaseReadError"),
};

type EventsBySubject = Effect.Success<
  ReturnType<Events["Service"]["listBySubjects"]>
>;

const renderCurrentDigest = Effect.fn("WeeklyDigestJob.renderCurrentDigest")(
  function* (
    group: Array.NonEmptyReadonlyArray<NotificationRecipient>,
    window: ReturnType<typeof weeklyDigestWindow>,
    eventsBySubject: EventsBySubject,
  ) {
    const groups = yield* Effect.forEach(group, (recipient) =>
      Effect.gen(function* () {
        const subject = recipient.subscription.subject;
        const events = yield* Effect.fromResult(
          eventsBySubject.get(subject.id) ?? Result.succeed([]),
        );

        return {
          subject,
          events: events.filter(
            (event) =>
              DateTime.isGreaterThanOrEqualTo(event.startsAt, window.from) &&
              DateTime.isLessThan(event.startsAt, window.to),
          ),
        };
      }),
    );

    return yield* renderWeeklyDigest(
      WeeklyDigest.make({
        user: group[0].user,
        from: window.from,
        to: window.to,
        groups,
      }),
    );
  },
);

export const weeklyDigest = Effect.fn("WeeklyDigestJob")(function* (
  opts: WeeklyDigestOptions,
) {
  const subscriptions = yield* Subscriptions;
  const events = yield* Events;
  const now = opts.now ?? (yield* DateTime.now);

  const recipients = yield* subscriptions
    .listNotificationRecipients()
    .pipe(Effect.retry(readRetry));
  const selected = recipients.filter(
    (recipient) =>
      recipient.user.emailVerified &&
      supportsWeeklyDigest(recipient.subscription.subject) &&
      (!opts.userEmail || recipient.user.email === opts.userEmail),
  );
  const digests = Object.values(
    Array.groupBy(selected, (recipient) => recipient.user.id),
  ).map((group) => ({
    group,
    window: weeklyDigestWindow(now, group[0].user.timezone),
  }));

  if (!Array.isReadonlyArrayNonEmpty(digests)) return;

  // Local weeks differ by timezone, so read the span that covers all of them.
  const eventsBySubject = yield* events
    .listBySubjects(
      selected.map((recipient) => recipient.subscription.subject.id),
      {
        range: {
          from: Array.min(
            Array.map(digests, ({ window }) => window.from),
            DateTime.Order,
          ),
          to: Array.max(
            Array.map(digests, ({ window }) => window.to),
            DateTime.Order,
          ),
        },
      },
    )
    .pipe(Effect.retry(readRetry));

  yield* Effect.forEach(
    digests,
    Effect.fn("WeeklyDigestJob.user")(
      function* ({ group, window }) {
        const user = group[0].user;
        const identity = { userId: user.id, weekStart: window.weekStart };

        const rendered = yield* renderCurrentDigest(
          group,
          window,
          eventsBySubject,
        );

        if (opts.dryRun) {
          yield* Effect.logInfo("weekly digest: dry-run", {
            ...identity,
            rendered,
          });

          return;
        }

        const email = yield* Email;

        // An unanswered send may still have gone out; the retry reuses its key.
        yield* email
          .send(
            {
              recipient: user.email,
              idempotencyKey: `weekly-digest:${user.id}:${window.weekStart}`,
            },
            rendered,
          )
          .pipe(
            Effect.timeout(constraints.send.timeout),
            Effect.retry({
              times: constraints.send.retries,
              while: Predicate.isTagged("TimeoutError"),
            }),
          );

        yield* Effect.logInfo("weekly digest: sent", identity);
      },
      Effect.catchTags({
        SportsScheduleRenderError: (error) =>
          Effect.logError("weekly digest: invalid schedule", error),
        MmaScheduleRenderError: (error) =>
          Effect.logError("weekly digest: invalid schedule", error),
        SchemaError: (error) =>
          Effect.logError("weekly digest: invalid event", error),
        EmailRequestError: (error) =>
          Effect.logError("weekly digest: delivery failed", error),
        EmailResponseError: (error) =>
          Effect.logError("weekly digest: delivery rejected", error),
        TimeoutError: (error) =>
          Effect.logError("weekly digest: delivery timed out", error),
      }),
      Effect.catchCause((cause) =>
        Effect.logError("weekly digest: user failed", cause),
      ),
      (effect, { group }) =>
        effect.pipe(Effect.annotateLogs({ userId: group[0].user.id })),
    ),
    { discard: true },
  );
});
