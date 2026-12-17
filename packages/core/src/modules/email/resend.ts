import {
  Config,
  Effect,
  Layer,
  Match,
  Redacted,
  Schedule,
  Schema,
} from "effect";
import { Resend } from "resend";

import { exactOptional } from "../../lib/utils.js";
import { EmailConfig, type EmailOptions, ResendConfig } from "./config.js";
import {
  EmailRequestError,
  EmailResponseError,
  type EmailError,
} from "./errors.js";
import { inlineLoopbackImages } from "./local-images.js";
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

export class ResendRequestError extends Schema.TaggedError<ResendRequestError>()(
  "ResendRequestError",
  { cause: Schema.Defect() },
) {}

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

      const client = yield* Effect.try({
        try: () => new Resend(Redacted.value(config.apiKey)),
        catch: (cause) => new ResendInstantiationError({ cause }),
      });

      const from = `${options.from.name} <${options.from.email}>`;

      const use = <A>(f: (client: Resend) => PromiseLike<A>) =>
        Effect.tryPromise({
          try: () => f(client),
          catch: (cause) => new ResendRequestError({ cause }),
        });

      const send: Email["Service"]["send"] = Effect.fn("Email.resend.send")(
        function* (delivery, rendered) {
          const { html, attachments } = yield* inlineLoopbackImages(
            rendered.body.html,
          );

          const response = yield* use((client) =>
            client.emails.send(
              {
                from,
                to: delivery.recipient,
                subject: rendered.subject,
                text: rendered.body.text,
                html,
                ...exactOptional(attachments, (attachments) => ({
                  attachments,
                })),
                ...headers(rendered.metadata),
              },
              { idempotencyKey: delivery.idempotencyKey },
            ),
          );

          if (response.error) {
            return yield* new EmailResponseError({
              message: response.error.message,
              code: response.error.name,
              statusCode: response.error.statusCode,
            });
          }
        },
        Effect.catchTag("ResendRequestError", (error) =>
          Effect.fail(
            new EmailRequestError({
              message: "Failed to reach Resend API",
              cause: error.cause,
            }),
          ),
        ),
        Effect.retry({ schedule: retryPolicy, while: isRetriableError }),
      );

      return Email.of({ send });
    }),
  );

export const makeEmailLayerResendConfig = (
  options: Config.Wrap<EmailOptions>,
) =>
  Layer.unwrap(Config.unwrap(options).pipe(Effect.map(makeEmailLayerResend)));

export const EmailLayerResend = makeEmailLayerResendConfig(EmailConfig);
