import { EmailAddressFromString } from "@dtpt/core/modules/users/schema";
import { Config, Effect, Option, Schema } from "effect";

export const AuthConfig = Config.all({
  secret: Config.Redacted("BETTER_AUTH_SECRET"),
});

export const DevSignIn = {
  otp: "123456",
} as const;

const decodeEmail = Schema.decodeUnknownOption(EmailAddressFromString);

export const SeedEmailConfig = Config.String("SEED_EMAIL").pipe(
  Config.option,
  Config.map(Option.flatMap(decodeEmail)),
  Effect.orElseSucceed(() => Option.none()),
);
