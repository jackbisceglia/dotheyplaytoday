import { DateTime, Duration } from "effect";

import type { User } from "../users/schema.js";
import type { Schedule, Subscription } from "./schema.js";

export type Range<T> = {
  readonly from: T;
  readonly to: T;
};

const CONSTRAINTS = {
  due: {
    msLow: Duration.toMillis("1 minute"),
    msHigh: Duration.toMillis("5 minutes"),
  },
};

/**
 * Formats the calendar date that a UTC instant lands on in a user's timezone.
 * Use this for local-day comparisons, not as user-facing display copy.
 */
const formatLocalDate = (utc: DateTime.Utc, tz: User["timezone"]) =>
  DateTime.formatIsoDate(DateTime.setZone(utc, tz));

/** Formats the local date of the Monday starting the week `utc` lands in. */
const formatLocalWeek = (utc: DateTime.Utc, tz: User["timezone"]) =>
  DateTime.formatIsoDate(
    DateTime.startOf(DateTime.setZone(utc, tz), "week", { weekStartsOn: 1 }),
  );

/**
 * Covers `days` local calendar days starting at today's local midnight.
 * Use `from` as the inclusive lower bound and `to` as the exclusive upper
 * bound for event queries. Local day boundaries account for DST changes.
 */
const localUtcRange = (input: {
  readonly nowUtc: DateTime.Utc;
  readonly timezone: User["timezone"];
  readonly days: number;
}): Range<DateTime.Utc> => {
  const zonedNow = DateTime.setZone(input.nowUtc, input.timezone);
  const fromLocal = DateTime.setParts(zonedNow, {
    hour: 0,
    minute: 0,
    second: 0,
    millisecond: 0,
  });
  const toLocal = DateTime.add(fromLocal, { days: input.days });

  return {
    from: DateTime.toUtc(fromLocal),
    to: DateTime.toUtc(toLocal),
  };
};

/**
 * Covers `weeks` local weeks starting on the local date `week`, but no earlier
 * than today's local midnight.
 */
const localWeeksUtcRange = (input: {
  readonly nowUtc: DateTime.Utc;
  readonly timezone: User["timezone"];
  readonly week: string;
  readonly weeks: number;
}): Range<DateTime.Utc> => {
  const today = DateTime.startOf(
    DateTime.setZone(input.nowUtc, input.timezone),
    "day",
  );
  const start = DateTime.makeZonedUnsafe(
    DateTime.toParts(DateTime.makeUnsafe(input.week)),
    { timeZone: input.timezone, adjustForTimeZone: true },
  );

  return {
    from: DateTime.toUtc(DateTime.max(start, today)),
    to: DateTime.toUtc(DateTime.add(start, { weeks: input.weeks })),
  };
};

/** Returns the UTC range for the local day containing `nowUtc`. */
const localDayUtcRange = (input: {
  readonly nowUtc: DateTime.Utc;
  readonly timezone: User["timezone"];
}): Range<DateTime.Utc> => localUtcRange({ ...input, days: 1 });

/**
 * Returns the UTC instant when a fixed-local subscription should send on the
 * local day containing `nowUtc`.
 */
const computeScheduleSendAtUtc = (input: {
  readonly schedule: Schedule;
  readonly timezone: User["timezone"];
  readonly nowUtc: DateTime.Utc;
}) => {
  const { hours, minutes, seconds } = Duration.parts(
    Duration.seconds(input.schedule.sendAtSecondsLocal),
  );
  const sendAtLocal = DateTime.setParts(
    DateTime.setZone(input.nowUtc, input.timezone),
    {
      hour: hours,
      minute: minutes,
      second: seconds,
      millisecond: 0,
    },
  );

  return DateTime.toUtc(sendAtLocal);
};

/**
 * Checks whether `nowUtc` is inside the accepted send window for a subscription.
 */
const isDue = (input: {
  readonly subscription: Pick<Subscription, "schedule">;
  readonly user: Pick<User, "timezone">;
  readonly nowUtc: DateTime.Utc;
}) => {
  const zonedNow = DateTime.setZone(input.nowUtc, input.user.timezone);
  // Send time is anchored from `now`, so early/late drift windows must check
  // the previous/current/next local days when they cross midnight.
  const candidates = [-1, 0, 1].map((days) =>
    computeScheduleSendAtUtc({
      schedule: input.subscription.schedule,
      timezone: input.user.timezone,
      nowUtc: DateTime.toUtc(DateTime.add(zonedNow, { days })),
    }),
  );

  return candidates.some((candidateUtc) => {
    const driftMs =
      DateTime.toEpochMillis(input.nowUtc) -
      DateTime.toEpochMillis(candidateUtc);

    return (
      driftMs >= -CONSTRAINTS.due.msLow && driftMs <= CONSTRAINTS.due.msHigh
    );
  });
};

/**
 * Checks whether the subscription was already sent on the same user-local date.
 */
const wasSentOnLocalDate = (input: {
  readonly lastSentAt: Subscription["lastSentAt"];
  readonly timezone: User["timezone"];
  readonly nowUtc: DateTime.Utc;
}) => {
  if (input.lastSentAt === null) return false;

  return (
    formatLocalDate(input.lastSentAt, input.timezone) ===
    formatLocalDate(input.nowUtc, input.timezone)
  );
};

export const SubscriptionTiming = {
  computeScheduleSendAtUtc,
  formatLocalDate,
  formatLocalWeek,
  isDue,
  localDayUtcRange,
  localUtcRange,
  localWeeksUtcRange,
  wasSentOnLocalDate,
};
