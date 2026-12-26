import {
  cdlRematch,
  empire,
} from "@dtpt/core/modules/weekly-digest/__tests__/fixtures";
import { describe, expect, it } from "@effect/vitest";
import {
  DatabaseReadError,
  DatabaseWriteError,
  EmailAddress,
  Events,
  EventWithParticipants,
  Notifier,
  NotifierError,
  NotifierLayerConsole,
  NotificationRecipient,
  Subscriptions,
  type Notification,
} from "@dtpt/core";
import {
  DateTime,
  Deferred,
  Effect,
  Exit,
  Fiber,
  Layer,
  Logger,
  Schema,
} from "effect";
import { TestClock } from "effect/testing";

import {
  card,
  fighterA,
  fighterB,
  all,
} from "@dtpt/core/modules/mma/__tests__/fixtures";
import { notify } from "../index.js";

const decode = Schema.decodeUnknownSync;
const utc = decode(Schema.DateTimeUtcFromString);

const ids = {
  userA: "00000000-0000-4000-8000-000000000101",
  userB: "00000000-0000-4000-8000-000000000102",
  unsubscribeA: "00000000-0000-4000-8000-000000000201",
  unsubscribeB: "00000000-0000-4000-8000-000000000202",
  subjectA: "00000000-0000-4000-8000-000000000301",
  subjectB: "00000000-0000-4000-8000-000000000302",
  subscriptionA: "00000000-0000-4000-8000-000000000401",
  subscriptionB: "00000000-0000-4000-8000-000000000402",
  eventA: "00000000-0000-4000-8000-000000000501",
  eventB: "00000000-0000-4000-8000-000000000502",
  participantAway: "00000000-0000-4000-8000-000000000601",
  participantHome: "00000000-0000-4000-8000-000000000602",
};

const now = utc("2026-05-24T13:00:00.000Z");

const makeRecipient = (
  opts: {
    readonly userId?: string;
    readonly email?: string;
    readonly timezone?: string;
    readonly unsubscribeToken?: string;
    readonly subscriptionId?: string;
    readonly subjectId?: string;
    readonly sendAtSecondsLocal?: number;
    readonly lastSentAt?: string | null;
    readonly subjectName?: string;
  } = {},
) =>
  decode(NotificationRecipient)({
    user: {
      id: opts.userId ?? ids.userA,
      name: opts.email ?? "fan@example.com",
      email: opts.email ?? "fan@example.com",
      emailVerified: false,
      timezone: opts.timezone ?? "America/New_York",
      unsubscribeToken: opts.unsubscribeToken ?? ids.unsubscribeA,
      createdAt: new Date("2026-01-01T00:00:00.000Z"),
      updatedAt: new Date("2026-01-01T00:00:00.000Z"),
    },
    subscription: {
      id: opts.subscriptionId ?? ids.subscriptionA,
      userId: opts.userId ?? ids.userA,
      subjectId: opts.subjectId ?? ids.subjectA,
      schedule: {
        _tag: "fixed_local_time",
        sendAtSecondsLocal: opts.sendAtSecondsLocal ?? 9 * 60 * 60,
      },
      lastSentAt: opts.lastSentAt ?? null,
      subject: {
        id: opts.subjectId ?? ids.subjectA,
        _tag: "sports_team",
        details: {
          _tag: "sports_team",
          league: { id: "nba", conferenceId: "east" },
          location: "Boston",
          name: opts.subjectName ?? "Celtics",
          display: `Boston ${opts.subjectName ?? "Celtics"}`,
          abbreviation: "BOS",
          slug: "boston-celtics",
        },
      },
    },
  });

const makeEvent = (
  opts: {
    readonly id?: string;
    readonly startsAt?: string;
  } = {},
) =>
  decode(EventWithParticipants)({
    id: opts.id ?? ids.eventA,
    _tag: "sports_game",
    sourceId: `sports_game:seed:${opts.id ?? ids.eventA}`,
    startsAt: opts.startsAt ?? "2026-05-24T20:00:00.000Z",
    availability: "active",
    details: {
      _tag: "sports_game",
      leagueId: "nba",
    },
    participants: [
      {
        _tag: "sports_game",
        id: ids.participantAway,
        eventId: opts.id ?? ids.eventA,
        details: {
          _tag: "sports_game",
          role: "away",
          title: "New York Knicks",
        },
      },
      {
        _tag: "sports_game",
        id: ids.participantHome,
        eventId: opts.id ?? ids.eventA,
        details: {
          _tag: "sports_game",
          role: "home",
          title: "Boston Celtics",
        },
      },
    ],
  });

type HarnessOptions = {
  readonly recipients: readonly NotificationRecipient[];
  readonly notDue?: number;
  readonly eventsBySubject?: ReadonlyMap<
    string,
    readonly EventWithParticipants[]
  >;
  readonly listBySubject?: (
    subjectId: Parameters<Events["Service"]["listBySubject"]>[0],
    opts: Parameters<Events["Service"]["listBySubject"]>[1],
  ) => Effect.Effect<
    readonly EventWithParticipants[],
    DatabaseReadError | Schema.SchemaError
  >;
  readonly send?: (
    notification: Notification,
  ) => ReturnType<Notifier["Service"]["send"]>;
  readonly markSent?: (
    input: Parameters<Subscriptions["Service"]["markSent"]>[0],
  ) => ReturnType<Subscriptions["Service"]["markSent"]>;
};

const makeHarness = (opts: HarnessOptions) => {
  const deliveries: Notification[] = [];
  const markSentCalls: Parameters<Subscriptions["Service"]["markSent"]>[0][] =
    [];
  const eventQueries: {
    readonly subjectId: string;
    readonly opts: Parameters<Events["Service"]["listBySubject"]>[1];
  }[] = [];

  const SubscriptionsLayerTest = Layer.succeed(
    Subscriptions,
    Subscriptions.of({
      list: () => Effect.succeed([]),
      listForUser: () =>
        Effect.die("Notification jobs must not use account reads"),
      listNotificationRecipients: () => Effect.succeed(opts.recipients),
      listDueNotificationRecipients: () =>
        Effect.succeed({
          recipients: opts.recipients,
          notDue: opts.notDue ?? 0,
        }),
      replaceForUser: () => Effect.succeed([]),
      markSent: (input) =>
        Effect.sync(() => markSentCalls.push(input)).pipe(
          Effect.andThen(opts.markSent ? opts.markSent(input) : Effect.void),
        ),
    }),
  );

  const EventsLayerTest = Layer.succeed(
    Events,
    Events.of({
      listForUser: () => Effect.die("unused"),
      get: () => Effect.die("unused"),
      upsert: () => Effect.die("unused"),
      setParticipants: () => Effect.die("unused"),
      listBySubject: (subjectId, queryOpts) =>
        Effect.sync(() =>
          eventQueries.push({ subjectId, opts: queryOpts }),
        ).pipe(
          Effect.andThen(
            opts.listBySubject
              ? opts.listBySubject(subjectId, queryOpts)
              : Effect.succeed(opts.eventsBySubject?.get(subjectId) ?? []),
          ),
        ),
    }),
  );

  const NotifierLayerTest = Layer.succeed(
    Notifier,
    Notifier.of({
      send: (notification) =>
        Effect.sync(() => deliveries.push(notification)).pipe(
          Effect.andThen(opts.send ? opts.send(notification) : Effect.void),
        ),
    }),
  );

  return {
    deliveries,
    eventQueries,
    markSentCalls,
    layer: Layer.mergeAll(
      SubscriptionsLayerTest,
      EventsLayerTest,
      NotifierLayerTest,
    ),
  };
};

describe("notify orchestration", () => {
  it.effect(
    "sends both same-day CDL matches once for a team subscription",
    () => {
      const base = makeRecipient();
      const recipient = {
        ...base,
        subscription: {
          ...base.subscription,
          subject: empire,
          subjectId: empire.id,
        },
      };
      const harness = makeHarness({
        recipients: [recipient],
        eventsBySubject: new Map([[empire.id, cdlRematch]]),
      });

      return Effect.gen(function* () {
        yield* notify({ now: utc("2026-12-04T14:00:00Z") }).pipe(
          Effect.provide(harness.layer),
        );
        expect(harness.deliveries).toHaveLength(1);
        expect(harness.deliveries[0]?.events).toEqual(cdlRematch);
        expect(harness.markSentCalls).toHaveLength(1);
      });
    },
  );

  it.effect("sends one due notification and marks sent on success", () => {
    const recipient = makeRecipient();
    const event = makeEvent();
    const harness = makeHarness({
      recipients: [recipient],
      eventsBySubject: new Map([[recipient.subscription.subject.id, [event]]]),
    });

    return Effect.gen(function* () {
      yield* notify({ now }).pipe(Effect.provide(harness.layer));

      expect(harness.deliveries).toHaveLength(1);
      const [delivery] = harness.deliveries;
      expect(delivery).toBeDefined();
      if (!delivery) return;
      expect(delivery.subscription).not.toHaveProperty("subject");
      expect(DateTime.formatIso(delivery.sendAt)).toBe(
        "2026-05-24T13:00:00.000Z",
      );
      expect(harness.markSentCalls).toEqual([
        { subscriptionId: recipient.subscription.id, sentAt: now },
      ]);
    });
  });

  it.effect("queries events with the user's local day UTC range", () => {
    const recipient = makeRecipient();
    const harness = makeHarness({
      recipients: [recipient],
      eventsBySubject: new Map([
        [recipient.subscription.subject.id, [makeEvent()]],
      ]),
    });

    return Effect.gen(function* () {
      yield* notify({ dryRun: true, now }).pipe(Effect.provide(harness.layer));

      expect(harness.eventQueries).toHaveLength(1);
      const [eventQuery] = harness.eventQueries;
      expect(eventQuery).toBeDefined();
      if (!eventQuery?.opts?.range) return;
      expect(eventQuery.subjectId).toBe(recipient.subscription.subject.id);
      expect(DateTime.formatIso(eventQuery.opts.range.from)).toBe(
        "2026-05-24T04:00:00.000Z",
      );
      expect(DateTime.formatIso(eventQuery.opts.range.to)).toBe(
        "2026-05-25T04:00:00.000Z",
      );
      expect(eventQuery.opts.availability).toBeUndefined();
    });
  });

  it.effect("attempts notifier delivery in dry-run without markSent", () => {
    const recipient = makeRecipient();
    const harness = makeHarness({
      recipients: [recipient],
      eventsBySubject: new Map([
        [recipient.subscription.subject.id, [makeEvent()]],
      ]),
    });

    return Effect.gen(function* () {
      yield* notify({ dryRun: true, now }).pipe(Effect.provide(harness.layer));

      expect(harness.deliveries).toHaveLength(1);
      expect(harness.markSentCalls).toHaveLength(0);
    });
  });

  it.effect("console notifier layer does not require Resend config", () =>
    Effect.gen(function* () {
      yield* Notifier;
    }).pipe(Effect.provide(NotifierLayerConsole)),
  );

  it.effect(
    "force bypasses due and already-sent guards but still requires events",
    () => {
      const recipient = makeRecipient({
        sendAtSecondsLocal: 10 * 60 * 60,
        lastSentAt: "2026-05-24T12:00:00.000Z",
      });
      const harness = makeHarness({
        recipients: [recipient],
        eventsBySubject: new Map([
          [recipient.subscription.subject.id, [makeEvent()]],
        ]),
      });

      return Effect.gen(function* () {
        yield* notify({ force: true, now }).pipe(Effect.provide(harness.layer));

        expect(harness.deliveries).toHaveLength(1);
        expect(harness.markSentCalls).toHaveLength(1);
      });
    },
  );

  it.effect("filters recipients by user email", () =>
    Effect.gen(function* () {
      const target = makeRecipient({
        email: "target@example.com",
        subjectId: ids.subjectA,
        subscriptionId: ids.subscriptionA,
      });
      const other = makeRecipient({
        userId: ids.userB,
        email: "other@example.com",
        unsubscribeToken: ids.unsubscribeB,
        subjectId: ids.subjectB,
        subscriptionId: ids.subscriptionB,
        subjectName: "Knicks",
      });
      const userEmail = decode(EmailAddress)("target@example.com");
      const harness = makeHarness({
        recipients: [target, other],
        eventsBySubject: new Map([
          [target.subscription.subject.id, [makeEvent()]],
          [other.subscription.subject.id, [makeEvent({ id: ids.eventB })]],
        ]),
      });

      yield* notify({ userEmail, now }).pipe(Effect.provide(harness.layer));

      expect(harness.deliveries).toHaveLength(1);
      expect(harness.deliveries[0]?.user.email).toBe("target@example.com");
    }),
  );

  it.effect.each([
    { name: "forced", opts: { force: true }, expected: "all" },
    {
      name: "single-user",
      opts: { userEmail: decode(EmailAddress)("fan@example.com") },
      expected: "all",
    },
    { name: "dry", opts: { dryRun: true }, expected: "due" },
    { name: "scheduled", opts: {}, expected: "due" },
  ])(
    "loads $expected recipients for a $name run",
    Effect.fnUntraced(function* ({ opts, expected }) {
      const loads: string[] = [];
      const harness = makeHarness({ recipients: [] });
      const Recording = Layer.effect(
        Subscriptions,
        Effect.map(Subscriptions, (subscriptions) =>
          Subscriptions.of({
            ...subscriptions,
            listNotificationRecipients: () =>
              Effect.sync(() => {
                loads.push("all");
                return [];
              }),
            listDueNotificationRecipients: (nowUtc) =>
              Effect.sync(() => {
                expect(nowUtc).toBe(now);
                loads.push("due");
                return { recipients: [], notDue: 0 };
              }),
          }),
        ),
      ).pipe(Layer.provideMerge(harness.layer));

      yield* notify({ ...opts, now }).pipe(Effect.provide(Recording));

      expect(loads).toEqual([expected]);
    }),
  );

  it.effect(
    "skips delivery and markSent when there are no same-day events",
    () => {
      const recipient = makeRecipient();
      const harness = makeHarness({
        recipients: [recipient],
        eventsBySubject: new Map([[recipient.subscription.subject.id, []]]),
      });

      return Effect.gen(function* () {
        yield* notify({ force: true, now }).pipe(Effect.provide(harness.layer));

        expect(harness.deliveries).toHaveLength(0);
        expect(harness.markSentCalls).toHaveLength(0);
      });
    },
  );

  it.effect("continues later recipients after notifier send errors", () => {
    const first = makeRecipient({
      email: "first@example.com",
      subjectId: ids.subjectA,
      subscriptionId: ids.subscriptionA,
    });
    const second = makeRecipient({
      userId: ids.userB,
      email: "second@example.com",
      unsubscribeToken: ids.unsubscribeB,
      subjectId: ids.subjectB,
      subscriptionId: ids.subscriptionB,
      subjectName: "Knicks",
    });
    const harness = makeHarness({
      recipients: [first, second],
      eventsBySubject: new Map([
        [first.subscription.subject.id, [makeEvent()]],
        [second.subscription.subject.id, [makeEvent({ id: ids.eventB })]],
      ]),
      send: (notification) =>
        notification.subscription.id === first.subscription.id
          ? Effect.fail(
              new NotifierError({
                layer: "NotifierLayerEmail",
                message: "network",
                cause: new Error("network"),
              }),
            )
          : Effect.fail(
              new NotifierError({
                layer: "NotifierLayerEmail",
                message: "bad recipient",
              }),
            ),
    });

    return Effect.gen(function* () {
      yield* notify({ now }).pipe(Effect.provide(harness.layer));

      expect(harness.deliveries).toHaveLength(2);
      expect(harness.markSentCalls).toHaveLength(0);
    });
  });

  it.effect("continues later recipients after markSent fails", () => {
    const first = makeRecipient({
      email: "first@example.com",
      subjectId: ids.subjectA,
      subscriptionId: ids.subscriptionA,
    });
    const second = makeRecipient({
      userId: ids.userB,
      email: "second@example.com",
      unsubscribeToken: ids.unsubscribeB,
      subjectId: ids.subjectB,
      subscriptionId: ids.subscriptionB,
      subjectName: "Knicks",
    });
    const harness = makeHarness({
      recipients: [first, second],
      eventsBySubject: new Map([
        [first.subscription.subject.id, [makeEvent()]],
        [second.subscription.subject.id, [makeEvent({ id: ids.eventB })]],
      ]),
      markSent: (input) =>
        input.subscriptionId === first.subscription.id
          ? Effect.fail(
              new DatabaseWriteError({
                operation: "Subscriptions.markSent",
                metadata: { subscriptionId: input.subscriptionId },
              }),
            )
          : Effect.void,
    });

    return Effect.gen(function* () {
      yield* notify({ now }).pipe(Effect.provide(harness.layer));

      expect(harness.deliveries).toHaveLength(2);
      expect(harness.markSentCalls).toHaveLength(2);
    });
  });

  describe("when one recipient fails", () => {
    const first = makeRecipient({ email: "first@example.com" });
    const second = makeRecipient({
      userId: ids.userB,
      email: "second@example.com",
      unsubscribeToken: ids.unsubscribeB,
      subjectId: ids.subjectB,
      subscriptionId: ids.subscriptionB,
      subjectName: "Knicks",
    });
    const recipients = [first, second];
    const eventsBySubject = new Map([
      [first.subscription.subject.id, [makeEvent()]],
      [second.subscription.subject.id, [makeEvent({ id: ids.eventB })]],
    ]);
    const isFirst = (notification: Notification) =>
      notification.subscription.id === first.subscription.id;

    const run = (harness: ReturnType<typeof makeHarness>) =>
      Effect.gen(function* () {
        const fiber = yield* Effect.forkChild(
          notify({ now }).pipe(Effect.provide(harness.layer)),
        );
        yield* TestClock.adjust("5 minutes");
        yield* Fiber.join(fiber);
      });

    const expectOnlySecondMarked = (
      harness: ReturnType<typeof makeHarness>,
    ) => {
      expect(harness.markSentCalls).toEqual([
        { subscriptionId: second.subscription.id, sentAt: now },
      ]);
    };

    it.effect.each([
      {
        name: "failed",
        read: Effect.fail(
          new DatabaseReadError({ operation: "Events.listBySubject" }),
        ),
        attempts: 3,
      },
      { name: "unanswered", read: Effect.never, attempts: 3 },
      {
        name: "undecodable",
        read: Schema.decodeUnknownEffect(Schema.Array(EventWithParticipants))(
          "invalid",
        ),
        attempts: 1,
      },
      {
        name: "defective",
        read: Effect.die(new Error("driver defect")),
        attempts: 1,
      },
    ])(
      "continues after a $name events read",
      Effect.fnUntraced(function* ({ read, attempts }) {
        const harness = makeHarness({
          recipients,
          listBySubject: (subjectId) =>
            subjectId === first.subscription.subject.id
              ? read
              : Effect.succeed([makeEvent({ id: ids.eventB })]),
        });

        yield* run(harness);

        expect(harness.eventQueries).toHaveLength(attempts + 1);
        expect(harness.deliveries).toHaveLength(1);
        expectOnlySecondMarked(harness);
      }),
    );

    it.effect.each([
      { name: "never answers", send: Effect.never },
      { name: "dies", send: Effect.die(new Error("render defect")) },
    ])(
      "continues without resending when a send $name",
      Effect.fnUntraced(function* ({ send }) {
        const harness = makeHarness({
          recipients,
          eventsBySubject,
          send: (notification) => (isFirst(notification) ? send : Effect.void),
        });

        yield* run(harness);

        expect(harness.deliveries).toHaveLength(2);
        expectOnlySecondMarked(harness);
      }),
    );

    it.effect("continues when marking sent never answers", () => {
      const harness = makeHarness({
        recipients,
        eventsBySubject,
        markSent: (input) =>
          input.subscriptionId === first.subscription.id
            ? Effect.never
            : Effect.void,
      });

      return Effect.gen(function* () {
        yield* run(harness);

        expect(harness.deliveries).toHaveLength(2);
        expect(harness.markSentCalls).toHaveLength(2);
      });
    });

    it.effect("stops the run when interrupted", () =>
      Effect.gen(function* () {
        const sending = yield* Deferred.make<true>();
        const harness = makeHarness({
          recipients,
          eventsBySubject,
          send: () =>
            Deferred.succeed(sending, true).pipe(Effect.andThen(Effect.never)),
        });
        const fiber = yield* Effect.forkChild(
          notify({ now }).pipe(Effect.provide(harness.layer)),
        );

        yield* Deferred.await(sending);
        yield* Fiber.interrupt(fiber);
        const exit = yield* Fiber.await(fiber);

        expect(Exit.hasInterrupts(exit)).toBe(true);
        expect(harness.deliveries).toHaveLength(1);
        expect(harness.markSentCalls).toHaveLength(0);
      }),
    );
  });

  it.effect("retries loading recipients before failing the run", () => {
    let attempts = 0;
    const harness = makeHarness({ recipients: [] });
    const failure = new DatabaseReadError({
      operation: "Subscriptions.listDueNotificationRecipients",
    });
    const FailingSubscriptions = Layer.effect(
      Subscriptions,
      Effect.gen(function* () {
        const subscriptions = yield* Subscriptions;

        return Subscriptions.of({
          ...subscriptions,
          listDueNotificationRecipients: () =>
            Effect.suspend(() => {
              attempts += 1;
              return Effect.fail(failure);
            }),
        });
      }),
    ).pipe(Layer.provideMerge(harness.layer));

    return Effect.gen(function* () {
      const fiber = yield* Effect.forkChild(
        notify({ now }).pipe(Effect.provide(FailingSubscriptions), Effect.flip),
      );
      yield* TestClock.adjust("5 seconds");

      expect(yield* Fiber.join(fiber)).toBe(failure);
      expect(attempts).toBe(3);
    });
  });

  describe("when recipients share a subject", () => {
    const share = (index: number, timezone: string) =>
      makeRecipient({
        userId: `00000000-0000-4000-8000-00000000011${index.toString()}`,
        email: `fan${index.toString()}@example.com`,
        subscriptionId: `00000000-0000-4000-8000-00000000041${index.toString()}`,
        timezone,
      });

    it.effect("reads its events once per local day", () => {
      const harness = makeHarness({
        recipients: [
          share(1, "America/New_York"),
          share(2, "America/New_York"),
          share(3, "America/Los_Angeles"),
          share(4, "America/Toronto"),
        ],
        listBySubject: () => Effect.succeed([makeEvent()]),
      });

      return Effect.gen(function* () {
        yield* notify({ force: true, now }).pipe(Effect.provide(harness.layer));

        expect(harness.deliveries).toHaveLength(4);
        expect(
          harness.eventQueries.map(
            ({ opts }) => opts?.range && DateTime.formatIso(opts.range.from),
          ),
        ).toEqual(["2026-05-24T04:00:00.000Z", "2026-05-24T07:00:00.000Z"]);
      });
    });

    it.effect("reads again for the next recipient after a failed read", () => {
      let reads = 0;
      const harness = makeHarness({
        recipients: [
          share(1, "America/New_York"),
          share(2, "America/New_York"),
        ],
        listBySubject: () =>
          Effect.suspend(() => {
            reads += 1;
            return reads <= 3
              ? Effect.fail(
                  new DatabaseReadError({ operation: "Events.listBySubject" }),
                )
              : Effect.succeed([makeEvent()]);
          }),
      });

      return Effect.gen(function* () {
        const fiber = yield* Effect.forkChild(
          notify({ now }).pipe(Effect.provide(harness.layer)),
        );
        yield* TestClock.adjust("5 minutes");
        yield* Fiber.join(fiber);

        expect(harness.eventQueries).toHaveLength(4);
        expect(harness.deliveries.map(({ user }) => user.email)).toEqual([
          "fan2@example.com",
        ]);
      });
    });

    it.effect("decides due per timezone and send time", () => {
      const at = (hour: number) => ({ sendAtSecondsLocal: hour * 60 * 60 });
      const recipients = [
        makeRecipient({ email: "due-ny@example.com", ...at(9) }),
        makeRecipient({ email: "late-ny@example.com", ...at(6) }),
        makeRecipient({
          email: "due-la@example.com",
          timezone: "America/Los_Angeles",
          ...at(6),
        }),
        makeRecipient({
          email: "early-la@example.com",
          timezone: "America/Los_Angeles",
          ...at(9),
        }),
      ];
      const harness = makeHarness({
        recipients,
        listBySubject: () => Effect.succeed([makeEvent()]),
      });

      return Effect.gen(function* () {
        yield* notify({ now }).pipe(Effect.provide(harness.layer));

        expect(harness.deliveries.map(({ user }) => user.email)).toEqual([
          "due-ny@example.com",
          "due-la@example.com",
        ]);
      });
    });
  });

  it.effect("reports not-due recipients as a count, not a log each", () => {
    const logs: unknown[] = [];
    const CaptureLogs = Logger.layer([
      Logger.make((options) => logs.push(options.message)),
    ]);
    const harness = makeHarness({
      recipients: [
        makeRecipient({ sendAtSecondsLocal: 10 * 60 * 60 }),
        makeRecipient({ subscriptionId: ids.subscriptionB }),
      ],
      notDue: 5,
      eventsBySubject: new Map([
        [makeRecipient().subscription.subject.id, [makeEvent()]],
      ]),
    });

    return Effect.gen(function* () {
      yield* notify({ now }).pipe(
        Effect.provide(Layer.merge(harness.layer, CaptureLogs)),
      );

      expect(JSON.stringify(logs)).not.toContain("Skipping Recipient");
      expect(logs.at(-1)).toEqual([
        "notify: done",
        {
          processed: 7,
          sent: 1,
          failed: 0,
          notDue: 6,
          alreadySent: 0,
          noEvents: 0,
        },
      ]);
    });
  });
});

describe("UFC uses ordinary subject delivery rules", () => {
  it.effect(
    "sends separate emails for both fighters and coverage, grouping same-day cards per subject",
    () => {
      const recipients = [fighterA, fighterB, all].map((subject) => {
        const recipient = makeRecipient({
          subscriptionId: subject.id,
          subjectId: subject.id,
        });
        return {
          ...recipient,
          user: { ...recipient.user, emailVerified: true },
          subscription: { ...recipient.subscription, subject },
        };
      });
      const secondCard = { ...card, id: makeEvent({ id: ids.eventB }).id };
      const harness = makeHarness({
        recipients,
        eventsBySubject: new Map(
          recipients.map((recipient) => [
            recipient.subscription.subjectId,
            [card, secondCard],
          ]),
        ),
      });
      return Effect.gen(function* () {
        yield* notify({ now }).pipe(Effect.provide(harness.layer));
        expect(harness.deliveries).toHaveLength(3);
        expect(
          harness.deliveries.every((delivery) => delivery.events.length === 2),
        ).toBe(true);
        expect(
          new Set(harness.deliveries.map(Notifier.createDeliveryHash)).size,
        ).toBe(3);
        expect(harness.markSentCalls).toHaveLength(3);
      });
    },
  );
  it.effect(
    "retries a failed fighter send with the same key and leaves dry runs unmarked",
    () => {
      const base = makeRecipient({ subjectId: fighterA.id });
      const recipient = {
        ...base,
        subscription: { ...base.subscription, subject: fighterA },
      };
      const failed = makeHarness({
        recipients: [recipient],
        eventsBySubject: new Map([[fighterA.id, [card]]]),
        send: () =>
          Effect.fail(new NotifierError({ layer: "test", message: "failed" })),
      });
      const retried = makeHarness({
        recipients: [recipient],
        eventsBySubject: new Map([[fighterA.id, [card]]]),
      });
      return Effect.gen(function* () {
        yield* notify({ now }).pipe(Effect.provide(failed.layer));
        yield* notify({ now }).pipe(Effect.provide(retried.layer));
        expect(failed.markSentCalls).toHaveLength(0);
        expect(failed.deliveries.map(Notifier.createDeliveryHash)).toEqual(
          retried.deliveries.map(Notifier.createDeliveryHash),
        );
        expect(retried.markSentCalls).toHaveLength(1);
        const dry = makeHarness({
          recipients: [recipient],
          eventsBySubject: new Map([[fighterA.id, [card]]]),
        });
        yield* notify({ now, dryRun: true }).pipe(Effect.provide(dry.layer));
        expect(dry.markSentCalls).toHaveLength(0);
      });
    },
  );
});
