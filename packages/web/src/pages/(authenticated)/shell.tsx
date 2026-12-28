import { useNavigate } from "@solidjs/router";
import { createEffect, createSignal, Errored, Match, Switch } from "solid-js";
import type { ParentProps } from "solid-js";

import {
  getSessionStatus,
  type SessionStatus,
  useSession,
} from "../../lib/auth.js";
import { useApplicationPath } from "../../lib/paths.js";
import { Splash } from "../../lib/ui/Splash.jsx";
import { usePendingIndicator } from "../../lib/ui/usePendingIndicator.js";

// Matches the API client. Better Auth's own `timeout` option never applies to
// session checks, and would cut off slow sign-ins.
const sessionTimeoutMs = 10_000;

function SessionError(props: { readonly onRetry: () => void }) {
  const session = useSession();

  return (
    <main class="splash" role="alert">
      <p class="form-error">
        We couldn't check your session.{" "}
        <button
          class="btn btn-secondary"
          type="button"
          onClick={() => {
            void session().refetch();
            props.onRetry();
          }}
        >
          Try again
        </button>
      </p>
    </main>
  );
}

function Authenticated(props: ParentProps) {
  const session = useSession();
  const navigate = useNavigate();
  const landingHref = useApplicationPath("landing");
  const [isTimedOut, setIsTimedOut] = createSignal(false);
  const isPending = () => getSessionStatus(session()) === "pending";
  const status = (): SessionStatus =>
    isPending() && isTimedOut() ? "unavailable" : getSessionStatus(session());
  const showSplash = usePendingIndicator(isPending);

  createEffect(isPending, (pending) => {
    if (!pending) return;

    const timer = window.setTimeout(() => {
      setIsTimedOut(true);
    }, sessionTimeoutMs);

    return () => {
      window.clearTimeout(timer);
    };
  });

  createEffect(status, (state) => {
    if (state === "unavailable") {
      throw new Error("Failed to check the session");
    }

    if (state === "unauthenticated") {
      navigate(landingHref(), { replace: true });
    }
  });

  return (
    <Switch>
      <Match when={showSplash()}>
        <Splash />
      </Match>
      <Match when={session().data}>{props.children}</Match>
    </Switch>
  );
}

// A brief unknown session renders nothing rather than a splash; redirects
// wait for the client session.
export function AuthenticatedShell(props: ParentProps) {
  return (
    <Errored fallback={(_error, reset) => <SessionError onRetry={reset} />}>
      <Authenticated>{props.children}</Authenticated>
    </Errored>
  );
}
