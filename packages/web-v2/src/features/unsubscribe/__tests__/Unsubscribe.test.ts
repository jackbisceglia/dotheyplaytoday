import { createAuthClient } from "better-auth/client";
import { emailOTPClient } from "better-auth/client/plugins";
import { ConfigProvider, Effect, Layer, Schema, type Scope } from "effect";
import {
  HttpClient,
  type HttpClientRequest,
  HttpClientResponse,
} from "effect/http";
import type { Component } from "effect/ui";
import { Html } from "effect/ui/html";
import { HtmlLocator, HtmlPlay } from "effect/ui/html/testing";
import { Locator, TestHost } from "effect/ui/testing";
import { expect, it, vi } from "vitest";

import { AuthClient } from "../../../lib/auth/client.js";
import { RefetchSession, SessionProvider } from "../../../lib/auth/session.js";
import { Unsubscribe } from "../../../pages/Unsubscribe.js";
import { SubmitUnsubscribe } from "../Confirmation.js";

const UnsubscribeWithSession = Html.component({
  name: "UnsubscribeWithSession",
  props: Schema.Struct({ token: Schema.optional(Schema.String) }),
  model: Schema.Struct({}),
  message: Schema.Never,
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    SessionProvider(h, {
      view: () => Unsubscribe(h, { props: h.props }),
    }),
});

const submit = HtmlLocator.role("button", { name: "Stop receiving emails" });
const form = Locator.className("unsubscribe-actions");
const success = Locator.className("unsubscribe-success");
const successTitle = Locator.tag("h2");
const formError = Locator.className("unsubscribe-error");
const wordmark = Locator.className("wordmark");
const validToken = "10000000-0000-4000-8000-000000000001";

function run<E>(
  test: (
    signOut: () => Promise<never>,
  ) => Effect.Effect<
    unknown,
    E,
    | TestHost.TestHost
    | Scope.Scope
    | Component.Requirements<typeof UnsubscribeWithSession>
  >,
  respond: (request: HttpClientRequest.HttpClientRequest) => Response,
) {
  const signOut = vi.fn(() => Promise.reject(new Error("Sign-out failed")));
  const auth = createAuthClient({
    baseURL: "https://api.example.com",
    plugins: [emailOTPClient()],
    fetchOptions: { customFetchImpl: signOut },
  });
  vi.spyOn(auth.useSession, "subscribe").mockImplementation(
    () => () => undefined,
  );

  const services = Layer.mergeAll(
    TestHost.layer(),
    RefetchSession.toLayer(() => Effect.void),
    SubmitUnsubscribe.layer.pipe(
      Layer.provide(
        Layer.succeed(
          HttpClient.HttpClient,
          HttpClient.make((request) =>
            Effect.sync(() =>
              HttpClientResponse.fromWeb(request, respond(request)),
            ),
          ),
        ),
      ),
    ),
  ).pipe(
    Layer.provideMerge(Layer.succeed(AuthClient, auth)),
    Layer.provideMerge(
      ConfigProvider.layer(
        ConfigProvider.fromUnknown({
          VITE_API_URL_BASE: "https://api.example.com",
        }),
      ),
    ),
  );

  return Effect.runPromise(
    test(signOut).pipe(Effect.asVoid, Effect.scoped, Effect.provide(services)),
  );
}

it.each([
  { path: "/unsubscribe", props: {}, payload: {} },
  {
    path: `/unsubscribe/${validToken}`,
    props: { token: validToken },
    payload: { token: validToken },
  },
])(
  "submits and clears the session for $path even when sign-out fails",
  ({ props, payload }) =>
    run(
      (signOut) =>
        Effect.gen(function* () {
          const play = yield* HtmlPlay.make(UnsubscribeWithSession, props);
          const mounted = play.root
            .log()
            .find(
              (entry) =>
                entry._tag === "Mounted" &&
                entry.component.definition.name === "SessionProvider",
            );
        const session =
          mounted?._tag === "Mounted"
            ? play.root.instance(mounted.instance)
            : undefined;
        if (!session) throw new Error("Expected a mounted SessionProvider");
        yield* session.dispatch({
            _tag: "ChangedSession",
            session: { status: "authenticated" },
          });
          yield* play.expect(wordmark).toHaveAttributes({ href: "/home" });

          yield* play.click(submit);

          yield* play.expect(success).toHaveText(/You're off\s*the roster\./);
          yield* play.expect(successTitle).toBeFocused();
          yield* play.expect(submit).toBeAbsent();
          yield* play.expect(wordmark).toHaveAttributes({ href: "/" });
          expect(signOut).toHaveBeenCalledOnce();
        }),
      (request) => {
        expect(request.method).toBe("POST");
        expect(request.url).toBe(
          "https://api.example.com/api/user/unsubscribe",
        );
        if (request.body._tag !== "Uint8Array")
          throw new Error("Expected JSON unsubscribe payload");
        expect(JSON.parse(new TextDecoder().decode(request.body.body))).toEqual(
          payload,
        );
        return Response.json({ ok: true });
      },
    ),
);

it("shows the invalid link view without a form for a malformed token", () =>
  run(
    (signOut) =>
      Effect.gen(function* () {
        const play = yield* HtmlPlay.make(UnsubscribeWithSession, {
          token: "not-a-uuid",
        });
        yield* play
          .expect(HtmlLocator.role("heading", { level: 1 }))
          .toHaveText(/This link\s*can't be used\./);
        yield* play.expect(form).toBeAbsent();
        expect(signOut).not.toHaveBeenCalled();
      }),
    () => {
      throw new Error("Unexpected unsubscribe request");
    },
  ));

it.each([
  [
    429,
    "UnsubscribeRateLimited",
    "Too many unsubscribe attempts. Wait a minute and try again.",
  ],
  [
    500,
    "InternalServerError",
    "We couldn't finish that request. Wait a moment and try again.",
  ],
])(
  "shows the error after HTTP %i and keeps confirmation available",
  (status, tag, message) =>
    run(
      (signOut) =>
        Effect.gen(function* () {
          const play = yield* HtmlPlay.make(UnsubscribeWithSession, {});
          yield* play.click(submit);

          yield* play.expect(formError).toHaveText(message);
          yield* play.expect(submit).toBeDisabled(false);
          yield* play.expect(success).toHaveAttributes({ hidden: "" });
          expect(signOut).not.toHaveBeenCalled();
        }),
      () => Response.json({ _tag: tag }, { status }),
    ),
);
