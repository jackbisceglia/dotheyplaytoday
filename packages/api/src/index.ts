import { Api } from "@dtpt/core/contracts/api";
import { WebUrl } from "@dtpt/core/lib/config/web";
import { Clock, Effect, Layer } from "effect";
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
// Server-Timing covers only GETs: exact durations on sign-in or unsubscribe
// POSTs would help probe which accounts exist. Worker clocks advance only across
// I/O, so `app` is time spent waiting, without CPU or isolate startup.
const UncachedResponseLayer = HttpRouter.middleware(
  Effect.sync(() => {
    let isolate = "cold";

    return (httpEffect) =>
      Effect.gen(function* () {
        const state = isolate;
        isolate = "warm";
        const startedAt = yield* Clock.currentTimeMillis;

        return yield* HttpEffect.withPreResponseHandler(
          httpEffect,
          Effect.fnUntraced(function* (request, response) {
            const uncached = HttpServerResponse.setHeader(
              response,
              "cache-control",
              "no-store",
            );

            if (request.method !== "GET") return uncached;

            const elapsed = (yield* Clock.currentTimeMillis) - startedAt;

            return HttpServerResponse.setHeader(
              uncached,
              "server-timing",
              `isolate;desc=${state}, app;dur=${String(elapsed)}`,
            );
          }),
        );
      });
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
  UncachedResponseLayer,
  CorsLayer,
);
