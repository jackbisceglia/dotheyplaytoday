import { numbered } from "@dtpt/core/modules/mma/__tests__/fixtures";
import { UnsubscribeToken } from "@dtpt/core/modules/users/schema";
import { Effect, Layer, Schema } from "effect";
import { FetchHttpClient, HttpRouter } from "effect/http";
import { HtmlServer } from "effect/ui/html";
import { layerHttp } from "effect/ui/html/HtmlServerHttp";
import { describe, expect, it } from "vitest";

import { App } from "../../App.js";
import {
  makeLoginCommandLayers,
  type LoginAuthClient,
} from "../../features/auth/Login.js";
import { UpdateSubscriptions } from "../../features/dashboard/EditPicks.js";
import { SubmitFeedback } from "../../features/feedback/FeedbackForm.js";
import { SubmitSignup } from "../../features/signup/SignupForm.js";
import { SubmitUnsubscribe } from "../../features/unsubscribe/Confirmation.js";
import { AuthClient, createWebAuthClient } from "../../lib/auth/client.js";
import { RefetchSession } from "../../lib/auth/session.js";
import { GetEvents, RetryEvents } from "../../lib/queries/events.js";
import {
  GetPreferences,
  RetryPreferences,
} from "../../lib/queries/preferences.js";
import { GetSubjects, RetrySubjects } from "../../lib/queries/subjects.js";
import { AppRoute } from "../../lib/routes.js";
import { SignOut } from "../Home.js";

const isValidUnsubscribeToken = Schema.is(UnsubscribeToken);

const shell = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta property="og:image" content="__DTPT_OG_IMAGE__" />
  </head>
  <body>
    <div id="app"><!--app-html--></div>
  </body>
</html>`;

const fakeAuthClient: LoginAuthClient = {
  emailOtp: {
    sendVerificationOtp: () => Promise.resolve({ error: null }),
  },
  signIn: {
    emailOtp: () => Promise.resolve({ error: null, data: {} }),
  },
};

const testWebAuth = createWebAuthClient("https://api.example.com");

async function renderPath(
  path: string,
  subjectsLayer: Layer.Layer<GetSubjects> = GetSubjects.toLayer(() =>
    Effect.succeed([numbered]),
  ),
) {
  const privateReads = { preferences: 0, events: 0 };
  const services = Layer.mergeAll(
    subjectsLayer,
    GetPreferences.toLayer(() =>
      Effect.sync(() => {
        privateReads.preferences += 1;
      }).pipe(Effect.andThen(Effect.fail("PreferencesLoadFailed" as const))),
    ),
    GetEvents.toLayer(() =>
      Effect.sync(() => {
        privateReads.events += 1;
      }).pipe(Effect.andThen(Effect.fail("EventsLoadFailed" as const))),
    ),
    RetryPreferences.layer,
    RetryEvents.layer,
    UpdateSubscriptions.layer.pipe(Layer.provide(FetchHttpClient.layer)),
    SignOut.layer.pipe(Layer.provide(Layer.succeed(AuthClient, testWebAuth))),
    RetrySubjects.layer,
    SubmitSignup.layer.pipe(Layer.provide(FetchHttpClient.layer)),
    SubmitFeedback.layer.pipe(Layer.provide(FetchHttpClient.layer)),
    SubmitUnsubscribe.layer.pipe(
      Layer.provide(FetchHttpClient.layer),
      Layer.provide(Layer.succeed(AuthClient, testWebAuth)),
    ),
    RefetchSession.toLayer(() => Effect.void),
    makeLoginCommandLayers(fakeAuthClient),
    Layer.succeed(AuthClient, testWebAuth),
  );
  const url = new URL(path, "https://dotheyplay.today");
  const image = new URL("/og.png", url).href;
  const template = shell.replace("__DTPT_OG_IMAGE__", () => image);

  const pages = layerHttp(App, {
    routes: AppRoute,
    budget: "2 seconds",
    document: (rendered) => HtmlServer.document(template, rendered),
    status: (route, page) => {
      if (page.model === undefined) return 500;
      if (route._tag === "NotFound") return 404;
      if (
        route._tag === "UnsubscribeViaToken" &&
        !isValidUnsubscribeToken(route.params.token)
      ) {
        return 404;
      }
      return 200;
    },
  }).pipe(Layer.provide(services));

  const { handler, dispose } = HttpRouter.toWebHandler(pages, {
    disableLogger: true,
  });
  try {
    const response = await handler(new Request(url));
    return {
      status: response.status,
      html: await response.text(),
      privateReads,
    };
  } finally {
    await dispose();
  }
}

describe("web-v2 SSR routes and hydration payload", () => {
  it("renders Landing with 200, metadata, absolute og:image, and one #state script", async () => {
    const { status, html } = await renderPath("/");
    expect(status).toBe(200);
    expect(html).toContain("<title data-eui>dotheyplaytoday</title>");
    expect(html).toContain('content="https://dotheyplay.today/og.png"');
    expect(html).toContain("Your team plays");
    expect(html).toContain("Get on the roster");
    expect(html).toContain('class="signup-form"');
    expect(html).toContain('class="selection-summary"');
    expect(html).toContain('aria-selected="true"');
    expect(html).toContain("PPVs: numbered UFC events");
    expect(html.match(/id="state"/g)).toHaveLength(1);
    expect(html).toContain("GetSubjects");
  });

  it("degrades Landing gracefully when GetSubjects fails during SSR", async () => {
    const { status, html } = await renderPath(
      "/",
      GetSubjects.toLayer(() => Effect.fail("SubjectsLoadFailed")),
    );
    expect(status).toBe(200);
    expect(html).toContain("We couldn't load the team list.");
  });

  it("renders Home metadata without querying or serializing private data", async () => {
    const { status, html, privateReads } = await renderPath(
      "/home?confirmation=1",
    );
    expect(status).toBe(200);
    expect(html).toContain("<title data-eui>Home | dotheyplaytoday</title>");
    expect(html).toContain('content="Your game-day subscriptions."');
    expect(html).not.toContain("You're on the roster.");
    expect(html).not.toContain('class="dashboard"');
    expect(privateReads).toEqual({ preferences: 0, events: 0 });
    const state = /<script[^>]*id="state"[^>]*>(.*?)<\/script>/s.exec(
      html,
    )?.[1];
    expect(state).toBeDefined();
    expect(state).not.toContain("GetPreferences");
    expect(state).not.toContain("GetEvents");
  });

  it("renders Feedback with metadata and the request form", async () => {
    const { status, html } = await renderPath("/feedback");
    expect(status).toBe(200);
    expect(html).toContain(
      "<title data-eui>Feedback | dotheyplaytoday</title>",
    );
    expect(html).toContain("What should we");
    expect(html).toContain('class="feedback-form"');
  });

  it.each([
    "/unsubscribe",
    "/unsubscribe/10000000-0000-4000-8000-000000000001",
  ])("renders the unsubscribe confirmation at %s", async (path) => {
    const { status, html } = await renderPath(path);
    expect(status).toBe(200);
    expect(html).toContain(
      "<title data-eui>Unsubscribe | dotheyplaytoday</title>",
    );
    expect(html).toContain("Take yourself");
    expect(html).toContain("Stop receiving emails");
  });

  it("returns 404 with the invalid link view for a malformed unsubscribe token", async () => {
    const { status, html } = await renderPath("/unsubscribe/not-a-uuid");
    expect(status).toBe(404);
    expect(html).toContain("can't be used.");
    expect(html).not.toContain("Stop receiving emails");
  });

  it("returns 200 for /?modal=login and 404 for unknown routes", async () => {
    const login = await renderPath("/?modal=login");
    expect(login.status).toBe(200);

    const missing = await renderPath("/does-not-exist");
    expect(missing.status).toBe(404);
    expect(missing.html).toContain("can't be found.");
  });
});
