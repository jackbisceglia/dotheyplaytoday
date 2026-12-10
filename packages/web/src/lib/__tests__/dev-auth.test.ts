import { EmailAddress } from "@dtpt/core/modules/users/schema";
import { ConfigProvider, Effect } from "effect";
import { describe, expect, it } from "vitest";

import {
  canFillDevSignInCode,
  DevSignIn,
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
  it("normalizes VITE_SEED_EMAIL and allows dev code autofill only for that user in dev mode", () => {
    const email = resolveDevSignInEmail(
      true,
      readWithEnv({ VITE_SEED_EMAIL: " Fan@Example.COM " }),
    );

    expect(email).toBe("fan@example.com");
    expect(DevSignIn.otp).toBe("123456");
    expect(
      canFillDevSignInCode(email, EmailAddress.make("fan@example.com")),
    ).toBe(true);
    expect(
      canFillDevSignInCode(email, EmailAddress.make("other@example.com")),
    ).toBe(false);
  });

  it("fails closed when not in dev mode even if VITE_SEED_EMAIL is present", () => {
    const email = resolveDevSignInEmail(
      false,
      readWithEnv({ VITE_SEED_EMAIL: "fan@example.com" }),
    );

    expect(email).toBeUndefined();
    expect(
      canFillDevSignInCode(email, EmailAddress.make("fan@example.com")),
    ).toBe(false);
  });

  it.each([undefined, "", "not-an-email"])(
    "returns undefined when VITE_SEED_EMAIL is missing or invalid (%s)",
    (value) => {
      const email = resolveDevSignInEmail(
        true,
        readWithEnv({ VITE_SEED_EMAIL: value }),
      );

      expect(email).toBeUndefined();
    },
  );
});
