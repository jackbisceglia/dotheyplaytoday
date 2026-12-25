import { PGlite } from "@electric-sql/pglite";
import { expect, layer } from "@effect/vitest";
import { sql } from "drizzle-orm";
import { DateTime, Effect, Layer, Redacted, Schema } from "effect";
import { SecureRandom } from "effect/crypto";
import { readdirSync, readFileSync } from "node:fs";
import { createServer } from "node:net";

import {
  createDatabaseLayer,
  Database,
} from "../../../lib/database/service.js";
import { IdLayer } from "../../../lib/id/service.js";
import { Subscriptions, SubscriptionsLayer } from "../service.js";
import { SubscriptionTiming } from "../time.js";

const migrations = new URL(
  "../../../../../data/migrations/postgres/",
  import.meta.url,
);

const terminate = "X".charCodeAt(0);

/** Serves an in-memory Postgres over a socket, so the real driver is used. */
const databaseUrl = Effect.acquireRelease(
  Effect.promise(async () => {
    const database = new PGlite();
    for (const file of readdirSync(migrations).sort()) {
      if (file.endsWith(".sql")) {
        await database.exec(readFileSync(new URL(file, migrations), "utf8"));
      }
    }

    const server = createServer((socket) => {
      let pending = Promise.resolve();
      socket.on("data", (message) => {
        // PGlite has one session, which must outlive each client connection.
        if (message[0] === terminate) return;
        pending = pending.then(async () => {
          socket.write(await database.execProtocolRaw(message));
        });
      });
      socket.on("error", () => socket.destroy());
    });
    await new Promise<void>((resolve) =>
      server.listen(0, "127.0.0.1", resolve),
    );

    return { database, server };
  }),
  ({ database, server }) =>
    Effect.promise(async () => {
      server.close();
      await database.close();
    }),
).pipe(
  Effect.map(({ server }) => {
    const address = server.address();
    if (address === null || typeof address === "string") {
      throw new Error("Expected a TCP address");
    }

    return Redacted.make(
      `postgresql://postgres:password@127.0.0.1:${address.port.toString()}/postgres`,
    );
  }),
);

const DatabaseLayer = Layer.unwrap(
  Effect.map(databaseUrl, (url) => createDatabaseLayer(Effect.succeed(url))),
);
const TestLayer = SubscriptionsLayer.pipe(
  Layer.provide(IdLayer),
  Layer.provide(SecureRandom.layerWebCrypto),
  Layer.provideMerge(DatabaseLayer),
);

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

layer(Layer.effectDiscard(seed).pipe(Layer.provideMerge(TestLayer)))(
  "listDueNotificationRecipients",
  (it) => {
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

        const actual =
          yield* subscriptions.listDueNotificationRecipients(nowUtc);

        expect(everyone).toHaveLength(timezones.length * 96);
        expect(actual.recipients).toEqual(expected);
        expect(actual.notDue).toBe(everyone.length - expected.length);
        expect(expected.length > 0).toBe(!at.includes("14:07"));
      }),
    );

    it.effect(
      "fails like the full list when a stored schedule is invalid",
      () =>
        Effect.gen(function* () {
          const database = yield* Database;
          const subscriptions = yield* Subscriptions;
          yield* database.execute(sql`
          update subscriptions set schedule = '{"_tag":"fixed_local_time"}'
          where id = (
            select subscriptions.id from subscriptions
            join users on users.id = user_id where email_verified limit 1
          )`);

          const all = yield* Effect.flip(
            subscriptions.listNotificationRecipients(),
          );
          const due = yield* Effect.flip(
            subscriptions.listDueNotificationRecipients(
              DateTime.makeUnsafe("2027-01-02T14:00:00Z"),
            ),
          );

          expect(Schema.isSchemaError(all)).toBe(true);
          expect(Schema.isSchemaError(due)).toBe(true);
        }),
    );
  },
);
