import { PGlite } from "@electric-sql/pglite";
import { Effect, Layer, Redacted } from "effect";
import { SecureRandom } from "effect/crypto";
import { readdirSync, readFileSync } from "node:fs";
import { createServer } from "node:net";

import { createDatabaseLayer } from "../../../lib/database/service.js";
import { IdLayer } from "../../../lib/id/service.js";
import { SubscriptionsLayer } from "../service.js";

const migrations = new URL(
  "../../../../../data/migrations/postgres/",
  import.meta.url,
);

const terminate = "X".charCodeAt(0);

let hiddenFromDueReads: string | undefined;

/** Makes the due query omit a verified user that every other query returns. */
export const hideFromDueReads = (email: string) =>
  Effect.acquireRelease(
    Effect.sync(() => {
      hiddenFromDueReads = email;
    }),
    () =>
      Effect.sync(() => {
        hiddenFromDueReads = undefined;
      }),
  );

const setVerified = (database: PGlite, verified: boolean) =>
  database.query("update users set email_verified = $1 where email = $2", [
    verified,
    hiddenFromDueReads,
  ]);

/** Serves an in-memory Postgres over a socket, so the real driver is used. */
const databaseUrl = Effect.acquireRelease(
  Effect.promise(async () => {
    const database = new PGlite();
    for (const file of readdirSync(migrations).sort()) {
      if (file.endsWith(".sql")) {
        await database.exec(readFileSync(new URL(file, migrations), "utf8"));
      }
    }

    const server = createServer((socket) => {
      let pending = Promise.resolve();
      const dueStatements: Buffer[] = [];
      socket.on("data", (message) => {
        // PGlite has one session, which must outlive each client connection.
        if (message[0] === terminate) return;
        pending = pending.then(async () => {
          // Later runs of a prepared statement send its name without its SQL.
          if (message.includes('"f0"."timezone" = $')) {
            dueStatements.push(message.subarray(5, message.indexOf(0, 5)));
          }
          const isDueRead =
            hiddenFromDueReads !== undefined &&
            dueStatements.some((name) => message.includes(name));

          if (isDueRead) await setVerified(database, false);
          const response = await database.execProtocolRaw(message);
          if (isDueRead) await setVerified(database, true);

          socket.write(response);
        });
      });
      socket.on("error", () => socket.destroy());
    });
    await new Promise<void>((resolve) =>
      server.listen(0, "127.0.0.1", resolve),
    );

    return { database, server };
  }),
  ({ database, server }) =>
    Effect.promise(async () => {
      server.close();
      await database.close();
    }),
).pipe(
  Effect.map(({ server }) => {
    const address = server.address();
    if (address === null || typeof address === "string") {
      throw new Error("Expected a TCP address");
    }

    return Redacted.make(
      `postgresql://postgres:password@127.0.0.1:${address.port.toString()}/postgres`,
    );
  }),
);

const DatabaseLayer = Layer.unwrap(
  Effect.map(databaseUrl, (url) => createDatabaseLayer(Effect.succeed(url))),
);
/** Real subscriptions over an empty, migrated in-memory Postgres. */
export const SubscriptionsLayerPostgres = SubscriptionsLayer.pipe(
  Layer.provide(IdLayer),
  Layer.provide(SecureRandom.layerWebCrypto),
  Layer.provideMerge(DatabaseLayer),
);
