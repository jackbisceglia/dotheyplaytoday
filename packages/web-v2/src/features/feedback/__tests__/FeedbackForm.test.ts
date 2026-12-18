import { FeedbackRequestMaxLength } from "@dtpt/core/modules/feedback/schema";
import { ConfigProvider, Effect, Layer, type Scope } from "effect";
import {
  HttpClient,
  type HttpClientRequest,
  HttpClientResponse,
} from "effect/http";
import { HtmlLocator, HtmlPlay } from "effect/ui/html/testing";
import { Locator, TestHost } from "effect/ui/testing";
import { expect, it } from "vitest";

import { FeedbackForm, SubmitFeedback } from "../FeedbackForm.js";

const request = HtmlLocator.label("Request");
const type = HtmlLocator.label("Type");
const counter = Locator.className("feedback-count");
const requestError = Locator.attr("id", "feedback-request-error");
const formError = Locator.className("form-error-banner");
const submit = HtmlLocator.role("button", { name: "Send request" });

const commandWithResponse = (
  respond: (request: HttpClientRequest.HttpClientRequest) => Response,
) =>
  SubmitFeedback.layer.pipe(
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
  );

const run = <E>(
  test: Effect.Effect<
    unknown,
    E,
    TestHost.TestHost | SubmitFeedback | Scope.Scope
  >,
  command = SubmitFeedback.toLayer(() =>
    Effect.die(new Error("Unexpected feedback submit")),
  ),
) =>
  Effect.runPromise(
    test.pipe(
      Effect.asVoid,
      Effect.scoped,
      Effect.provide(
        Layer.mergeAll(
          command,
          TestHost.layer(),
          ConfigProvider.layer(
            ConfigProvider.fromUnknown({
              VITE_API_URL_BASE: "https://api.example.com",
            }),
          ),
        ),
      ),
    ),
  );

it.each(["", "   "])(
  "validates a blank or whitespace-only request (%j)",
  (value) =>
    run(
      Effect.gen(function* () {
        const play = yield* HtmlPlay.make(FeedbackForm, {});
        yield* play.type(request, value);
        yield* play.submit(request);

        yield* play
          .expect(requestError)
          .toHaveText("Tell us what you have in mind.");
        yield* play
          .expect(request)
          .toHaveAttributes({ "aria-invalid": "true" });
        yield* play.expect(request).toBeFocused();

        yield* play.type(request, "Add tennis");
        yield* play.expect(requestError).toHaveAttributes({ hidden: "" });
      }),
    ),
);

it("counts entered characters and updates the selected feedback type", () =>
  run(
    Effect.gen(function* () {
      const play = yield* HtmlPlay.make(FeedbackForm, {});
      yield* play
        .expect(counter)
        .toHaveText(`0 / ${String(FeedbackRequestMaxLength)}`);
      yield* play.expect(type).toHaveValue("new_subject");
      yield* play.change(type, "general");
      yield* play.type(request, "Hello");
      yield* play.expect(type).toHaveValue("general");
      yield* play
        .expect(counter)
        .toHaveText(`5 / ${String(FeedbackRequestMaxLength)}`);
      yield* play.expect(counter).toHaveAttributes({ "aria-live": "polite" });
    }),
  ));

it("submits the selected type and trimmed request, then resets the request on Send another", () =>
  run(
    Effect.gen(function* () {
      const play = yield* HtmlPlay.make(FeedbackForm, {});
      yield* play.change(type, "general");
      yield* play.type(request, "  Please add tennis  ");
      yield* play.click(submit);

      const heading = Locator.className("signup-success-title");
      yield* play.expect(heading).toHaveText("Request received");
      yield* play.expect(heading).toBeFocused();
      yield* play.expect(Locator.className("feedback-form")).toBeAbsent();

      yield* play.click(HtmlLocator.role("button", { name: "Send another" }));
      yield* play.expect(heading).toBeAbsent();
      yield* play.expect(request).toHaveValue("");
      yield* play.expect(request).toBeFocused();
      yield* play.expect(type).toHaveValue("general");
      yield* play.expect(requestError).toHaveAttributes({ hidden: "" });
      yield* play.expect(formError).toHaveAttributes({ hidden: "" });
    }),
    commandWithResponse((request) => {
      expect(request.method).toBe("POST");
      expect(request.url).toBe("https://api.example.com/api/feedback");
      if (request.body._tag !== "Uint8Array")
        throw new Error("Expected JSON feedback payload");
      expect(JSON.parse(new TextDecoder().decode(request.body.body))).toEqual({
        type: "general",
        request: "Please add tennis",
      });
      return new Response(null, { status: 204 });
    }),
  ));

it.each([
  [
    429,
    "FeedbackRateLimited",
    "Too many requests. Wait a minute and try again.",
  ],
  [
    500,
    "InternalServerError",
    "Something went wrong on our end. Your request is still here; try submitting again.",
  ],
])("preserves the request after HTTP %i", (status, tag, message) =>
  run(
    Effect.gen(function* () {
      const play = yield* HtmlPlay.make(FeedbackForm, {});
      const value = "  Please add tennis  ";
      yield* play.type(request, value);
      yield* play.click(submit);

      yield* play.expect(formError).toHaveText(message);
      yield* play.expect(request).toHaveValue(value);
      yield* play.expect(submit).toBeDisabled(false);
    }),
    commandWithResponse(() => Response.json({ _tag: tag }, { status })),
  ),
);
