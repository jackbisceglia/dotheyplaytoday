import { Subject } from "@dtpt/core/modules/subjects/schema";
import { ConfigProvider, Effect, Layer, Schema, type Scope } from "effect";
import {
  HttpClient,
  type HttpClientRequest,
  HttpClientResponse,
} from "effect/http";
import { TestClock } from "effect/testing";
import { Html } from "effect/ui/html";
import { HtmlLocator, HtmlPlay } from "effect/ui/html/testing";
import { Locator, TestHost } from "effect/ui/testing";
import { expect, it, vi } from "vitest";

import { Toast } from "../../../ui/Toast.js";
import { SignupForm, SubmitSignup } from "../SignupForm.js";

const subjects = ["Atlanta", "Boston", "Chicago", "Dallas", "Denver"].map(
  (display, index) =>
    Schema.decodeSync(Subject)({
      id: `20000000-0000-4000-8000-00000000000${String(index)}`,
      _tag: "sports_team",
      details: {
        _tag: "sports_team",
        league: { id: "nba", conferenceId: "east" },
        display,
        location: display,
        name: display,
        abbreviation: display.slice(0, 3).toUpperCase(),
      },
    }),
);

const SignupWithToast = Html.component({
  name: "SignupWithToast",
  model: Schema.Struct({}),
  message: Schema.Never,
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) => Toast(h, () => SignupForm(h, { props: { subjects } })),
});

const team = (name: string) =>
  Locator.and(
    Locator.className("team-card"),
    HtmlLocator.role("button", { name: new RegExp(name) }),
  );
const email = HtmlLocator.label("Email");
const sendTime = HtmlLocator.label("Send time");
const submit = HtmlLocator.role("button", { name: "Sign up" });
const selectionCount = Locator.className("selection-summary-count");
const formError = Locator.and(
  Locator.className("form-error-banner"),
  Locator.attr("role", "alert"),
);

const serviceFor = (
  reply: () => Response,
  checkRequest?: (request: HttpClientRequest.HttpClientRequest) => void,
) =>
  SubmitSignup.layer.pipe(
    Layer.provide(
      Layer.succeed(
        HttpClient.HttpClient,
        HttpClient.make((request) =>
          Effect.sync(() => {
            checkRequest?.(request);
            return HttpClientResponse.fromWeb(request, reply());
          }),
        ),
      ),
    ),
  );

const unexpectedSignup = SubmitSignup.toLayer(() =>
  Effect.die(new Error("Unexpected signup submit")),
);

const run = <E>(
  effect: Effect.Effect<
    void,
    E,
    TestHost.TestHost | SubmitSignup | Scope.Scope
  >,
  command = unexpectedSignup,
) =>
  Effect.runPromise(
    effect.pipe(
      Effect.scoped,
      Effect.provide(
        Layer.mergeAll(
          command,
          TestHost.layer(),
          TestClock.layer(),
          ConfigProvider.layer(
            ConfigProvider.fromUnknown({
              VITE_API_URL_BASE: "https://api.example.com",
            }),
          ),
        ),
      ),
    ),
  );

it("rejects a fifth pick, shakes the rejected button, and shows the capacity toast", () =>
  run(
    Effect.gen(function* () {
      const play = yield* HtmlPlay.make(SignupWithToast, {});
      for (const name of ["Atlanta", "Boston", "Chicago", "Dallas"]) {
        yield* play.click(team(name));
      }
      yield* play.click(team("Denver"));
      yield* play.expect(team("Denver")).toHaveAttributes({
        "aria-pressed": "false",
        "data-rejected": "true",
      });
      yield* play.expect(selectionCount).toHaveText("4/4");
      yield* play
        .expect(Locator.className("toast-description"))
        .toHaveText(
          "You can select up to 4 picks. Remove one before selecting another.",
        );

      yield* TestClock.adjust(280);
      expect(play.root.get(team("Denver")).attrs).not.toHaveProperty(
        "data-rejected",
      );
      yield* play.click(HtmlLocator.role("button", { name: "Remove Dallas" }));
      yield* play.click(team("Denver"));
      yield* play
        .expect(team("Denver"))
        .toHaveAttributes({ "aria-pressed": "true" });
      yield* play.expect(selectionCount).toHaveText("4/4");
    }),
  ));

it("validates picks, email, and send time in order and focuses the first invalid control", () =>
  run(
    Effect.gen(function* () {
      const play = yield* HtmlPlay.make(SignupWithToast, {});
      const focusPick = vi.fn();
      const querySelector = vi.fn(() => ({ focus: focusPick }));
      Object.assign(play.root.get(Locator.className("signup-root")), {
        querySelector,
      });

      yield* play.submit(email);
      yield* play
        .expect(Locator.attr("id", "pick-error"))
        .toHaveText("Make at least one pick.");
      yield* play
        .expect(Locator.attr("id", "signup-email-error"))
        .toHaveText("Enter a valid email address.");
      expect(querySelector).toHaveBeenCalledWith(".team-grids button");
      expect(focusPick).toHaveBeenCalledOnce();

      yield* play.click(team("Atlanta"));
      yield* play.type(email, "invalid");
      yield* play.change(sendTime, "");
      yield* play.submit(email);
      yield* play.expect(email).toBeFocused();
      yield* play.expect(email).toHaveAttributes({ "aria-invalid": "true" });
      yield* play
        .expect(Locator.attr("id", "signup-email-error"))
        .toHaveText("Enter a valid email address.");

      yield* play.type(email, "fan@example.com");
      yield* play.submit(email);
      yield* play.expect(sendTime).toBeFocused();
      yield* play
        .expect(Locator.attr("id", "signup-send-time-error"))
        .toHaveText("Choose a send time.");
    }),
  ));

it("posts the selected subject and schedule, reveals success, and focuses its heading", () =>
  run(
    Effect.gen(function* () {
      const play = yield* HtmlPlay.make(SignupWithToast, {});
      yield* play
        .expect(
          Locator.and(
            Locator.className("signup-success"),
            Locator.attr("hidden"),
          ),
        )
        .toHaveText(/Check your email to start your updates\./);
      yield* play.expect(sendTime).toHaveValue("32400");
      yield* play.click(team("Atlanta"));
      yield* play.type(email, "fan@example.com");
      yield* play.change(sendTime, "36000");
      yield* play.click(submit);
      const heading = Locator.className("signup-success-title");
      yield* play
        .expect(heading)
        .toHaveText("Check your email to start your updates.");
      yield* play.expect(heading).toBeFocused();
      yield* play
        .expect(Locator.className("signup-form"))
        .toHaveAttributes({ hidden: "" });
    }),
    serviceFor(
      () => Response.json({ ok: true }),
      (request) => {
        expect(request.method).toBe("POST");
        expect(request.url).toBe("https://api.example.com/api/user");
        expect(request.body._tag).toBe("Uint8Array");
        if (request.body._tag !== "Uint8Array")
          throw new Error("Expected JSON signup payload");
        expect(JSON.parse(new TextDecoder().decode(request.body.body))).toEqual(
          {
            email: "fan@example.com",
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
            schedule: { _tag: "fixed_local_time", sendAtSecondsLocal: 36000 },
            subjectIds: [subjects[0]?.id],
          },
        );
      },
    ),
  ));

it.each([
  [
    400,
    "BadRequest",
    "Check your email, timezone, send time, and picks, then try again.",
  ],
  [
    409,
    "DuplicateSignup",
    "You already have an account. We’ve emailed you a link to sign in. Your existing picks and schedule haven’t changed.",
  ],
  [
    429,
    "SignupRateLimited",
    "Too many signup attempts. Wait a minute and try again.",
  ],
  [
    500,
    undefined,
    "Something went wrong on our end. Your picks are still here; try submitting again.",
  ],
])(
  "retains picks and delivery fields after an HTTP %i response",
  (status, tag, message) =>
    run(
      Effect.gen(function* () {
        const play = yield* HtmlPlay.make(SignupWithToast, {});
        yield* play.click(team("Atlanta"));
        yield* play.type(email, "fan@example.com");
        yield* play.change(sendTime, "36000");
        yield* play.click(submit);

        yield* play.expect(formError).toHaveText(message);
        yield* play
          .expect(team("Atlanta"))
          .toHaveAttributes({ "aria-pressed": "true" });
        yield* play.expect(selectionCount).toHaveText("1/4");
        yield* play.expect(email).toHaveValue("fan@example.com");
        yield* play.expect(sendTime).toHaveValue("36000");
        yield* play.expect(submit).toBeDisabled(false);
      }),
      serviceFor(() =>
        tag === undefined
          ? new Response(null, { status })
          : Response.json({ _tag: tag }, { status }),
      ),
    ),
);
