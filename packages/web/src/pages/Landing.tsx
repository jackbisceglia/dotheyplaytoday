import { revalidate, useNavigate, useSearchParams } from "@solidjs/router";
import { Result } from "effect";
import { createEffect, createMemo, Loading, Show } from "solid-js";

import { getSessionStatus, useSession } from "../lib/auth.js";
import { Layout } from "../layouts/Layout.jsx";
import { usePageMetadata } from "../lib/metadata.js";
import { useApplicationPath } from "../lib/paths.js";
import { getSubjects } from "../lib/subjects.js";
import { Login } from "../lib/auth/Login.jsx";
import { Form as SignupForm, SignupTitle } from "../lib/signup/Form.jsx";
import { BrandMark } from "../lib/ui/BrandMark.jsx";
import { Ticker as ScoreTicker } from "../lib/ui/Ticker.jsx";

const description =
  "Game-day emails for your teams. Pick your team, pick a time, and get an update on game day.";

export function preload() {
  return getSubjects();
}

export function Landing() {
  usePageMetadata("dotheyplaytoday", description);
  const result = createMemo(() => getSubjects());
  const session = useSession();
  const navigate = useNavigate();
  const homeHref = useApplicationPath("home");
  const loginHref = useApplicationPath("login");
  const [search] = useSearchParams();

  createEffect(
    () => getSessionStatus(session()),
    (state) => {
      if (state === "authenticated") {
        const confirmation =
          search.confirmation === "1" ? "?confirmation=1" : "";
        navigate(`${homeHref()}${confirmation}`, { replace: true });
      }
    },
  );

  return (
    <Show when={getSessionStatus(session()) !== "authenticated"}>
      <Layout
        headerActions={[
          { href: loginHref(), label: "Log in", variant: "quiet" },
          { href: "#signup", label: "Sign up", variant: "solid" },
        ]}
      >
        <Show when={search.modal === "login"}>
          <Login />
        </Show>
        <section class="hero">
          <BrandMark class="hero-mark" />
          <h1 class="hero-headline">
            Your team plays <span class="hero-sticker">tonight.</span> Now you
            know.
          </h1>
          <div class="hero-sub">
            <p class="hero-copy">
              Pick your team, pick a time, and get an update on game day.
            </p>
            <a class="btn btn-primary btn-large" href="#signup">
              Get game-day updates
            </a>
          </div>
        </section>

        <ScoreTicker />

        <section class="signup" id="signup" aria-labelledby="signup-title">
          <Loading
            fallback={
              <>
                <SignupTitle />
                <p role="status">Loading teams…</p>
              </>
            }
          >
            {Result.match(result(), {
              onSuccess: (subjects) => <SignupForm subjects={subjects} />,
              onFailure: () => (
                <>
                  <SignupTitle />
                  <p class="form-error" role="alert">
                    We couldn't load the team list.{" "}
                    <button
                      type="button"
                      class="btn btn-secondary"
                      onClick={() => {
                        revalidate(getSubjects.key);
                      }}
                    >
                      Try again
                    </button>
                  </p>
                </>
              ),
            })}
          </Loading>
        </section>
      </Layout>
    </Show>
  );
}
