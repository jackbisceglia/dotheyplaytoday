import { expect, layer } from "@effect/vitest";
import { sql } from "drizzle-orm";
import { DateTime, Effect, Layer, Logger, Schema } from "effect";

import { Database } from "../../../lib/database/service.js";
import { Subscriptions } from "../service.js";
import { SubscriptionTiming } from "../time.js";
import { hideFromDueReads, SubscriptionsLayerPostgres } from "./postgres.js";

const captureLogs = () => {
  const logs: unknown[] = [];

  return {
    logs,
    CaptureLogs: Logger.layer([
      Logger.make((options) => logs.push(options.message)),
    ]),
  };
};

const timezones = [
  "America/New_York",
  "Europe/London",
  "Australia/Sydney",
  "Australia/Lord_Howe",
  "Asia/Kathmandu",
  "Pacific/Chatham",
  "Pacific/Kiritimati",
  "Pacific/Pago_Pago",
];

/** One verified user per timezone, subscribed at every quarter hour. */
const seed = Effect.gen(function* () {
  const database = yield* Database;

  yield* database.execute(sql`
    insert into subjects (id, _tag, details)
    select gen_random_uuid()::text, 'sports_team', jsonb_build_object(
      '_tag', 'sports_team', 'league', '{"id":"nba","conferenceId":"east"}'::jsonb,
      'location', 'Team', 'name', slot::text, 'display', 'Team ' || slot,
      'abbreviation', 'T', 'slug', 'team-' || slot
    ) from generate_series(0, 95) slot`);

  for (const [index, timezone] of [...timezones, "America/Chicago"].entries()) {
    yield* database.execute(sql`
      insert into users (id, email, timezone, unsubscribe_token, email_verified)
      values (gen_random_uuid()::text, ${`fan${index.toString()}@example.com`}, ${timezone},
        gen_random_uuid()::text, ${timezones.includes(timezone)})`);
  }

  yield* database.execute(sql`
    insert into subscriptions (id, user_id, subject_id, schedule)
    select gen_random_uuid()::text, users.id, subjects.id, jsonb_build_object(
      '_tag', 'fixed_local_time',
      'sendAtSecondsLocal', (subjects.details ->> 'name')::int * 900
    ) from users cross join subjects`);
});

layer(
  Layer.effectDiscard(seed).pipe(
    Layer.provideMerge(SubscriptionsLayerPostgres),
  ),
)("listDueNotificationRecipients", (it) => {
  it.effect.each([
    { name: "a normal day", at: "2027-01-02T14:00:00Z" },
    { name: "a late tick", at: "2027-01-02T14:04:59Z" },
    { name: "an early tick", at: "2027-01-02T13:59:01Z" },
    { name: "a tick between slots", at: "2027-01-02T14:07:00Z" },
    { name: "the skipped US hour", at: "2027-03-14T07:00:00Z" },
    { name: "the repeated US hour", at: "2027-11-07T06:00:00Z" },
    { name: "the skipped UK hour", at: "2027-03-28T01:00:00Z" },
    { name: "the repeated UK hour", at: "2027-10-31T01:15:00Z" },
    { name: "the repeated Sydney hour", at: "2027-04-03T16:00:00Z" },
    { name: "the skipped Lord Howe half hour", at: "2027-10-02T15:30:00Z" },
    { name: "local midnight", at: "2027-01-02T10:00:00Z" },
  ])("matches isDue on $name", ({ at }) =>
    Effect.gen(function* () {
      const subscriptions = yield* Subscriptions;
      const nowUtc = DateTime.makeUnsafe(at);
      const everyone = yield* subscriptions.listNotificationRecipients();
      const expected = everyone.filter(({ subscription, user }) =>
        SubscriptionTiming.isDue({ nowUtc, subscription, user }),
      );

      const actual = yield* subscriptions.listDueNotificationRecipients(nowUtc);

      expect(everyone).toHaveLength(timezones.length * 96);
      expect(actual.recipients).toEqual(expected);
      expect(actual.notDue).toBe(everyone.length - expected.length);
      expect(expected.length > 0).toBe(!at.includes("14:07"));
    }),
  );

  it.effect("loads everyone when the due query misses a recipient", () => {
    const { logs, CaptureLogs } = captureLogs();

    return Effect.gen(function* () {
      const subscriptions = yield* Subscriptions;
      const nowUtc = DateTime.makeUnsafe("2027-01-02T14:00:00Z");
      const everyone = yield* subscriptions.listNotificationRecipients();
      const { recipients } =
        yield* subscriptions.listDueNotificationRecipients(nowUtc);
      const [hidden] = recipients;
      if (!hidden) throw new Error("Expected a due recipient");
      yield* hideFromDueReads(hidden.user.email);

      const actual = yield* subscriptions.listDueNotificationRecipients(nowUtc);

      expect(actual).toEqual({ recipients: everyone, notDue: 0 });
      expect(logs).toEqual([
        [
          "Due recipients are missing; loading everyone instead",
          { expected: recipients.length, loaded: recipients.length - 1 },
        ],
      ]);
    }).pipe(Effect.scoped, Effect.provide(CaptureLogs));
  });

  // The invalid rows written here stay in the shared database, so this runs last.
  it.effect("skips only recipients with an unreadable schedule or zone", () => {
    const { logs, CaptureLogs } = captureLogs();

    return Effect.gen(function* () {
      const database = yield* Database;
      const subscriptions = yield* Subscriptions;
      const nowUtc = DateTime.makeUnsafe("2027-01-02T14:00:00Z");
      const due = subscriptions
        .listDueNotificationRecipients(nowUtc)
        .pipe(
          Effect.map(({ recipients }) =>
            recipients.filter(({ subscription, user }) =>
              SubscriptionTiming.isDue({ nowUtc, subscription, user }),
            ),
          ),
        );
      const [badSchedule, badZone, ...rest] = yield* due;
      const [hidden] = rest;
      if (!badSchedule || !badZone || !hidden) {
        throw new Error("Expected due recipients");
      }
      yield* database.execute(sql`
          update subscriptions set schedule = '{"_tag":"fixed_local_time"}'
          where id = ${badSchedule.subscription.id}`);
      yield* database.execute(sql`
          update users set timezone = 'Mars/Olympus'
          where id = ${badZone.user.id}`);

      expect(yield* due).toEqual(rest);
      expect(JSON.stringify(logs)).toContain(
        "Skipping unreadable notification send time",
      );

      yield* hideFromDueReads(hidden.user.email);

      expect(yield* due).toEqual(rest);
      expect(JSON.stringify(logs)).toContain("loading everyone instead");
      expect(
        Schema.isSchemaError(
          yield* Effect.flip(subscriptions.listNotificationRecipients()),
        ),
      ).toBe(true);
    }).pipe(Effect.scoped, Effect.provide(CaptureLogs));
  });
});
