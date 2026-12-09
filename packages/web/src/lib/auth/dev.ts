import { DEV_SIGN_IN_OTP } from "@dtpt/core/modules/auth/dev";
import {
  type EmailAddress,
  EmailAddressFromString,
} from "@dtpt/core/modules/users/schema";
import { Config, Effect, Option, Schema } from "effect";

export { DEV_SIGN_IN_OTP };

export const makeDevSignInEmailConfig = () => {
  const decodeEmail = Schema.decodeUnknownOption(EmailAddressFromString);

  return Config.String("VITE_DEV_SIGN_IN_EMAIL").pipe(
    Config.option,
    Config.map(Option.flatMap(decodeEmail)),
    Effect.orElseSucceed(() => Option.none()),
  );
};

export const resolveDevSignInEmail = (
  isDev: boolean,
  configured: Option.Option<EmailAddress>,
): EmailAddress | undefined =>
  isDev ? Option.getOrUndefined(configured) : undefined;

export const canFillDevSignInCode = (
  devEmail: EmailAddress | undefined,
  address: EmailAddress,
): boolean => devEmail !== undefined && address === devEmail;
