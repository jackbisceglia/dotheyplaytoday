import {
  EventsLayer,
  IdLayer,
  SubjectsLayer,
  SubscriptionsLayer,
  UsersLayer,
} from "@dtpt/core";
import { Planetscale } from "@dtpt/core/lib/database/clients/postgres/resource";
import { createDatabaseLayer } from "@dtpt/core/lib/database/service";
import { SecureRandom } from "effect/crypto";
import { Action } from "alchemy";
import { Effect, Layer, pipe } from "effect";

import { seedCatalog, summarizeCatalog } from "./catalog.js";
import { buildDevSeed } from "./dev.js";
import type { SeedCollection } from "../schema/catalog.js";
import { reset } from "./reset.js";
import { seedUsers, summarizeUsers } from "./users.js";

type SeedRevision = {
  readonly target: string;
  readonly version: string;
};

const SeedDevLayer = pipe(
  Layer.mergeAll(SubjectsLayer, EventsLayer),
  Layer.provideMerge(Layer.mergeAll(UsersLayer, SubscriptionsLayer)),
  Layer.provide(IdLayer),
  Layer.provide(SecureRandom.layerWebCrypto),
);

const SeedProductionLayer = pipe(
  Layer.mergeAll(SubjectsLayer, EventsLayer),
  Layer.provide(Layer.mergeAll(UsersLayer, SubscriptionsLayer)),
  Layer.provide(IdLayer),
  Layer.provide(SecureRandom.layerWebCrypto),
);

export const SeedDev = Action(
  "SeedDev",
  Effect.gen(function* () {
    // Resources
    const planetscale = yield* Planetscale;
    const connectionUrl = yield* planetscale.role.connectionUrl;

    // Layers
    const DatabaseLayer = createDatabaseLayer(connectionUrl);
    const SeedLayer = SeedDevLayer.pipe(Layer.provideMerge(DatabaseLayer));

    return Effect.fn("SeedDev.Run")(function* () {
      yield* Effect.log("Seeding development data...");

      yield* Effect.gen(function* () {
        yield* reset();

        const collections = yield* seedCatalog({ collections: buildDevSeed() });
        yield* Effect.log(summarizeCatalog(collections));

        const users = yield* seedUsers();
        yield* Effect.log(summarizeUsers(users));
      }).pipe(Effect.provide(SeedLayer));
    });
  }),
);

export const makeSeedProduction = <A>(
  select: (collections: readonly SeedCollection[]) => A,
) =>
  Action(
    "SeedProduction",
    Effect.gen(function* () {
      // Resources
      const planetscale = yield* Planetscale;
      const connectionUrl = yield* planetscale.role.connectionUrl;

      // Layers
      const DatabaseLayer = createDatabaseLayer(connectionUrl);
      const SeedLayer = SeedProductionLayer.pipe(
        Layer.provideMerge(DatabaseLayer),
      );

      return Effect.fn("SeedProduction.Run")(function* (input: SeedRevision) {
        yield* Effect.log("Seeding production catalog...", input);

        const collections = yield* seedCatalog().pipe(
          Effect.provide(SeedLayer),
        );
        yield* Effect.log(summarizeCatalog(collections));
        return collections;
      }, Effect.map(select));
    }),
  );
