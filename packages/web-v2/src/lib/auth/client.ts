import { ApiUrl } from "@dtpt/core/lib/config/api";
import { createAuthClient } from "better-auth/client";
import { emailOTPClient } from "better-auth/client/plugins";
import { Context, Effect, Layer } from "effect";

export const createWebAuthClient = (baseURL: string) =>
  createAuthClient({ baseURL, plugins: [emailOTPClient()] });

export type WebAuthClient = ReturnType<typeof createWebAuthClient>;
export type SessionState = ReturnType<WebAuthClient["useSession"]["get"]>;
export type SessionStatus =
  | "pending"
  | "unavailable"
  | "authenticated"
  | "unauthenticated";

export function getSessionStatus(session: SessionState): SessionStatus {
  if (session.isPending) return "pending";
  if (session.error) return "unavailable";
  return session.data ? "authenticated" : "unauthenticated";
}

export class AuthClient extends Context.Service<AuthClient, WebAuthClient>()(
  "AuthClient",
) {}
export const AuthClientLive = Layer.effect(
  AuthClient,
  Effect.map(ApiUrl, createWebAuthClient),
);
