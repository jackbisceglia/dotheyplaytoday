import {
  fromCloudflareFetcher,
  toHttpClient,
} from "@alchemy.run/cloudflare/Bridge";
import {
  createConfigProviderFromCloudflareEnv,
  createConfigProviderFromViteEnv,
} from "@dtpt/core/lib/config/providers";
import { UnsubscribeToken } from "@dtpt/core/modules/users/schema";
import { Effect, Layer, Schema } from "effect";
import { FetchHttpClient, HttpClient, HttpRouter } from "effect/http";
import { HtmlServer } from "effect/ui/html";
import { layerHttp } from "effect/ui/html/HtmlServerHttp";
import documentShell from "virtual:dtpt/document-shell";

import { App } from "./App.js";
import { makeLoginCommandLayers } from "./features/auth/Login.js";
import { UpdateSubscriptions } from "./features/dashboard/EditPicks.js";
import { SubmitFeedback } from "./features/feedback/FeedbackForm.js";
import { SubmitSignup } from "./features/signup/SignupForm.js";
import { SubmitUnsubscribe } from "./features/unsubscribe/Confirmation.js";
import { AuthClient, AuthClientLive } from "./lib/auth/client.js";
import { RefetchSession } from "./lib/auth/session.js";
import { GetEvents, RetryEvents } from "./lib/queries/events.js";
import { GetPreferences, RetryPreferences } from "./lib/queries/preferences.js";
import { GetSubjects, RetrySubjects } from "./lib/queries/subjects.js";
import { AppRoute } from "./lib/routes.js";
import { SignOut } from "./pages/Home.js";

const isValidUnsubscribeToken = Schema.is(UnsubscribeToken);

export function makeServerServices(env: Cloudflare.Env) {
  const transport = __DTPT_STANDALONE_DEV__
    ? FetchHttpClient.layer
    : Layer.succeed(
        HttpClient.HttpClient,
        toHttpClient(fromCloudflareFetcher(env.API)),
      );
  const config = __DTPT_STANDALONE_DEV__
    ? createConfigProviderFromViteEnv(import.meta.env)
    : createConfigProviderFromCloudflareEnv(env);
  return Layer.mergeAll(
    GetSubjects.layer,
    GetPreferences.layer,
    GetEvents.layer,
    RetryPreferences.layer,
    RetryEvents.layer,
    UpdateSubscriptions.layer,
    SignOut.layer,
    RetrySubjects.layer,
    SubmitSignup.layer,
    SubmitFeedback.layer,
    SubmitUnsubscribe.layer,
    RefetchSession.layer,
    Layer.unwrap(Effect.map(AuthClient, makeLoginCommandLayers)),
  ).pipe(
    Layer.provideMerge(AuthClientLive),
    Layer.provide(transport),
    Layer.provide(config),
  );
}

export default {
  async fetch(request: Request, env: Cloudflare.Env, ctx: ExecutionContext) {
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response(null, {
        status: 405,
        headers: { Allow: "GET, HEAD" },
      });
    }

    const image = new URL("/og.png", request.url).href
      .replaceAll("&", "&amp;")
      .replaceAll('"', "&quot;");
    const template = documentShell.replace("__DTPT_OG_IMAGE__", () => image);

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
    }).pipe(Layer.provide(makeServerServices(env)));

    const { handler, dispose } = HttpRouter.toWebHandler(pages, {
      disableLogger: true,
    });
    try {
      const documentRequest =
        request.method === "HEAD"
          ? new Request(request.url, {
              headers: request.headers,
              signal: request.signal,
            })
          : request;
      const response = await handler(documentRequest);
      const headers = new Headers(response.headers);
      headers.set("Cache-Control", "private, no-store");
      return new Response(request.method === "HEAD" ? null : response.body, {
        status: response.status,
        statusText: response.statusText,
        headers,
      });
    } finally {
      ctx.waitUntil(dispose());
    }
  },
};
