import { EmailAddress } from "@dtpt/core/modules/users/schema";
import { ConfigProvider, Effect } from "effect";
import { describe, expect, it } from "vitest";

import {
  canFillDevSignInCode,
  DEV_SIGN_IN_OTP,
  makeDevSignInEmailConfig,
  resolveDevSignInEmail,
} from "../auth/dev.js";

const readWithEnv = (env: Record<string, string | undefined>) =>
  Effect.runSync(
    makeDevSignInEmailConfig().pipe(
      Effect.provide(ConfigProvider.layer(ConfigProvider.fromUnknown(env))),
    ),
  );

describe("web dev sign-in autofill config", () => {
  it("normalizes VITE_DEV_SIGN_IN_EMAIL and allows dev code autofill only for that user in dev mode", () => {
    const email = resolveDevSignInEmail(
      true,
      readWithEnv({ VITE_DEV_SIGN_IN_EMAIL: " Fan@Example.COM " }),
    );

    expect(email).toBe("fan@example.com");
    expect(DEV_SIGN_IN_OTP).toBe("123456");
    expect(
      canFillDevSignInCode(email, EmailAddress.make("fan@example.com")),
    ).toBe(true);
    expect(
      canFillDevSignInCode(email, EmailAddress.make("other@example.com")),
    ).toBe(false);
  });

  it("fails closed when not in dev mode even if VITE_DEV_SIGN_IN_EMAIL is present", () => {
    const email = resolveDevSignInEmail(
      false,
      readWithEnv({ VITE_DEV_SIGN_IN_EMAIL: "fan@example.com" }),
    );

    expect(email).toBeUndefined();
    expect(
      canFillDevSignInCode(email, EmailAddress.make("fan@example.com")),
    ).toBe(false);
  });

  it.each([undefined, "", "not-an-email"])(
    "returns undefined when VITE_DEV_SIGN_IN_EMAIL is missing or invalid (%s)",
    (value) => {
      const email = resolveDevSignInEmail(
        true,
        readWithEnv({ VITE_DEV_SIGN_IN_EMAIL: value }),
      );

      expect(email).toBeUndefined();
    },
  );
});
