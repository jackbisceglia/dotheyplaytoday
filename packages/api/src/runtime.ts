import * as Cloudflare from "alchemy/Cloudflare";
import { Platform } from "alchemy/Http/Platform";
import { createDatabaseLayerFromHyperdriveResource } from "@dtpt/core/lib/database/service";
import { CloudflareCryptoLayer } from "@dtpt/core/lib/effect/crypto/cloudflare";
import { IdLayer } from "@dtpt/core/lib/id/service";
import { EventsLayer } from "@dtpt/core/modules/events/service";
import { SubjectsLayer } from "@dtpt/core/modules/subjects/service";
import { SubscriptionsLayer } from "@dtpt/core/modules/subscriptions/service";
import { UsersLayer } from "@dtpt/core/modules/users/service";
import { Context, Effect, Layer, pipe, Scope } from "effect";
import * as HttpRouter from "effect/unstable/http/HttpRouter";

import { createAuthLayerFromHyperdriveResource } from "./auth/auth.js";
import { HttpApiLayer } from "./index.js";
import { RateLimiter } from "./rate-limit/service.js";

const ApiBaseLayer = pipe(
  EventsLayer,
  Layer.provideMerge(
    Layer.mergeAll(SubjectsLayer, SubscriptionsLayer, UsersLayer),
  ),
  Layer.provideMerge(IdLayer),
  Layer.provide(CloudflareCryptoLayer),
);

/** Builds reusable routing while keeping connections and execution context request-owned. */
export const makeApiRuntime = Effect.fn("Api.makeRuntime")(function* (
  hyperdrive: Cloudflare.Hyperdrive.ConnectClient,
) {
  const DatabaseLayer = createDatabaseLayerFromHyperdriveResource(hyperdrive);
  const AuthLayer = createAuthLayerFromHyperdriveResource(hyperdrive);
  const ApiServicesLayer = AuthLayer.pipe(
    Layer.provideMerge(ApiBaseLayer.pipe(Layer.provideMerge(DatabaseLayer))),
  );

  const ApiWorkerLayer = HttpApiLayer.pipe(
    Layer.provide([ApiServicesLayer, Platform]),
  );

  // Build once when URL bindings resolve, using initialization services.
  // HttpApiBuilder captures its build context, so exclude request context.
  const context = (yield* Effect.context<RateLimiter>()).pipe(
    Context.omit(Cloudflare.WorkerExecutionContext),
  );
  const scope = yield* Scope.make();
  const handler = yield* Effect.cached(
    HttpRouter.toHttpEffect(ApiWorkerLayer).pipe(
      Scope.provide(scope),
      Effect.updateContext((_: Context.Context<never>) => context),
      Effect.orDie,
    ),
  );

  return {
    fetch: Effect.flatMap(Effect.uninterruptible(handler), (handle) => handle),
  };
});
