import { EmailAddressFromString } from "@dtpt/core/modules/users/schema";
import { Deferred, Effect, Layer, Option, Schema, type Scope } from "effect";
import type { Component } from "effect/ui";
import {
  HtmlLocator,
  HtmlPlay,
  HtmlScene,
  TestMediaQueries,
} from "effect/ui/html/testing";
import { Locator, TestHost } from "effect/ui/testing";
import { expect, it } from "vitest";

import { MOBILE_MODAL_QUERY } from "../../../ui/ResponsiveModal.js";
import {
  Login,
  LoginEvents,
  type LoginProps,
  makeLoginCommandLayers,
  SendOtpCode,
  VerifyOtpCode,
} from "../Login.js";

const Message = SendOtpCode.success;
const emailAddress = "fan@example.com";
const decodedEmail = Schema.decodeUnknownSync(EmailAddressFromString)(
  emailAddress,
);
const emailInput = HtmlLocator.label("Email");
const codeInput = HtmlLocator.label("Sign-in code");
const alert = HtmlLocator.role("alert");
const status = HtmlLocator.role("status");
const desktop = Locator.and(
  Locator.tag("section"),
  Locator.className("login-modal"),
);
const mobile = Locator.and(
  Locator.tag("section"),
  Locator.className("login-drawer"),
);
const handle = Locator.className("login-drawer-handle");

type Play = HtmlPlay.HtmlPlay<
  Component.Model<typeof Login>,
  Component.Message<typeof Login>,
  LoginEvents,
  LoginProps
>;

const sendCode = SendOtpCode.toLayer(({ seq, email }) =>
  Effect.succeed(Message.SentCodeSucceeded({ seq, sentTo: email })),
);
const unexpectedVerify = VerifyOtpCode.toLayer(() =>
  Effect.die(new Error("Unexpected OTP verification")),
);
const defaultCommands = Layer.merge(sendCode, unexpectedVerify);

const run = (
  test: Effect.Effect<
    void,
    unknown,
    | SendOtpCode
    | VerifyOtpCode
    | TestHost.TestHost
    | TestMediaQueries.TestMediaQueries
    | Scope.Scope
  >,
  commands = defaultCommands,
) =>
  Effect.runPromise(
    test.pipe(
      Effect.scoped,
      Effect.provide(
        Layer.mergeAll(commands, TestHost.layer(), TestMediaQueries.layer),
      ),
    ),
  );

const submitEmail = Effect.fnUntraced(function* (play: Play) {
  yield* play.type(emailInput, emailAddress);
  yield* play.submit(emailInput);
});

const submitCode = Effect.fnUntraced(function* (play: Play, code: string) {
  yield* play.type(codeInput, code);
  yield* play.submit(codeInput);
});

it("shows an accessible error for an invalid email", () => {
  HtmlScene.start(Login, { open: true })
    .type(emailInput, "invalid")
    .submit(emailInput)
    .expectDefaultPrevented()
    .expect(alert)
    .toHaveText("Enter a valid email address.");
});

it("sends a code, focuses the single numeric input and announces resend", () =>
  run(
    Effect.gen(function* () {
      const play = yield* HtmlPlay.make(Login, { open: true });
      yield* submitEmail(play);

      yield* play
        .expect(Locator.className("login-title"))
        .toHaveText("Check your inbox.");
      yield* play
        .expect(Locator.className("login-copy"))
        .toHaveText(`Enter the code we sent to ${emailAddress}.`);
      yield* play.expect(codeInput).toBeFocused();
      yield* play.expect(codeInput).toHaveAttributes({
        type: "text",
        inputmode: "numeric",
        autocomplete: "one-time-code",
        maxlength: "6",
        placeholder: "000000",
      });

      yield* play.type(codeInput, "123");
      yield* play.click(
        HtmlLocator.role("button", { name: "Send a new code" }),
      );
      yield* play.expect(status).toHaveText("We sent a new code.");
      yield* play.expect(codeInput).toHaveValue("");
    }),
  ));

it("validates six digits before calling verification", () =>
  run(
    Effect.gen(function* () {
      const play = yield* HtmlPlay.make(Login, { open: true });
      yield* submitEmail(play);
      yield* submitCode(play, "12a4");

      yield* play
        .expect(alert)
        .toHaveText("Enter the 6-digit code from your email.");
      expect(play.root.emitted).toEqual([]);
    }),
  ));

it.each([
  ["INVALID_OTP", "That code isn't right. Check it and try again."],
  ["OTP_EXPIRED", "That code has expired. Send a new one."],
  ["TOO_MANY_ATTEMPTS", "That code has expired. Send a new one."],
  ["OTHER", "We couldn't sign you in. Try again."],
])("shows the error copy for %s", (reason, copy) =>
  run(
    Effect.gen(function* () {
      const play = yield* HtmlPlay.make(Login, { open: true });
      yield* submitEmail(play);
      yield* submitCode(play, "123456");
      yield* play.expect(alert).toHaveText(copy);
      yield* play
        .expect(HtmlLocator.role("button", { name: "Sign in" }))
        .toBeDisabled(false);
      expect(play.root.emitted).toEqual([]);
    }),
    Layer.merge(
      sendCode,
      VerifyOtpCode.toLayer(({ seq }) =>
        Effect.succeed(Message.VerifiedCodeFailed({ seq, reason })),
      ),
    ),
  ),
);

it.each([false, true])("emits SignedIn with confirmation %s", (confirmation) =>
  run(
    Effect.gen(function* () {
      const play = yield* HtmlPlay.make(Login, { open: true });
      yield* submitEmail(play);
      yield* submitCode(play, "123456");
      expect(play.root.emitted).toEqual([
        LoginEvents.SignedIn({ confirmation }),
      ]);
    }),
    makeLoginCommandLayers({
      emailOtp: {
        sendVerificationOtp: ({ email, type, fetchOptions }) => {
          expect(email).toBe(emailAddress);
          expect(type).toBe("sign-in");
          expect(fetchOptions.signal).toBeInstanceOf(AbortSignal);
          return Promise.resolve({ error: null });
        },
      },
      signIn: {
        emailOtp: ({ email, otp, fetchOptions }) => {
          expect(email).toBe(emailAddress);
          expect(otp).toBe("123456");
          expect(fetchOptions.signal).toBeInstanceOf(AbortSignal);
          return Promise.resolve({ error: null, data: { confirmation } });
        },
      },
    }),
  ),
);

const interruptedRequest = Effect.fnUntraced(function* () {
  const reply = yield* Deferred.make<undefined>();
  const stopped = yield* Deferred.make<undefined>();
  return {
    reply,
    stopped,
    wait: Deferred.await(reply).pipe(
      Effect.onInterrupt(() =>
        Effect.asVoid(Deferred.succeed(stopped, undefined)),
      ),
    ),
  };
});

it("interrupts a resend and ignores stale send messages after resetting", () => {
  const request = Effect.runSync(interruptedRequest());
  let sent = false;
  return run(
    Effect.gen(function* () {
      const play = yield* HtmlPlay.make(Login, { open: true });
      yield* submitEmail(play);
      yield* play.click(
        HtmlLocator.role("button", { name: "Send a new code" }),
      );
      const seq = play.root.model()?.requestSeq;
      if (seq === undefined) throw new Error("Expected a pending resend");

      yield* play.click(
        HtmlLocator.role("button", { name: "Use a different email" }),
      );
      expect(yield* Deferred.isDone(request.stopped)).toBe(true);
      yield* Deferred.succeed(request.reply, undefined);

      play.root.send(Message.SentCodeSucceeded({ seq, sentTo: decodedEmail }));
      play.root.send(Message.SentCodeFailed({ seq }));
      yield* TestHost.settle;
      yield* play.expect(emailInput).toBeFocused();
      yield* play.expect(emailInput).toHaveValue(emailAddress);
      yield* play.expect(codeInput).toBeAbsent();
      yield* play.expect(alert).toBeAbsent();
      yield* play.expect(status).toBeAbsent();
    }),
    Layer.merge(
      SendOtpCode.toLayer(({ seq, email }) => {
        const result = Message.SentCodeSucceeded({ seq, sentTo: email });
        if (sent) return Effect.as(request.wait, result);
        sent = true;
        return Effect.succeed(result);
      }),
      unexpectedVerify,
    ),
  );
});

it.each(["send", "verify"])(
  "interrupts %s on close and starts with a clean form when reopened",
  (operation) => {
    const request = Effect.runSync(interruptedRequest());
    return run(
      Effect.gen(function* () {
        const play = yield* HtmlPlay.make(Login, { open: true });
        yield* submitEmail(play);
        if (operation === "verify") yield* submitCode(play, "123456");
        const seq = play.root.model()?.requestSeq;
        if (seq === undefined) throw new Error("Expected a pending request");

        yield* play.click(HtmlLocator.role("button", { name: "Close" }));
        expect(play.root.emitted).toEqual([LoginEvents.Closed()]);
        expect(yield* Deferred.isDone(request.stopped)).toBe(true);
        play.root.setProps({ open: false });
        yield* Deferred.succeed(request.reply, undefined);
        play.root.send(
          Message.SentCodeSucceeded({ seq, sentTo: decodedEmail }),
        );
        play.root.send(
          Message.VerifiedCodeSucceeded({ seq, confirmation: true }),
        );
        play.root.send(
          Message.VerifiedCodeFailed({ seq, reason: "INVALID_OTP" }),
        );
        play.root.send(Message.Settled({ open: false }));
        yield* TestHost.settle;
        expect(play.root.model()).toMatchObject({
          step: { _tag: "Email" },
          code: "",
          pending: "none",
          error: Option.none(),
          status: Option.none(),
        });

        play.root.setProps({ open: true });
        yield* play.expect(emailInput).toHaveValue("");
        yield* play.expect(codeInput).toBeAbsent();
        yield* play.expect(alert).toBeAbsent();
        expect(play.root.emitted).toEqual([LoginEvents.Closed()]);
      }),
      Layer.merge(
        operation === "send"
          ? SendOtpCode.toLayer(({ seq, email }) =>
              Effect.as(
                request.wait,
                Message.SentCodeSucceeded({ seq, sentTo: email }),
              ),
            )
          : sendCode,
        VerifyOtpCode.toLayer(({ seq }) =>
          Effect.as(
            request.wait,
            Message.VerifiedCodeSucceeded({ seq, confirmation: true }),
          ),
        ),
      ),
    );
  },
);

it("opens as a desktop dialog and keeps its code draft through a resize", () =>
  run(
    Effect.gen(function* () {
      const play = yield* HtmlPlay.make(Login, { open: true });
      yield* play.expect(desktop).toHaveAttribute("aria-modal", "true");
      yield* play.expect(mobile).toBeAbsent();
      yield* submitEmail(play);
      yield* play.type(codeInput, "123");

      yield* TestMediaQueries.set(MOBILE_MODAL_QUERY, true);
      yield* play.expect(desktop).toExist();
      yield* play.expect(mobile).toBeAbsent();
      yield* play.expect(codeInput).toHaveValue("123");

      play.root.setProps({ open: false });
      yield* TestHost.settle;
      play.root.setProps({ open: true });
      yield* play.expect(mobile).toExist();
      yield* play.expect(handle).toHaveAttribute("aria-hidden", "true");
    }),
  ));

it("opens as a drawer at the mobile breakpoint", () =>
  run(
    Effect.gen(function* () {
      yield* TestMediaQueries.set(MOBILE_MODAL_QUERY, true);
      const play = yield* HtmlPlay.make(Login, { open: true });
      yield* play.expect(desktop).toBeAbsent();
      yield* play
        .expect(mobile)
        .toHaveAttribute("data-swipe-direction", "down");
      yield* play.expect(handle).toHaveAttribute("aria-hidden", "true");
    }),
  ));
