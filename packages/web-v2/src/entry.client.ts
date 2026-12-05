import "./styles.css";

import { createConfigProviderFromViteEnv } from "@dtpt/core/lib/config/providers";
import { exactOptional } from "@dtpt/core/lib/utils";
import { Effect, Fiber, Layer, Schema } from "effect";
import { Router } from "effect/ui";
import { BrowserRouter, HtmlHydrate } from "effect/ui/html";

import { App } from "./App.js";
import { makeLoginCommandLayers } from "./features/auth/Login.js";
import { UpdateSubscriptions } from "./features/dashboard/EditPicks.js";
import { SubmitFeedback } from "./features/feedback/FeedbackForm.js";
import { SubmitSignup } from "./features/signup/SignupForm.js";
import { SubmitUnsubscribe } from "./features/unsubscribe/Confirmation.js";
import { BrowserHttpClient } from "./lib/api.js";
import { AuthClient, AuthClientLive } from "./lib/auth/client.js";
import { RefetchSession } from "./lib/auth/session.js";
import { GetEvents, RetryEvents } from "./lib/queries/events.js";
import { GetPreferences, RetryPreferences } from "./lib/queries/preferences.js";
import { GetSubjects, RetrySubjects } from "./lib/queries/subjects.js";
import { AppRoute } from "./lib/routes.js";
import { SignOut } from "./pages/Home.js";

const optionalString = Schema.decodeUnknownSync(
  Schema.UndefinedOr(Schema.String),
);
const ViteEnvConfigProvider = createConfigProviderFromViteEnv({
  VITE_API_URL_BASE: optionalString(import.meta.env.VITE_API_URL_BASE),
  ...exactOptional(
    optionalString(import.meta.env.VITE_API_URL_PORT),
    (port) => ({ VITE_API_URL_PORT: port }),
  ),
});

const container = document.getElementById("app");
const stateText = document.getElementById("state")?.textContent;
if (!container || !stateText)
  throw new Error("Missing SSR container or hydration state");

const state = Schema.decodeSync(
  Schema.fromJsonString(Schema.Record(Schema.String, Schema.Unknown)),
)(stateText);
const fiber = HtmlHydrate.hydrate(
  App,
  Router.props(AppRoute),
  container,
  state,
).pipe(
  Layer.provide(BrowserRouter.layer({ routes: AppRoute })),
  Layer.provide(GetSubjects.layer),
  Layer.provide(GetPreferences.layer),
  Layer.provide(GetEvents.layer),
  Layer.provide(RetryPreferences.layer),
  Layer.provide(RetryEvents.layer),
  Layer.provide(UpdateSubscriptions.layer),
  Layer.provide(SignOut.layer),
  Layer.provide(RetrySubjects.layer),
  Layer.provide(SubmitSignup.layer),
  Layer.provide(SubmitFeedback.layer),
  Layer.provide(SubmitUnsubscribe.layer),
  Layer.provide(RefetchSession.layer),
  Layer.provide(Layer.unwrap(Effect.map(AuthClient, makeLoginCommandLayers))),
  Layer.provide(AuthClientLive),
  Layer.provide(BrowserHttpClient),
  Layer.provide(ViteEnvConfigProvider),
  Layer.launch,
  Effect.runFork,
);

import.meta.hot?.dispose(() => {
  Effect.runFork(Fiber.interrupt(fiber));
});
