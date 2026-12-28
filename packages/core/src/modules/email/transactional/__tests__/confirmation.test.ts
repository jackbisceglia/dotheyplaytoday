import { EmailTestLayer, recipient, url, code } from "./fixtures.js";
import { describe, expect, it } from "@effect/vitest";
import { Effect } from "effect";
import { beforeEach } from "vitest";

import {
  resendFetch,
  resetResendFetch,
  respondWith,
  sentEmails,
} from "../../__tests__/resend-fetch.js";
import { EmailResponseError } from "../../errors.js";
import {
  renderConfirmationCode,
  renderConfirmationLink,
  sendConfirmationCode,
  sendConfirmationLink,
} from "../confirmation.js";

describe("confirmation email", () => {
  beforeEach(resetResendFetch);

  it.effect(
    "renders the action and unchanged URL in text and escaped HTML",
    () =>
      Effect.gen(function* () {
        const rendered = yield* renderConfirmationLink(url);
        expect(rendered.subject).toBe("Confirm your updates");
        expect(rendered.body.text).toContain("Confirm your updates:");
        expect(rendered.body.text).toContain(url);
        expect(rendered.body.text).toContain("15 minutes");
        expect(rendered.body.text).toContain("only be used once");
        expect(rendered.body.html).toContain(url.replaceAll("&", "&amp;"));
        expect(rendered.body.html).toContain(
          "/email/headlines/confirm-your-updates.png",
        );
        expect(rendered.body.html).toContain('alt="Confirm your updates."');
        expect(rendered.metadata).toBeUndefined();
      }).pipe(Effect.provide(EmailTestLayer)),
  );

  it.effect(
    "sends one email with the correct recipient, content, and idempotency key",
    () =>
      Effect.gen(function* () {
        yield* sendConfirmationLink(recipient, url);
        const emails = yield* Effect.promise(sentEmails);
        expect(emails).toHaveLength(1);
        expect(emails[0]?.payload).toMatchObject({
          from: "dotheyplaytoday <sender@example.com>",
          to: recipient,
          subject: "Confirm your updates",
        });
        expect(emails[0]?.payload.text).toContain(url);
        expect(emails[0]?.idempotencyKey).toBe("delivery-id");
      }).pipe(Effect.provide(EmailTestLayer)),
  );

  it.effect("preserves typed delivery failure", () => {
    respondWith(422, {
      name: "validation_error",
      message: "Rejected",
      statusCode: 422,
    });
    return Effect.gen(function* () {
      const error = yield* sendConfirmationLink(recipient, url).pipe(
        Effect.flip,
      );
      expect(error).toEqual(
        new EmailResponseError({
          code: "validation_error",
          message: "Rejected",
          statusCode: 422,
        }),
      );
      expect(resendFetch).toHaveBeenCalledOnce();
    }).pipe(Effect.provide(EmailTestLayer));
  });
});

describe("confirmation code email", () => {
  beforeEach(resetResendFetch);

  it.effect("renders the code in text and HTML without a link", () =>
    Effect.gen(function* () {
      const rendered = yield* renderConfirmationCode(code);
      expect(rendered.subject).toBe("Confirm your updates");
      expect(rendered.body.text).toContain(
        `Your teams and schedule are saved. Enter this code to confirm your email and start your updates:\n\n${code}`,
      );
      expect(rendered.body.text).toContain("10 minutes");
      expect(rendered.body.text).toContain("only be used once");
      expect(rendered.body.html).toContain(`>${code}</p>`);
      expect(rendered.body.html).toContain(
        "/email/headlines/confirm-your-updates.png",
      );
      expect(rendered.body.html).not.toContain('href="https://api');
      expect(rendered.body.html).not.toMatch(
        new RegExp(`display: none[^>]*>[^<]*${code}`),
      );
      expect(rendered.metadata).toBeUndefined();
    }).pipe(Effect.provide(EmailTestLayer)),
  );

  it.effect(
    "sends one email with the recipient, code, and idempotency key",
    () =>
      Effect.gen(function* () {
        yield* sendConfirmationCode(recipient, code);
        const emails = yield* Effect.promise(sentEmails);
        expect(emails).toHaveLength(1);
        expect(emails[0]?.payload).toMatchObject({
          from: "dotheyplaytoday <sender@example.com>",
          to: recipient,
          subject: "Confirm your updates",
        });
        expect(emails[0]?.payload.text).toContain(code);
        expect(emails[0]?.idempotencyKey).toBe("delivery-id");
      }).pipe(Effect.provide(EmailTestLayer)),
  );
});
