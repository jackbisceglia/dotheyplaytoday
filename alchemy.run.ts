import * as Alchemy from "alchemy";
import { AlchemyContext, Stage } from "alchemy";
import * as Output from "alchemy/Output";
import * as Cloudflare from "@alchemy.run/cloudflare";
import * as AlchemyPlanetscale from "@alchemy.run/planetscale";
import { Config, Effect, Layer } from "effect";

import ApiWorker, { bindApiUrl } from "./packages/api/dist/worker.js";
import { Domain } from "./packages/core/dist/lib/alchemy/domain/resource.js";
import {
  DatabaseHyperdrive,
  Planetscale,
} from "./packages/core/dist/lib/database/clients/postgres/resource.js";
import { SeedDev, SeedProduction } from "./packages/data/dist/seed/action.js";
import { CatalogDeployRevision } from "./packages/data/dist/seed/index.js";
import NotifyJobWorker from "./packages/jobs/dist/notify/worker.js";
import OpsWorker from "./packages/jobs/dist/ops/worker.js";
import Web, { bindWebUrl } from "./packages/web/resource.ts";

export default Alchemy.Stack(
  "dotheyplaytoday",
  {
    providers: Layer.provideMerge(
      Cloudflare.providers(),
      AlchemyPlanetscale.providers(),
    ),
    state: Cloudflare.state(),
  },
  Effect.gen(function* () {
    const context = yield* AlchemyContext;
    const stage = yield* Stage;

    yield* Domain;

    const planetscale = yield* Planetscale;
    const hyperdrive = yield* DatabaseHyperdrive;
    const DatabaseTarget = Output.interpolate`${planetscale.database.id}/${planetscale.role.branch}`;

    if (stage === "production") {
      yield* SeedProduction("SeedProduction", {
        target: DatabaseTarget,
        version: CatalogDeployRevision,
      });
    } else if (context.dev) {
      yield* SeedDev("SeedDev", {});
    }

    const useWebV2 =
      stage !== "production" &&
      (yield* Config.String("WEB_TARGET").pipe(Config.withDefault("solid"))) ===
        "v2";
    const web = useWebV2
      ? yield* (yield* Effect.promise(
          () => import("./packages/web-v2/resource.ts"),
        )).default
      : yield* Web;
    const apiWorker = yield* ApiWorker;
    const notifyJobWorker = yield* NotifyJobWorker;
    const opsWorker = yield* OpsWorker;

    // Move these reverse dependencies into Worker props once Website.Vite
    // supports separate definition and implementation declarations.
    yield* bindApiUrl(apiWorker, apiWorker);
    yield* bindWebUrl(apiWorker, web);
    yield* bindWebUrl(notifyJobWorker, web);

    return {
      databaseId: planetscale.database.id,
      databaseName: planetscale.database.name,
      branchName: planetscale.role.branch,
      hyperdriveId: hyperdrive.hyperdriveId,
      hyperdriveCachingDisabled: hyperdrive.Props.caching?.disabled,
      apiWorkerName: apiWorker.workerName,
      apiWorkerUrl: apiWorker.url,
      webWorkerName: web.workerName,
      webWorkerUrl: web.url,
      notifyJobWorkerName: notifyJobWorker.workerName,
      notifyJobWorkerUrl: notifyJobWorker.url,
      opsWorkerName: opsWorker.workerName,
    };
  }),
);
