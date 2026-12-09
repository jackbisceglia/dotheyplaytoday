import { EmailAddressFromString } from "@dtpt/core/modules/users/schema";
import { Config, Effect, Option, Schema } from "effect";

export const AuthConfig = Config.all({
  secret: Config.Redacted("BETTER_AUTH_SECRET"),
});

export const DevSignInEmailBinding = "DEV_SIGN_IN_EMAIL";

const decodeDevSignInEmail = Schema.decodeUnknownOption(EmailAddressFromString);

export const DevSignInEmailConfig = Config.String(DevSignInEmailBinding).pipe(
  Config.option,
  Config.map(Option.flatMap(decodeDevSignInEmail)),
  Effect.orElseSucceed(() => Option.none()),
);
