import { EmailAddressFromString } from "@dtpt/core/modules/users/schema";
import { Config } from "effect";

export const AuthConfig = Config.all({
  secret: Config.Redacted("BETTER_AUTH_SECRET"),
});

export const DevSignIn = {
  otp: "123456",
} as const;

export const SeedEmailConfig = Config.schema(
  EmailAddressFromString,
  "SEED_EMAIL",
);
