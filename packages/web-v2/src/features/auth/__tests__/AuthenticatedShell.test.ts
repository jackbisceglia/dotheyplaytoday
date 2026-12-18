import { Effect, Layer, Schema, type Scope } from "effect";
import { TestClock } from "effect/testing";
import { Router } from "effect/ui";
import { Html } from "effect/ui/html";
import {
  HtmlLocator,
  HtmlPlay,
  TestGlobalEvents,
  TestMediaQueries,
} from "effect/ui/html/testing";
import { TestHost } from "effect/ui/testing";
import { expect, it, vi } from "vitest";

import {
  AuthClient,
  createWebAuthClient,
  type SessionStatus,
} from "../../../lib/auth/client.js";
import { RefetchSession, SessionProvider } from "../../../lib/auth/session.js";
import { AppRoute } from "../../../lib/routes.js";
import { AuthenticatedShell } from "../AuthenticatedShell.js";

const Harness = Html.component({
  name: "ShellHarness",
  model: Schema.Struct({}),
  message: Schema.Never,
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    SessionProvider(h, {
      view: () =>
        AuthenticatedShell(h, { slots: { children: h.main("Your schedule") } }),
    }),
});
const loading = HtmlLocator.role("status", { name: "Loading" });

const mount = Effect.gen(function* () {
  const play = yield* HtmlPlay.make(Harness, {});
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
  const session = Effect.fnUntraced(function* (status: SessionStatus) {
    yield* owner.dispatch({ _tag: "ChangedSession", session: { status } });
    yield* TestHost.settle;
  });
  return { play, session };
});

const run = <E>(
  test: Effect.Effect<
    void,
    E,
    | TestHost.TestHost
    | Scope.Scope
    | AuthClient
    | RefetchSession
    | Router.Replace
  >,
  history = Router.memoryHistory("/home"),
  refetch = () => undefined,
) => {
  const auth = createWebAuthClient("https://api.example.com");
  vi.spyOn(auth.useSession, "subscribe").mockImplementation(
    () => () => undefined,
  );
  return Effect.runPromise(
    test.pipe(
      Effect.scoped,
      Effect.provide(
        Layer.mergeAll(
          TestHost.layer(),
          TestClock.layer(),
          TestGlobalEvents.layer,
          TestMediaQueries.layer,
          Layer.succeed(AuthClient, auth),
          RefetchSession.toLayer(() => Effect.sync(refetch)),
          Router.memory({ routes: AppRoute, history }),
        ),
      ),
    ),
  );
};

it("stays blank through a fast session check", () =>
  run(
    Effect.gen(function* () {
      const { play, session } = yield* mount;
      yield* TestClock.adjust(199);
      expect(play.root.text()).toBe("");
      yield* play.expect(loading).toBeAbsent();
      yield* session("authenticated");
      expect(play.root.text()).toBe("Your schedule");
      yield* TestClock.adjust(401);
      yield* play.expect(loading).toBeAbsent();
    }),
  ));

it.each([false, true])(
  "holds a shown splash for 400ms (pending restarts: %s)",
  (restart) =>
    run(
      Effect.gen(function* () {
        const { play, session } = yield* mount;
        yield* TestClock.adjust(200);
        yield* play.expect(loading).toExist();
        yield* TestClock.adjust(50);
        yield* session("authenticated");
        yield* play.expect(loading).toExist();
        if (restart) yield* session("pending");
        yield* TestClock.adjust(349);
        yield* play.expect(loading).toExist();
        yield* TestClock.adjust(1);
        if (restart) {
          yield* play.expect(loading).toExist();
          yield* session("authenticated");
        }
        yield* play.expect(loading).toBeAbsent();
        expect(play.root.text()).toBe("Your schedule");
      }),
    ),
);

it("replaces the home history entry when signed out", () => {
  const history = Router.memoryHistory("/home");
  return run(
    Effect.gen(function* () {
      const { play, session } = yield* mount;
      yield* session("unauthenticated");
      expect(play.root.text()).toBe("");
      expect(history.entries()).toEqual(["/"]);
    }),
    history,
  );
});

it("lets the user retry an unavailable session", () => {
  const refetch = vi.fn(() => undefined);
  return run(
    Effect.gen(function* () {
      const { play, session } = yield* mount;
      yield* session("unavailable");
      yield* play
        .expect(HtmlLocator.role("alert"))
        .toHaveText("We couldn't check your session. Try again");
      yield* play.click(HtmlLocator.role("button", { name: "Try again" }));
      expect(refetch).toHaveBeenCalledOnce();
      yield* session("pending");
      expect(play.root.text()).toBe("");
    }),
    undefined,
    refetch,
  );
});
