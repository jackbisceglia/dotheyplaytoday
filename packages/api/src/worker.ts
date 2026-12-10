import * as Cloudflare from "@alchemy.run/cloudflare";
import { ALCHEMY_DEV, ALCHEMY_PHASE, Stack } from "alchemy";
import { getManagedServiceDomain } from "@dtpt/core/lib/alchemy/domain";
import { isDevStage } from "@dtpt/core/lib/alchemy/stage";
import { SeedConfig } from "@dtpt/core/lib/config/seed";
import { DatabaseHyperdrive } from "@dtpt/core/lib/database/clients/postgres/resource";
import { createDatabaseLayerFromHyperdriveResource } from "@dtpt/core/lib/database/service";
import { Platform } from "alchemy/Http";
import { IdLayer } from "@dtpt/core/lib/id/service";
import { exactOptional } from "@dtpt/core/lib/utils";
import { EmailConfig, ResendConfig } from "@dtpt/core/modules/email/config";
import { EventsLayer } from "@dtpt/core/modules/events/service";
import { SubjectsLayer } from "@dtpt/core/modules/subjects/service";
import { SubscriptionsLayer } from "@dtpt/core/modules/subscriptions/service";
import { UsersLayer } from "@dtpt/core/modules/users/service";
import { Effect, Layer, pipe } from "effect";
import { HttpRouter, HttpServerResponse } from "effect/http";
import { createAuthLayerFromHyperdriveResource } from "./auth/auth.js";
import { AuthConfig } from "./auth/config.js";
import { HttpApiLayer } from "./index.js";
import { RateLimiterLayer } from "./rate-limit/service.js";

const ApiBaseLayer = pipe(
  EventsLayer,
  Layer.provideMerge(
    Layer.mergeAll(SubjectsLayer, SubscriptionsLayer, UsersLayer),
  ),
  Layer.provideMerge(IdLayer),
);

const WorkerLayer = Layer.merge(
  Cloudflare.Hyperdrive.ConnectBinding,
  RateLimiterLayer,
);

const getApiDomain = (stage: string) => getManagedServiceDomain("api", stage);

export default class ApiWorker extends Cloudflare.Worker<ApiWorker>()(
  "ApiWorker",
  Effect.gen(function* () {
    const stack = yield* Stack;
    const domain = getApiDomain(stack.stage);
    const seedEmail =
      (yield* ALCHEMY_PHASE) === "plan" &&
      (yield* ALCHEMY_DEV) &&
      stack.stage !== "production" &&
      isDevStage(stack.stage)
        ? (yield* SeedConfig).email
        : undefined;

    return {
      main: import.meta.url,
      compatibility: { date: "2026-06-02", flags: ["nodejs_compat"] },
      dev: { port: 8080, strictPort: true },
      ...exactOptional(domain, (domain) => ({ domain })),
      ...exactOptional(seedEmail, (SEED_EMAIL) => ({ env: { SEED_EMAIL } })),
    };
  }),
  Effect.gen(function* () {
    // Resources
    const hyperdrive = yield* Cloudflare.Hyperdrive.Connect(DatabaseHyperdrive);

    // Read deferred auth/email config during init so Alchemy binds it to the Worker.
    yield* AuthConfig;
    yield* EmailConfig;
    yield* ResendConfig;

    // The Stack binds the Web URL after the API Worker is declared.
    if ((yield* ALCHEMY_PHASE) === "plan") {
      return { fetch: Effect.succeed(HttpServerResponse.empty()) };
    }
    const DatabaseLayer = createDatabaseLayerFromHyperdriveResource(hyperdrive);
    const AuthLayer = createAuthLayerFromHyperdriveResource(hyperdrive);
    const ApiServicesLayer = AuthLayer.pipe(
      Layer.provideMerge(ApiBaseLayer.pipe(Layer.provideMerge(DatabaseLayer))),
    );

    const ApiWorkerLayer = HttpApiLayer.pipe(
      Layer.provide([ApiServicesLayer, Platform]),
    );

    const handler = yield* Effect.orDie(
      HttpRouter.toHttpEffect(ApiWorkerLayer),
    );

    return {
      fetch: handler,
    };
  }).pipe(Effect.provide(WorkerLayer)),
) {}

/**
 * Binds the API's resolved public URL into a Worker's environment.
 * @returns {Effect.Effect<void>}
 */
export const bindApiUrl = (worker: Cloudflare.Worker, api: Cloudflare.Worker) =>
  worker.bind("ApiUrl", {
    bindings: [
      {
        type: "plain_text",
        name: "VITE_API_URL_BASE",
        text: api.url.as<string>(),
      },
    ],
  });
