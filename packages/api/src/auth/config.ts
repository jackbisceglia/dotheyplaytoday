import { Config } from "effect";

export const AuthConfig = Config.all({
  secret: Config.Redacted("BETTER_AUTH_SECRET"),
});

export const constants = {
  devUserOtp: "123456",
} as const;
