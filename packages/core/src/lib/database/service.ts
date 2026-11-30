import * as Cloudflare from "@alchemy.run/cloudflare";
import { Postgres } from "@alchemy.run/drizzle/Postgres";
import type { EffectPgDatabase } from "drizzle-orm/effect-postgres";
import { Context, Layer } from "effect";
import type * as Effect from "effect/Effect";
import type * as Redacted from "effect/Redacted";

import { relations } from "./definitions/relations.js";

export type Database = EffectPgDatabase<typeof relations>;
export const Database = Context.Service<Database>("@dtpt/core/Database");

/**
 * Creates the PostgreSQL database layer from a deferred connection URL.
 *
 * Alchemy's bridge acquires the pool on the first query in an execution
 * and closes it with that execution's scope,
 * so Worker invocations never share a live connection. The resulting
 * EffectPgDatabase retains Drizzle's interactive transaction API.
 */
export function createDatabaseLayer<E, R>(
  url: Effect.Effect<Redacted.Redacted, E, R>,
) {
  return Layer.effect(Database, Postgres(url, { relations }));
}

/** Creates the database layer from a Worker's Hyperdrive binding. */
export function createDatabaseLayerFromHyperdriveResource(
  client: Cloudflare.Hyperdrive.ConnectClient,
) {
  return createDatabaseLayer(client.connectionString);
}
