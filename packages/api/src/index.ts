import { Api } from "@dtpt/core/contracts/api";
import { WebUrl } from "@dtpt/core/lib/config/web";
import { Effect, Layer } from "effect";
import { HttpEffect, HttpRouter, HttpServerResponse } from "effect/http";
import { HttpApiBuilder } from "effect/http-api";

import { EventsGroupLayer } from "./handlers/events.js";
import { AuthGroupLayer } from "./handlers/auth.js";
import { FeedbackGroupLayer } from "./handlers/feedback.js";
import { PingGroupLayer } from "./handlers/ping.js";
import { SubjectsGroupLayer } from "./handlers/subjects.js";
import { UserGroupLayer } from "./handlers/user.js";
import { SubscriptionGroupLayer } from "./handlers/subscription.js";

// Workers Cache can assign heuristic freshness to responses without a policy.
const CacheLayer = HttpRouter.middleware(
  HttpEffect.withPreResponseHandler((request, response) => {
    const isCatalog =
      request.method === "GET" &&
      request.url === "/api/subjects" &&
      response.status === 200;

    return Effect.succeed(
      HttpServerResponse.setHeader(
        response,
        "cache-control",
        isCatalog ? "public, max-age=0, s-maxage=900" : "no-store",
      ),
    );
  }),
  { global: true },
);

const CorsLayer = Layer.unwrap(
  Effect.gen(function* () {
    const origin = yield* WebUrl;

    return HttpRouter.cors({
      allowedOrigins: [origin],
      allowedMethods: ["GET", "POST", "OPTIONS"],
      credentials: true,
    });
  }),
);

export const HttpApiLayer = Layer.mergeAll(
  HttpApiBuilder.layer(Api).pipe(
    Layer.provide([
      UserGroupLayer,
      EventsGroupLayer,
      SubscriptionGroupLayer,
      AuthGroupLayer,
      PingGroupLayer,
      FeedbackGroupLayer,
      SubjectsGroupLayer,
    ]),
  ),
  CacheLayer,
  CorsLayer,
);
