import { describe, expect, it } from "@effect/vitest";
import {
  Cause,
  ConfigProvider,
  Effect,
  Formatter,
  Layer,
  Logger,
  Tracer,
} from "effect";
import { FetchHttpClient, HttpClient } from "effect/http";
import { beforeEach } from "vitest";

import { EmailAddress } from "../../users/schema.js";
import { EmailResponseError } from "../errors.js";
import type { EmailRendered } from "../render.js";
import {
  EmailLayerResend,
  makeEmailLayerResend,
  ResendInstantiationError,
} from "../resend.js";
import { Email } from "../service.js";
import {
  resendFetch,
  ResendFetchLayer,
  resetResendFetch,
  respondWith,
  sentEmails,
} from "./resend-fetch.js";
import {
  requestCases,
  responseCases,
  type StubResponse,
} from "./resend-sdk-cases.js";
import recording from "./resend-sdk-recording.json" with { type: "json" };
import { describeEmailError, startResendStub } from "./resend-stub.js";

const apiKey = "re_test_key";

const makeConfigLayer = (key: string) =>
  ConfigProvider.layer(
    ConfigProvider.fromEnv({
      env: { RESEND_API_KEY: key, EMAIL_FROM_ADDRESS: "sender@example.com" },
      preserveEmptyStrings: true,
    }),
  );

const EmailLayerTest = EmailLayerResend.pipe(
  Layer.provideMerge(makeConfigLayer(apiKey)),
);

const rendered: EmailRendered = {
  subject: "Boston Celtics play today",
  metadata: { unsubscribe: "https://example.com/unsubscribe/token" },
  body: {
    text: "New York Knicks at Boston Celtics, 4:00 PM EDT",
    html: "<p>New York Knicks at Boston Celtics, 4:00 PM EDT</p>",
  },
};

const send = Effect.fnUntraced(function* (
  idempotencyKey: string,
  content: EmailRendered,
) {
  const email = yield* Email;

  yield* email.send(
    { recipient: EmailAddress.make("user@example.com"), idempotencyKey },
    content,
  );
});

const makeStub = Effect.fnUntraced(function* (
  responses: readonly StubResponse[],
) {
  const stub = yield* Effect.acquireRelease(
    Effect.promise(() => startResendStub(responses)),
    ({ close }) => Effect.sync(close),
  );

  const fetchFromStub: typeof globalThis.fetch = (input, init) => {
    const url = new URL(input instanceof Request ? input.url : input);

    expect(url.origin).toBe("https://api.resend.com");
    return globalThis.fetch(`${stub.url}${url.pathname}${url.search}`, init);
  };

  return {
    requests: stub.requests,
    FetchLayer: Layer.succeed(FetchHttpClient.Fetch, fetchFromStub),
  };
});

// resend-sdk-recording.json holds what the previous layer, built on resend@6.9.1,
// sent and returned for these cases against the same stub.
describe.concurrent("parity with the recorded Resend SDK", () => {
  it("covers every recorded case", () => {
    expect([...requestCases.keys()]).toEqual(Object.keys(recording.requests));
    expect([...responseCases.keys()]).toEqual(Object.keys(recording.responses));
  });

  it.live.each(Object.entries(recording.requests))(
    "sends the same request: %s",
    ([name, recorded]) =>
      Effect.gen(function* () {
        const input = requestCases.get(name);

        if (!input) throw new Error(`Missing request case ${name}`);

        const stub = yield* makeStub([{ status: 200, body: "{}" }]);

        yield* send(input.idempotencyKey, input.rendered).pipe(
          Effect.provide([EmailLayerTest, stub.FetchLayer]),
        );

        expect(stub.requests).toEqual([
          {
            ...recorded,
            headers: {
              ...recorded.headers,
              "user-agent": "dotheyplaytoday/1.0",
            },
          },
        ]);
      }).pipe(Effect.scoped),
  );

  it.live.each(Object.entries(recording.responses))(
    "handles the same response: %s",
    ([name, recorded]) =>
      Effect.gen(function* () {
        const responses = responseCases.get(name);

        if (!responses) throw new Error(`Missing response case ${name}`);

        const stub = yield* makeStub(responses);

        const outcome = yield* send("delivery-id", rendered).pipe(
          Effect.as({ tag: "delivered" }),
          Effect.catch((error) => Effect.succeed(describeEmailError(error))),
          Effect.provide([EmailLayerTest, stub.FetchLayer]),
        );

        expect(outcome).toEqual(recorded.outcome);
        expect(stub.requests).toHaveLength(recorded.attempts);
        for (const request of stub.requests) {
          expect(request).toEqual(stub.requests[0]);
        }
      }).pipe(Effect.scoped),
  );
});

describe("EmailLayerResend", () => {
  beforeEach(resetResendFetch);

  it.effect("supports a statically configured sender", () =>
    Effect.gen(function* () {
      yield* send("ops-delivery-id", rendered);

      const [email] = yield* Effect.promise(sentEmails);
      expect(email?.payload.from).toBe(
        "dotheyplaytoday ops <ops@dotheyplay.today>",
      );
    }).pipe(
      Effect.provide([
        makeEmailLayerResend({
          from: {
            name: "dotheyplaytoday ops",
            email: EmailAddress.make("ops@dotheyplay.today"),
          },
        }).pipe(Layer.provide(makeConfigLayer(apiKey))),
        ResendFetchLayer,
      ]),
    ),
  );

  it.effect("rejects a missing API key before sending", () =>
    Effect.gen(function* () {
      const error = yield* send("delivery-id", rendered).pipe(
        Effect.provide([
          EmailLayerResend.pipe(Layer.provide(makeConfigLayer(""))),
          ResendFetchLayer,
        ]),
        Effect.flip,
      );

      expect(error).toBeInstanceOf(ResendInstantiationError);
      expect(resendFetch).not.toHaveBeenCalled();
    }),
  );

  it.live("reports an error response without the documented fields", () =>
    Effect.gen(function* () {
      respondWith(422, null);

      const error = yield* send("delivery-id", rendered).pipe(Effect.flip);

      expect(error).toBeInstanceOf(EmailResponseError);
      expect(error).toMatchObject({
        code: "application_error",
        statusCode: 422,
      });
    }).pipe(Effect.provide([EmailLayerTest, ResendFetchLayer])),
  );

  it.live(
    "keeps the API key and trace context out of telemetry and Resend",
    () =>
      Effect.gen(function* () {
        resendFetch.mockRejectedValue(new Error("connection reset"));

        const spans: Tracer.Span[] = [];
        const logs: string[] = [];
        const tracer = Tracer.make({
          span: (options) => {
            const span = new Tracer.NativeSpan(options);
            spans.push(span);
            return span;
          },
        });

        const cause = yield* send("delivery-id", rendered).pipe(
          Effect.tapCause((cause) => Effect.logError("delivery failed", cause)),
          Effect.sandbox,
          Effect.flip,
          Effect.provide([EmailLayerTest, ResendFetchLayer]),
          Effect.provideService(HttpClient.TracerHeaderFilter, () => true),
          Effect.withTracer(tracer),
          Effect.provide(
            Logger.layer([
              Logger.map(Logger.formatJson, (line) => {
                logs.push(line);
              }),
            ]),
          ),
        );

        const spanText = spans
          .map((span) =>
            Formatter.format([span.name, ...span.attributes, span.status]),
          )
          .join("\n");

        expect(spans.length).toBeGreaterThan(0);
        expect(spanText).toContain("authorization");
        expect(logs).toHaveLength(1);
        for (const text of [
          spanText,
          ...logs,
          Cause.pretty(cause),
          Formatter.format(cause),
        ]) {
          expect(text).not.toContain(apiKey);
        }

        expect(resendFetch).toHaveBeenCalledTimes(3);
        for (const [url, init] of resendFetch.mock.calls) {
          const names = [...new Request(url, init).headers.keys()];
          expect(names).toEqual([
            "authorization",
            "content-type",
            "idempotency-key",
            "user-agent",
          ]);
        }
      }),
  );
});
