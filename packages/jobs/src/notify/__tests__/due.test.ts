import {
  Database,
  Events,
  type Notification,
  Notifier,
  Subscriptions,
} from "@dtpt/core";
import { cdlRematch } from "@dtpt/core/modules/weekly-digest/__tests__/fixtures";
import {
  hideFromDueReads,
  SubscriptionsLayerPostgres,
} from "@dtpt/core/modules/subscriptions/__tests__/postgres";
import { expect, layer } from "@effect/vitest";
import { DateTime, Effect, Layer, Logger } from "effect";

import { notify } from "../index.js";

const seed = Effect.gen(function* () {
  const database = yield* Database;

  yield* database.execute(`
    insert into subjects (id, _tag, details)
    values (gen_random_uuid()::text, 'sports_team', '{
      "_tag":"sports_team","league":{"id":"nba","conferenceId":"east"},
      "location":"Boston","name":"Celtics","display":"Boston Celtics",
      "abbreviation":"BOS","slug":"boston-celtics"}')`);
  yield* database.execute(`
    insert into users (id, email, timezone, unsubscribe_token, email_verified)
    select gen_random_uuid()::text, name || '@example.com', 'America/New_York',
      gen_random_uuid()::text, true
    from unnest(array['due-a', 'due-b', 'later']) name`);
  yield* database.execute(`
    insert into subscriptions (id, user_id, subject_id, schedule)
    select gen_random_uuid()::text, users.id, subjects.id, jsonb_build_object(
      '_tag', 'fixed_local_time',
      'sendAtSecondsLocal', case when email like 'due%' then 32400 else 36000 end
    ) from users cross join subjects`);
});

layer(
  Layer.effectDiscard(seed).pipe(
    Layer.provideMerge(SubscriptionsLayerPostgres),
  ),
)("notify with stored subscriptions", (it) => {
  it.effect("still emails a due recipient the due query omits, once", () => {
    const deliveries: Notification[] = [];
    const logs: unknown[] = [];
    const TestLayer = Layer.mergeAll(
      Layer.mock(Events, { listBySubject: () => Effect.succeed(cdlRematch) }),
      Layer.succeed(
        Notifier,
        Notifier.of({
          send: (notification) =>
            Effect.sync(() => {
              deliveries.push(notification);
            }),
        }),
      ),
      Logger.layer([Logger.make((options) => logs.push(options.message))]),
    );

    return Effect.gen(function* () {
      const now = DateTime.makeUnsafe("2027-01-02T14:00:00Z");
      yield* hideFromDueReads("due-b@example.com");

      yield* notify({ now });
      yield* notify({ now });

      expect(deliveries.map(({ user }) => user.email).sort()).toEqual([
        "due-a@example.com",
        "due-b@example.com",
      ]);
      expect(logs).toContainEqual([
        "Due recipients are missing; loading everyone instead",
        { expected: 2, loaded: 1 },
      ]);
      expect(logs).toContainEqual([
        "notify: done",
        {
          processed: 3,
          sent: 2,
          failed: 0,
          notDue: 1,
          alreadySent: 0,
          noEvents: 0,
        },
      ]);

      const subscriptions = yield* Subscriptions;
      const marked = (yield* subscriptions.list()).filter(
        ({ lastSentAt }) => lastSentAt !== null,
      );
      expect(marked).toHaveLength(2);
    }).pipe(Effect.scoped, Effect.provide(TestLayer));
  });
});
