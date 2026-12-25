import type { DatabaseReadError } from "@dtpt/core/lib/database/errors";
import { Notification } from "@dtpt/core/modules/notifier/notification";
import { Notifier } from "@dtpt/core/modules/notifier/service";
import {
  Events,
  type EventWithParticipants,
} from "@dtpt/core/modules/events/service";
import {
  type NotificationRecipient,
  Subscriptions,
} from "@dtpt/core/modules/subscriptions/service";
import { Subscription } from "@dtpt/core/modules/subscriptions/schema";
import { SubscriptionTiming } from "@dtpt/core/modules/subscriptions/time";
import {
  EmailAddressFromString,
  type User,
} from "@dtpt/core/modules/users/schema";
import {
  Array,
  Cause,
  Data,
  DateTime,
  Effect,
  Option,
  Schedule,
  Schema,
} from "effect";

type WorkflowStep = "load-events" | "send" | "mark-sent";

// Recipients run one at a time, so one unanswered call would stall the rest.
const timeouts = {
  loadRecipients: "60 seconds",
  loadEvents: "10 seconds",
  send: "15 seconds",
  markSent: "10 seconds",
} as const;

const readRetry = {
  schedule: Schedule.exponential("250 millis").pipe(
    Schedule.upTo({ times: 2 }),
  ),
  while: (error: DatabaseReadError | Schema.SchemaError | Cause.TimeoutError) =>
    error._tag !== "SchemaError",
};

type NotifyContext = {
  readonly subscription: NotificationRecipient["subscription"]["id"];
  readonly user: NotificationRecipient["user"]["email"];
  readonly subject: NotificationRecipient["subscription"]["subject"]["id"];
};

class NotifySkipped extends Data.TaggedError("NotifyJobSkipped")<
  NotifyContext & { readonly reason: "not-due" | "already-sent" | "no-events" }
> {}

class NotifyFailed extends Data.TaggedError("NotifyJobFailed")<
  NotifyContext & { readonly step: WorkflowStep; readonly error: unknown }
> {}

/** Shares work between the recipients of one tick. Timezone math is slow. */
const makeTick = (nowUtc: DateTime.Utc) => {
  const due = new Map<string, boolean>();
  const localDays = new Map<
    string,
    ReturnType<typeof SubscriptionTiming.localDayUtcRange>
  >();
  const eventsToday = new Map<string, readonly EventWithParticipants[]>();

  const localDay = (timezone: User["timezone"]) => {
    const key = DateTime.zoneToString(timezone);
    const range =
      localDays.get(key) ??
      SubscriptionTiming.localDayUtcRange({ nowUtc, timezone });
    localDays.set(key, range);

    return range;
  };

  return {
    nowUtc,
    isDue: (
      subscription: Pick<Subscription, "schedule">,
      user: Pick<User, "timezone">,
    ) => {
      const key = `${DateTime.zoneToString(user.timezone)}|${subscription.schedule.sendAtSecondsLocal.toString()}`;
      const isDue =
        due.get(key) ??
        SubscriptionTiming.isDue({ nowUtc, subscription, user });
      due.set(key, isDue);

      return isDue;
    },
    listEventsToday: Effect.fn("Notify.listEventsToday")(function* (
      subjectId: Subscription["subjectId"],
      timezone: User["timezone"],
    ) {
      const range = localDay(timezone);
      const key = `${subjectId}|${DateTime.toEpochMillis(range.from).toString()}|${DateTime.toEpochMillis(range.to).toString()}`;
      const known = eventsToday.get(key);

      if (known) return known;

      const events = yield* Events;
      const loaded = yield* events
        .listBySubject(subjectId, { range })
        .pipe(Effect.timeout(timeouts.loadEvents), Effect.retry(readRetry));
      eventsToday.set(key, loaded);

      return loaded;
    }),
  };
};

type Tick = ReturnType<typeof makeTick>;

const assertIsDueNow = Effect.fn("assertIsDueNow")(function* (
  subscription: Subscription,
  user: User,
  tick: Tick,
  context: NotifyContext,
) {
  if (!tick.isDue(subscription, user)) {
    return yield* new NotifySkipped({ ...context, reason: "not-due" });
  }
});

const assertNotSentToday = Effect.fn("assertNotSentToday")(function* (
  subscription: Subscription,
  user: User,
  nowUtc: DateTime.Utc,
  context: NotifyContext,
) {
  const wasSentToday = SubscriptionTiming.wasSentOnLocalDate({
    lastSentAt: subscription.lastSentAt,
    nowUtc,
    timezone: user.timezone,
  });

  if (wasSentToday) {
    return yield* new NotifySkipped({ reason: "already-sent", ...context });
  }
});

const requireHasEventsToday = Effect.fn("assertHasEventsToday")(function* (
  events: readonly EventWithParticipants[],
  context: NotifyContext,
) {
  const hasElements = Array.isReadonlyArrayNonEmpty(events);

  if (!hasElements) {
    return yield* new NotifySkipped({ reason: "no-events", ...context });
  }

  return events;
});

const notifyOneRecipient = Effect.fn("Notify.notifyOneRecipient")(
  function* (
    recipient: NotificationRecipient,
    tick: Tick,
    opts: { readonly dryRun: boolean; readonly force: boolean },
  ) {
    const subscriptions = yield* Subscriptions;
    const notifier = yield* Notifier;

    const { subscription, user } = recipient;
    const now = tick.nowUtc;

    const ctx: NotifyContext = {
      subscription: subscription.id,
      user: user.email,
      subject: subscription.subject.id,
    };

    if (!opts.force) {
      yield* assertIsDueNow(subscription, user, tick, ctx);
      yield* assertNotSentToday(subscription, user, now, ctx);
    }

    const eventsToday = yield* tick
      .listEventsToday(subscription.subject.id, user.timezone)
      .pipe(
        Effect.mapError(
          (error) => new NotifyFailed({ ...ctx, error, step: "load-events" }),
        ),
      );

    const eventsToInclude = yield* requireHasEventsToday(eventsToday, ctx);

    const toSendAt = SubscriptionTiming.computeScheduleSendAtUtc({
      nowUtc: now,
      schedule: subscription.schedule,
      timezone: user.timezone,
    });

    const notification = Notification.make({
      sendAt: toSendAt,
      user,
      subscription,
      subject: subscription.subject,
      events: eventsToInclude,
    });

    yield* Effect.logInfo(
      opts.dryRun ? "notify: dry-run would send" : "notify: sending",
      {
        ...ctx,
        eventCount: eventsToInclude.length,
        sendAt: DateTime.formatIso(notification.sendAt),
      },
    );

    // A timed-out send may still have been accepted, so it is never retried here.
    yield* notifier.send(notification).pipe(
      Effect.timeout(timeouts.send),
      Effect.mapError(
        (error) => new NotifyFailed({ ...ctx, error, step: "send" }),
      ),
    );

    yield* Effect.logInfo(
      opts.dryRun ? "notify: dry-run delivered" : "notify: sent",
      {
        ...ctx,
        eventCount: eventsToInclude.length,
      },
    );

    if (!opts.dryRun) {
      yield* subscriptions
        .markSent({ subscriptionId: subscription.id, sentAt: now })
        .pipe(
          Effect.timeout(timeouts.markSent),
          Effect.mapError(
            (error) => new NotifyFailed({ ...ctx, error, step: "mark-sent" }),
          ),
        );

      yield* Effect.logInfo("notify: marked sent", ctx);
    }

    return "sent" as const;
  },
  Effect.catchTags({
    NotifyJobSkipped: (e) =>
      Effect.gen(function* () {
        // Nearly every recipient is not due on a given tick; logging each one
        // exceeds Cloudflare's per-invocation log limit and hides failures.
        if (e.reason !== "not-due") {
          yield* Effect.logInfo("Skipping Recipient", {
            reason: e.reason,
            subscription: e.subscription,
            user: e.user,
            subject: e.subject,
          });
        }

        return e.reason;
      }),
    NotifyJobFailed: (e) =>
      Effect.logError(`Recipient failed on ${e.step} `, {
        subscription: e.subscription,
        user: e.user,
        subject: e.subject,
        error: e.error,
      }).pipe(Effect.as("failed" as const)),
  }),
  (effect, recipient) =>
    effect.pipe(
      Effect.catchCauseIf(
        (cause) => !Cause.hasInterrupts(cause),
        (cause) =>
          Effect.logError(
            "Recipient failed unexpectedly",
            {
              subscription: recipient.subscription.id,
              user: recipient.user.email,
              subject: recipient.subscription.subject.id,
            },
            cause,
          ).pipe(Effect.as("failed" as const)),
      ),
    ),
);

export type NotifyOptions = Partial<typeof NotifyOptions.Type>;
export const NotifyOptions = Schema.Struct({
  dryRun: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ),
  force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  userEmail: Schema.optional(EmailAddressFromString),
  now: Schema.optional(Schema.DateTimeUtcFromString),
});

export const notify = Effect.fn("Notify")(function* (opts: NotifyOptions) {
  const subscriptions = yield* Subscriptions;

  const targetUser = Option.fromNullishOr(opts.userEmail);
  const now = opts.now ?? (yield* DateTime.now);

  yield* Effect.logInfo("notify: start", {
    dryRun: opts.dryRun ?? false,
    force: opts.force ?? false,
    now: DateTime.formatIso(now),
    userEmail: opts.userEmail,
  });

  // Forced and single-user runs report on recipients whether or not they are due.
  const loadRecipients =
    opts.force || Option.isSome(targetUser)
      ? subscriptions
          .listNotificationRecipients()
          .pipe(Effect.map((recipients) => ({ recipients, notDue: 0 })))
      : subscriptions.listDueNotificationRecipients(now);
  const { recipients, notDue } = yield* loadRecipients.pipe(
    Effect.timeout(timeouts.loadRecipients),
    Effect.retry(readRetry),
  );
  const toProcess = targetUser.pipe(
    Option.match({
      onNone: () => recipients,
      onSome: (e) => Array.filter(recipients, (r) => r.user.email === e),
    }),
  );

  yield* Effect.logInfo("notify: loaded", {
    recipients: recipients.length,
    selected: toProcess.length,
    notDue,
  });

  if (Option.isSome(targetUser) && Array.isReadonlyArrayEmpty(toProcess)) {
    yield* Effect.logInfo("notify: user filter matched no recipients", {
      userEmail: targetUser.value,
    });
  }

  const tick = makeTick(now);
  const outcomes = yield* Effect.forEach(toProcess, (recipient) =>
    notifyOneRecipient(recipient, tick, {
      dryRun: opts.dryRun ?? false,
      force: opts.force ?? false,
    }),
  );

  const count = (outcome: (typeof outcomes)[number]) =>
    Array.countBy(outcomes, (value) => value === outcome);

  yield* Effect.logInfo("notify: done", {
    processed: toProcess.length + notDue,
    sent: count("sent"),
    failed: count("failed"),
    notDue: notDue + count("not-due"),
    alreadySent: count("already-sent"),
    noEvents: count("no-events"),
  });
});
