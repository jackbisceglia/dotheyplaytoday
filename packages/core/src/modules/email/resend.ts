import {
  Config,
  Effect,
  Layer,
  Match,
  Redacted,
  Schedule,
  Schema,
} from "effect";
import { FetchHttpClient, HttpClient, HttpClientRequest } from "effect/http";

import { EmailConfig, type EmailOptions, ResendConfig } from "./config.js";
import {
  EmailRequestError,
  EmailResponseError,
  type EmailError,
} from "./errors.js";
import type { EmailMetadata } from "./render.js";
import { Email } from "./service.js";

const constraints = { retry: { max: 2 } };

const retryPolicy = Schedule.exponential("250 millis").pipe(
  Schedule.upTo({ times: constraints.retry.max }),
);

const isRetriableError = (error: EmailError) =>
  Match.value(error).pipe(
    Match.tag("EmailRequestError", () => true),
    Match.tag("EmailResponseError", (responseError) =>
      Match.value(responseError).pipe(
        Match.whenOr(
          { statusCode: 429 },
          ({ statusCode }) => (statusCode ?? -1) >= 500,
          () => true,
        ),
        Match.whenOr(
          { code: "application_error" },
          { code: "internal_server_error" },
          { code: "rate_limit_exceeded" },
          () => true,
        ),
        Match.orElse(() => false),
      ),
    ),
    Match.exhaustive,
  );

export class ResendInstantiationError extends Schema.TaggedError<ResendInstantiationError>()(
  "ResendInstantiationError",
  { cause: Schema.Defect() },
) {}

const ResendErrorBody = Schema.fromJsonString(
  Schema.Struct({
    name: Schema.String,
    message: Schema.String,
    statusCode: Schema.NullOr(Schema.Finite),
  }),
);

const headers = (metadata: EmailMetadata | undefined) => {
  if (!metadata) return {};

  return {
    headers: {
      "List-Unsubscribe": `<${metadata.unsubscribe}>`,
    },
  };
};

export const makeEmailLayerResend = (options: EmailOptions) =>
  Layer.effect(
    Email,
    Effect.gen(function* () {
      const config = yield* ResendConfig;

      if (Redacted.value(config.apiKey) === "") {
        return yield* new ResendInstantiationError({
          cause: new Error("Missing Resend API key"),
        });
      }

      const client = yield* HttpClient.HttpClient;
      const from = `${options.from.name} <${options.from.email}>`;

      const send: Email["Service"]["send"] = Effect.fn("Email.resend.send")(
        function* (delivery, rendered) {
          const request = yield* HttpClientRequest.post(
            "https://api.resend.com/emails",
          ).pipe(
            HttpClientRequest.bearerToken(config.apiKey),
            HttpClientRequest.setHeaders({
              "User-Agent": "dotheyplaytoday/1.0",
              "Idempotency-Key": delivery.idempotencyKey,
            }),
            HttpClientRequest.bodyJson({
              from,
              ...headers(rendered.metadata),
              html: rendered.body.html,
              subject: rendered.subject,
              text: rendered.body.text,
              to: delivery.recipient,
            }),
          );
          const response = yield* client.execute(request);

          if (response.status >= 200 && response.status < 300) {
            yield* response.text.pipe(
              Effect.flatMap(
                Schema.decodeUnknownEffect(
                  Schema.fromJsonString(Schema.Unknown),
                ),
              ),
            );
            return;
          }

          const error = yield* response.text.pipe(
            Effect.flatMap(Schema.decodeUnknownEffect(ResendErrorBody)),
            Effect.orElseSucceed(() => ({
              name: "application_error",
              message:
                "Internal server error. We are unable to process your request right now, please try again later.",
              statusCode: response.status,
            })),
          );

          return yield* new EmailResponseError({
            message: error.message,
            code: error.name,
            statusCode: error.statusCode,
          });
        },
        Effect.catchTag("HttpBodyError", (cause) =>
          Effect.fail(
            new EmailRequestError({
              message: "Failed to reach Resend API",
              cause,
            }),
          ),
        ),
        Effect.catchTag(["HttpClientError", "SchemaError"], () =>
          Effect.fail(
            new EmailResponseError({
              message:
                "Unable to fetch data. The request could not be resolved.",
              code: "application_error",
              statusCode: null,
            }),
          ),
        ),
        Effect.provideService(HttpClient.TracerPropagationEnabled, false),
        Effect.retry({ schedule: retryPolicy, while: isRetriableError }),
      );

      return Email.of({ send });
    }),
  ).pipe(Layer.provide(FetchHttpClient.layer));

export const makeEmailLayerResendConfig = (
  options: Config.Wrap<EmailOptions>,
) =>
  Layer.unwrap(Config.unwrap(options).pipe(Effect.map(makeEmailLayerResend)));

export const EmailLayerResend = makeEmailLayerResendConfig(EmailConfig);
