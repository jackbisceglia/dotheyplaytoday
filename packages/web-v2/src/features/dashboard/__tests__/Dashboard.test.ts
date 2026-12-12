import { UpdateSubscriptionsRequest } from "@dtpt/core/contracts/subscription";
import { EventWithParticipants } from "@dtpt/core/modules/events/joined";
import { Subject } from "@dtpt/core/modules/subjects/schema";
import { SubscriptionWithSubject } from "@dtpt/core/modules/subscriptions/schema";
import {
  ConfigProvider,
  Effect,
  Layer,
  Option,
  Schema,
  type Scope,
} from "effect";
import { HttpClient, HttpClientResponse } from "effect/http";
import { TestClock } from "effect/testing";
import { Router, type Component } from "effect/ui";
import { HtmlLocator, HtmlPlay } from "effect/ui/html/testing";
import { Locator, TestHost } from "effect/ui/testing";
import { expect, it, vi } from "vitest";

import { App } from "../../../App.js";
import { AuthClient, createWebAuthClient } from "../../../lib/auth/client.js";
import { RefetchSession } from "../../../lib/auth/session.js";
import { GetEvents, RetryEvents } from "../../../lib/queries/events.js";
import {
  GetPreferences,
  PreferencesResponse,
  RetryPreferences,
} from "../../../lib/queries/preferences.js";
import { GetSubjects, RetrySubjects } from "../../../lib/queries/subjects.js";
import { AppRoute } from "../../../lib/routes.js";
import { SignOut } from "../../../pages/Home.js";
import { makeLoginCommandLayers } from "../../auth/Login.js";
import { SubmitFeedback } from "../../feedback/FeedbackForm.js";
import { SubmitSignup } from "../../signup/SignupForm.js";
import { SubmitUnsubscribe } from "../../unsubscribe/Confirmation.js";
import { UpdateSubscriptions } from "../EditPicks.js";

function team(index: number, name: string) {
  return Schema.decodeUnknownSync(Subject)({
    id: `20000000-0000-4000-8000-00000000000${String(index)}`,
    _tag: "sports_team",
    details: {
      _tag: "sports_team",
      league: { id: "nba", conferenceId: "east" },
      display: name,
      location: name,
      name,
      abbreviation: name.slice(0, 3).toUpperCase(),
    },
  });
}

const atlanta = team(1, "Atlanta");
const boston = team(2, "Boston");
const chicago = team(3, "Chicago");
const dallas = team(4, "Dallas");
const denver = team(5, "Denver");
const catalog = [atlanta, boston, chicago, dallas, denver];

function subscription(subject: Subject) {
  return Schema.decodeUnknownSync(SubscriptionWithSubject)({
    id: subject.id,
    userId: "10000000-0000-4000-8000-000000000001",
    subjectId: subject.id,
    subject,
    schedule: { _tag: "fixed_local_time", sendAtSecondsLocal: 32400 },
    lastSentAt: null,
  });
}

function game(
  id: string,
  subject: Subject,
  opponent: Subject,
  startsAt: string,
) {
  return Schema.decodeUnknownSync(EventWithParticipants)({
    id,
    startsAt,
    _tag: "sports_game",
    availability: "active",
    sourceId: `sports_game:manual:${id}`,
    details: { _tag: "sports_game", leagueId: "nba" },
    participants: [subject, opponent].map(
      ({ id: participantId, details }, index) => ({
        id: participantId,
        eventId: id,
        _tag: "sports_game",
        details: {
          _tag: "sports_game",
          role: index === 0 ? "home" : "away",
          title: details.display,
        },
      }),
    ),
  });
}

const preferences = Schema.decodeUnknownSync(PreferencesResponse)({
  user: { email: "fan@example.com", timezone: "America/New_York" },
  subscriptions: [subscription(atlanta), subscription(boston)],
});
const events = [
  {
    ...subscription(atlanta),
    events: [
      game(
        "30000000-0000-4000-8000-000000000001",
        atlanta,
        chicago,
        "2026-12-05T23:00:00Z",
      ),
    ],
  },
  {
    ...subscription(boston),
    events: [
      game(
        "30000000-0000-4000-8000-000000000002",
        boston,
        dallas,
        "2026-12-06T20:00:00Z",
      ),
    ],
  },
];

const button = (name: string) => HtmlLocator.role("button", { name });
const pin = (name: string) => button(`Show only ${name} events`);
const remove = (name: string) => button(`Remove ${name}`);
const pick = (name: string) =>
  Locator.and(
    Locator.className("team-card"),
    HtmlLocator.role("button", { name: new RegExp(name) }),
  );
const sendTime = HtmlLocator.label("Send time");
const schedule = Locator.className("dashboard-schedule");
const row = Locator.className("dashboard-schedule-row");
const focused = Locator.attr("data-focused", "true");
const toast = Locator.className("toast-description");

const mount = (path: string) =>
  Effect.gen(function* () {
    const route = AppRoute.parse(path);
    if (Option.isNone(route)) throw new Error("Expected an application route");
    const play = yield* HtmlPlay.make(App, { route: route.value });
    yield* TestHost.settle;
    const mounted = play.root
      .log()
      .find(
        (entry) =>
          entry._tag === "Mounted" &&
          entry.component.definition.name === "SessionProvider",
      );
    const owner =
      mounted?._tag === "Mounted"
        ? play.root.instance(mounted.instance)
        : undefined;
    if (!owner) throw new Error("Expected a mounted SessionProvider");
    yield* owner.dispatch({
      _tag: "ChangedSession",
      session: { status: "authenticated" },
    });
    yield* TestHost.settle;
    return play;
  });

type Options = {
  readonly path?: string;
  readonly failFirstLoad?: boolean;
  readonly failSave?: boolean;
  readonly failSignOut?: boolean;
};

function run<E>(
  test: (context: {
    readonly path: string;
    readonly history: ReturnType<typeof Router.memoryHistory>;
    readonly reads: { preferences: number; events: number; subjects: number };
    readonly payloads: readonly (typeof UpdateSubscriptionsRequest.Type)[];
    readonly signOut: () => Effect.Effect<undefined, "SignOutFailed">;
  }) => Effect.Effect<
    undefined,
    E,
    TestHost.TestHost | Scope.Scope | Component.Requirements<typeof App>
  >,
  options: Options = {},
) {
  const path = options.path ?? "/home";
  const history = Router.memoryHistory(path);
  const auth = createWebAuthClient("https://api.example.com");
  vi.spyOn(auth.useSession, "subscribe").mockImplementation(
    () => () => undefined,
  );

  const reads = { preferences: 0, events: 0, subjects: 0 };
  const payloads: (typeof UpdateSubscriptionsRequest.Type)[] = [];
  let saved = preferences;
  const updateLayer = UpdateSubscriptions.layer.pipe(
    Layer.provide(
      Layer.succeed(
        HttpClient.HttpClient,
        HttpClient.make((request) =>
          Effect.sync(() => {
            expect(request.method).toBe("POST");
            expect(request.url).toBe(
              "https://api.example.com/api/user/subscription",
            );
            if (request.body._tag !== "Uint8Array")
              throw new Error("Expected JSON update payload");
            const payload = Schema.decodeUnknownSync(
              UpdateSubscriptionsRequest,
            )(JSON.parse(new TextDecoder().decode(request.body.body)));
            payloads.push(payload);
            if (options.failSave) {
              return HttpClientResponse.fromWeb(
                request,
                new Response(null, { status: 500 }),
              );
            }
            saved = {
              ...preferences,
              subscriptions: catalog.flatMap((subject) =>
                payload.subjectIds.includes(subject.id)
                  ? [{ ...subscription(subject), schedule: payload.schedule }]
                  : [],
              ),
            };
            return HttpClientResponse.fromWeb(
              request,
              Response.json({ ok: true }),
            );
          }),
        ),
      ),
    ),
  );
  const signOut = vi.fn(() =>
    options.failSignOut
      ? Effect.fail("SignOutFailed" as const)
      : Effect.succeed(undefined),
  );
  const services = Layer.mergeAll(
    TestHost.layer(),
    TestClock.layer(),
    Router.memory({ routes: AppRoute, history }),
    ConfigProvider.layer(
      ConfigProvider.fromUnknown({
        VITE_API_URL_BASE: "https://api.example.com",
      }),
    ),
    Layer.succeed(AuthClient, auth),
    RefetchSession.toLayer(() => Effect.void),
    makeLoginCommandLayers(auth),
    SubmitSignup.toLayer(() => Effect.die(new Error("Unexpected signup"))),
    SubmitFeedback.toLayer(() => Effect.die(new Error("Unexpected feedback"))),
    SubmitUnsubscribe.toLayer(() =>
      Effect.die(new Error("Unexpected unsubscribe")),
    ),
    GetPreferences.toLayer(() =>
      Effect.suspend(() => {
        reads.preferences++;
        return options.failFirstLoad && reads.preferences === 1
          ? Effect.fail("PreferencesLoadFailed")
          : Effect.succeed(saved);
      }),
    ),
    GetEvents.toLayer(() =>
      Effect.suspend(() => {
        reads.events++;
        return options.failFirstLoad && reads.events === 1
          ? Effect.fail("EventsLoadFailed")
          : Effect.succeed(events);
      }),
    ),
    GetSubjects.toLayer(() =>
      Effect.suspend(() => {
        reads.subjects++;
        return options.failFirstLoad && reads.subjects === 1
          ? Effect.fail("SubjectsLoadFailed")
          : Effect.succeed(catalog);
      }),
    ),
    RetryPreferences.layer,
    RetryEvents.layer,
    RetrySubjects.layer,
    updateLayer,
    SignOut.toLayer(signOut),
  );
  return Effect.runPromise(
    test({ path, history, reads, payloads, signOut }).pipe(
      Effect.scoped,
      Effect.provide(services),
    ),
  );
}

it("renders the saved roster, delivery time, and schedule", () =>
  run(({ path }) =>
    Effect.gen(function* () {
      const play = yield* mount(path);
      yield* play
        .expect(pin("Atlanta"))
        .toHaveAttribute("aria-pressed", "false");
      yield* play.expect(pin("Boston")).toExist();
      yield* play
        .expect(Locator.className("dashboard-lede"))
        .toHaveText("We'll email you at 9:00 AM on event day");
      expect(play.root.all(row)).toHaveLength(2);
      yield* play
        .expect(schedule)
        .toHaveText(/Atlanta.*Chicago.*Boston.*Dallas/);
      return undefined;
    }),
  ));

it("retries all three queries after a dashboard load error", () =>
  run(
    ({ path, reads }) =>
      Effect.gen(function* () {
        const play = yield* mount(path);
        yield* play
          .expect(Locator.className("form-error"))
          .toHaveText("We couldn't load your dashboard.");
        expect(reads).toEqual({ preferences: 1, events: 1, subjects: 1 });
        yield* play.click(button("Try again"));
        yield* play.expect(pin("Atlanta")).toExist();
        expect(reads).toEqual({ preferences: 2, events: 2, subjects: 2 });
        return undefined;
      }),
    { failFirstLoad: true },
  ));

it("enforces the four-pick limit, explains an empty draft, and restores the roster on cancel", () =>
  run(({ path }) =>
    Effect.gen(function* () {
      const play = yield* mount(path);
      yield* play.click(button("+ Add pick"));
      yield* play.expect(Locator.attr("id", "editor-heading")).toBeFocused();
      yield* play.click(pick("Chicago"));
      yield* play.click(pick("Dallas"));
      yield* play.click(pick("Denver"));
      yield* play.expect(pick("Denver")).toHaveAttributes({
        "aria-pressed": "false",
        "data-rejected": "true",
      });
      yield* play
        .expect(toast)
        .toHaveText("You can make up to 4 picks. Remove one to make room.");
      yield* TestClock.adjust(280);
      expect(play.root.get(pick("Denver")).attrs).not.toHaveProperty(
        "data-rejected",
      );
      for (const name of ["Atlanta", "Boston", "Chicago", "Dallas"]) {
        yield* play.click(remove(name));
      }
      yield* play.expect(button("Save")).toBeDisabled();
      yield* play
        .expect(Locator.className("roster-slot-error"))
        .toHaveText("Make a pick to save");
      yield* play.click(button("Cancel"));
      yield* play.expect(button("Edit")).toBeFocused();
      yield* play.expect(pin("Atlanta")).toExist();
      yield* play.expect(pin("Boston")).toExist();
      yield* play.expect(pin("Chicago")).toBeAbsent();
      return undefined;
    }),
  ));

it("posts draft picks and send time, refreshes the saved view, and confirms the save", () =>
  run(({ path, payloads, reads }) =>
    Effect.gen(function* () {
      const play = yield* mount(path);
      yield* play.click(button("Edit"));
      yield* play.click(remove("Boston"));
      yield* play.click(pick("Chicago"));
      yield* play.change(sendTime, "36000");
      yield* play.click(button("Save"));
      expect(payloads).toEqual([
        {
          subjectIds: [atlanta.id, chicago.id],
          schedule: { _tag: "fixed_local_time", sendAtSecondsLocal: 36000 },
        },
      ]);
      expect(reads).toEqual({ preferences: 2, events: 2, subjects: 1 });
      yield* play
        .expect(Locator.className("dashboard-feedback"))
        .toHaveText("Your picks and send time are saved.");
      yield* play
        .expect(Locator.className("dashboard-lede"))
        .toHaveText("We'll email you at 10:00 AM on event day");
      yield* play.expect(button("Edit")).toBeFocused();
      yield* play.expect(pin("Chicago")).toExist();
      yield* play.expect(pin("Boston")).toBeAbsent();
      return undefined;
    }),
  ));

it("keeps the draft editable after a failed save", () =>
  run(
    ({ path, payloads }) =>
      Effect.gen(function* () {
        const play = yield* mount(path);
        yield* play.click(button("Edit"));
        yield* play.click(remove("Boston"));
        yield* play.click(pick("Chicago"));
        yield* play.change(sendTime, "36000");
        yield* play.click(button("Save"));
        expect(payloads).toHaveLength(1);
        yield* play
          .expect(toast)
          .toHaveText(
            "We couldn't save your changes. Your picks are still here; try again.",
          );
        yield* play.expect(remove("Boston")).toBeAbsent();
        yield* play.expect(remove("Chicago")).toExist();
        yield* play.expect(sendTime).toHaveValue("36000");
        yield* play.expect(button("Save")).toBeDisabled(false);
        return undefined;
      }),
    { failSave: true },
  ));

it("pins schedule rows through replace navigation and clears the pin on unpin or edit", () =>
  run(
    ({ path, history }) =>
      Effect.gen(function* () {
        const play = yield* mount(path);
        yield* play.expect(schedule).toExist();
        expect(play.root.get(schedule).attrs).not.toHaveProperty("data-focus");
        yield* play.fire(pin("Atlanta"), "pointerenter", {
          pointerType: "touch",
        });
        yield* play.expectIgnored();
        expect(play.root.get(schedule).attrs).not.toHaveProperty("data-focus");
        yield* play.fire(pin("Atlanta"), "pointerenter", {
          pointerType: "mouse",
        });
        yield* play.expect(schedule).toHaveAttribute("data-focus", "preview");
        yield* play.fire(pin("Atlanta"), "pointerleave", {
          pointerType: "mouse",
        });
        expect(play.root.get(schedule).attrs).not.toHaveProperty("data-focus");
        yield* play.click(pin("Atlanta"));
        expect(history.entries()).toEqual(["/home?team=nba-atl"]);
        yield* play
          .expect(pin("Atlanta"))
          .toHaveAttribute("aria-pressed", "true");
        yield* play.expect(schedule).toHaveAttribute("data-focus", "pin");
        yield* play
          .expect(Locator.and(row, focused))
          .toHaveText(/Atlanta.*Chicago/);
        yield* play.click(pin("Atlanta"));
        expect(history.entries()).toEqual(["/home"]);
        expect(play.root.get(schedule).attrs).not.toHaveProperty("data-focus");
        yield* play.click(pin("Boston"));
        yield* play.click(button("Edit"));
        expect(history.entries()).toEqual(["/home"]);
        yield* play.click(button("Cancel"));
        yield* play
          .expect(pin("Boston"))
          .toHaveAttribute("aria-pressed", "false");
        return undefined;
      }),
    { path: "/home?team=nba-den" },
  ));

it("dismisses the confirmation banner while preserving the pin", () =>
  run(
    ({ path, history }) =>
      Effect.gen(function* () {
        const play = yield* mount(path);
        yield* play
          .expect(Locator.className("confirmation-alert"))
          .toHaveText(/Your email is confirmed. You're on the roster./);
        yield* play.click(button("Dismiss confirmation"));
        yield* play
          .expect(Locator.className("confirmation-alert"))
          .toBeAbsent();
        expect(history.entries()).toEqual(["/home?team=nba-atl"]);
        return undefined;
      }),
    { path: "/home?confirmation=1&team=nba-atl" },
  ));

it("signs out and replaces /home with the landing route", () =>
  run(({ path, history, signOut }) =>
    Effect.gen(function* () {
      const play = yield* mount(path);
      yield* play.click(button("Sign out"));
      expect(signOut).toHaveBeenCalledOnce();
      expect(history.entries()).toEqual(["/"]);
      yield* play.expect(Locator.className("hero")).toExist();
      return undefined;
    }),
  ));

it("shows a sign-out error and keeps the dashboard open", () =>
  run(
    ({ path, history }) =>
      Effect.gen(function* () {
        const play = yield* mount(path);
        yield* play.click(button("Sign out"));
        yield* play
          .expect(toast)
          .toHaveText("We couldn't sign you out. Try again.");
        expect(history.entries()).toEqual(["/home"]);
        yield* play.expect(pin("Atlanta")).toExist();
        return undefined;
      }),
    { failSignOut: true },
  ));
