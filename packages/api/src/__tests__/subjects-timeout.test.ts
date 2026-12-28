import { createServer, type Socket } from "node:net";

import { createDatabaseLayer } from "@dtpt/core/lib/database/service";
import { Events } from "@dtpt/core/modules/events/service";
import { SubjectsLayer } from "@dtpt/core/modules/subjects/service";
import { Subscriptions } from "@dtpt/core/modules/subscriptions/service";
import { Users } from "@dtpt/core/modules/users/service";
import { Platform } from "alchemy/Http";
import { RuntimeContext } from "alchemy/RuntimeContext";
import { Context, Effect, Layer, Redacted } from "effect";
import { HttpRouter } from "effect/http";
import { afterEach, expect, it, onTestFinished, vi } from "vitest";

import { makeAuthFixture } from "../auth/__tests__/fixtures.js";
import { Auth } from "../auth/auth.js";
import { HttpApiLayer } from "../index.js";
import { RateLimiter } from "../rate-limit/service.js";

// AuthenticationOk, then ReadyForQuery (idle).
const handshake = Buffer.from("520000000800000000" + "5a0000000549", "hex");

afterEach(() => {
  vi.useRealTimers();
});

it("fails the catalog request when the database never answers", async () => {
  const sockets = new Set<Socket>();
  let queried = false;
  const server = createServer((socket) => {
    sockets.add(socket);
    socket.on("error", () => undefined);
    socket.once("data", () => {
      socket.write(handshake);
      socket.once("data", () => {
        queried = true;
      });
    });
  });
  await new Promise<void>((resolve) => {
    server.listen(0, "127.0.0.1", resolve);
  });
  onTestFinished(() => {
    for (const socket of sockets) socket.destroy();
    server.close();
  });
  const address = server.address();
  if (address === null || typeof address === "string")
    throw new Error("Missing server port");

  const url = `postgres://user:password@127.0.0.1:${String(address.port)}/x`;
  const DatabaseLayer = createDatabaseLayer(Effect.succeed(Redacted.make(url)));
  const fixture = await makeAuthFixture();
  const web = HttpRouter.toWebHandler(
    HttpApiLayer.pipe(
      Layer.provide([
        SubjectsLayer.pipe(Layer.provideMerge(DatabaseLayer)),
        Layer.succeed(Auth, fixture.auth),
        Layer.mock(Users, {}),
        Layer.mock(Subscriptions, {}),
        Layer.mock(Events, {}),
        Layer.mock(RateLimiter, {}),
        Platform,
      ]),
      Layer.provide(fixture.layer),
    ),
  );
  onTestFinished(web.dispose);

  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
  const response = web.handler(
    new Request("https://api.example.com/api/subjects"),
    Context.make(RuntimeContext, {
      Type: "test",
      id: "test",
      env: {},
      get: () => Effect.die("Unexpected binding lookup"),
      set: () => Effect.die("Unexpected binding write"),
    }),
  );
  await vi.waitUntil(() => queried, { interval: 5 });

  // The driver spends up to five more seconds cancelling the query.
  await vi.advanceTimersByTimeAsync(10_000);
  expect((await response).status).toBe(500);
  expect((await response).headers.get("cache-control")).toBe("no-store");
});
