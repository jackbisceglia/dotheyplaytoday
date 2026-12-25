import { revalidate, useNavigate, useSearchParams } from "@solidjs/router";
import { Option } from "effect";
import { createEffect, createMemo, Loading, Show } from "solid-js";

import { getSessionStatus, useSession } from "../lib/auth.js";
import { Layout } from "../layouts/Layout.jsx";
import { usePageMetadata } from "../lib/metadata.js";
import { useApplicationPath } from "../lib/paths.js";
import { getSubjects } from "../lib/subjects.js";
import { Login } from "../lib/auth/Login.jsx";
import { Form as SignupForm, SignupTitle } from "../lib/signup/Form.jsx";
import { HeroMascot } from "../lib/ui/HeroMascot.jsx";

const description =
  "Game-day emails for your teams. Pick your team, pick a time, and get an email on game day.";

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
          <h1 class="hero-headline">
            Your team plays <span class="hero-sticker">tonight.</span> Now you
            know.
          </h1>
          <div class="hero-sub">
            <p class="hero-copy">
              Pick your team, pick a time, and get an email on game day.
            </p>
            <a class="btn btn-primary btn-large" href="#signup">
              Get game-day updates
            </a>
          </div>
          <HeroMascot />
        </section>

        <section class="signup" id="signup" aria-labelledby="signup-title">
          <Loading
            fallback={
              <div class="signup-loading">
                <SignupTitle />
                <span class="signup-loading-cue" role="status">
                  <span class="visually-hidden">Loading teams…</span>
                  <i aria-hidden="true" />
                  <i aria-hidden="true" />
                  <i aria-hidden="true" />
                </span>
              </div>
            }
          >
            {Option.match(Option.fromNullishOr(result()), {
              onSome: (subjects) => <SignupForm subjects={subjects} />,
              onNone: () => (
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
