import { ApiUrl } from "@dtpt/core/lib/config/api";
import { createAuthClient } from "better-auth/client";
import { emailOTPClient } from "better-auth/client/plugins";

import { useStore } from "./auth/solid.js";
import { RuntimeClient } from "./platform.js";

export const auth = createAuthClient({
  baseURL: RuntimeClient.runSync(ApiUrl),
  plugins: [emailOTPClient()],
});

export type SessionStatus =
  | "pending"
  | "unavailable"
  | "authenticated"
  | "unauthenticated";

export function getSessionStatus(
  session: ReturnType<typeof auth.useSession.get>,
): SessionStatus {
  if (session.isPending) return "pending";
  // Better Auth keeps the session when a refetch fails, and drops it on a 401.
  if (session.data) return "authenticated";
  if (session.error && session.error.status !== 401) return "unavailable";
  return "unauthenticated";
}

// Better Auth holds the old session until a refetch succeeds, so signing out
// drops it without waiting for one.
export async function signOut() {
  const result = await auth.signOut();

  if (!result.error) {
    auth.$store.atoms.session?.set({
      ...auth.useSession.get(),
      data: null,
      error: null,
    });
  }

  return result;
}

// Public session hook; the better-auth/solid swap only edits this file.
export const useSession = () => useStore(auth.useSession);
