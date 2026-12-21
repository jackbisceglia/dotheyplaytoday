import * as Alchemy from "alchemy";
import { AlchemyContext, Stage } from "alchemy";
import * as Output from "alchemy/Output";
import * as Cloudflare from "@alchemy.run/cloudflare";
import * as AlchemyPlanetscale from "@alchemy.run/planetscale";
import { Effect, Layer } from "effect";

import ApiWorker, {
  bindApiUrl,
  bindSubjectsHash,
} from "./packages/api/dist/worker.js";
import { Domain } from "./packages/core/dist/lib/alchemy/domain/resource.js";
import {
  DatabaseHyperdrive,
  Planetscale,
} from "./packages/core/dist/lib/database/clients/postgres/resource.js";
import {
  SeedDev,
  makeSeedProduction,
} from "./packages/data/dist/seed/action.js";
import { hashSubjects } from "./packages/data/dist/seed/hash-subjects.js";
import { CatalogDeployRevision } from "./packages/data/dist/seed/index.js";
import NotifyJobWorker from "./packages/jobs/dist/notify/worker.js";
import OpsWorker from "./packages/jobs/dist/ops/worker.js";
import Web, { bindWebUrl } from "./packages/web/resource.ts";

// Alchemy persists the action result. Keep only the hash in deployment state.
const SeedProduction = makeSeedProduction(hashSubjects);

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

    const web = yield* Web;
    const apiWorker = yield* ApiWorker;
    const notifyJobWorker = yield* NotifyJobWorker;
    const opsWorker = yield* OpsWorker;

    if (stage === "production") {
      const id = yield* SeedProduction("SeedProduction", {
        target: DatabaseTarget,
        version: CatalogDeployRevision,
      });
      // Older seed runs have no saved hash.
      yield* bindSubjectsHash(
        apiWorker,
        Output.map(id, (hash) => hash ?? "unversioned"),
      );
    } else if (context.dev) {
      yield* SeedDev("SeedDev", {});
    }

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
