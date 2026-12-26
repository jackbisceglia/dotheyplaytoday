import { createServer, type Socket } from "node:net";

import { Id } from "@dtpt/core/lib/id/service";
import { Stage } from "alchemy";
import { makeSignature } from "better-auth/crypto";
import { ConfigProvider, Effect, Layer } from "effect";
import { afterEach, describe, expect, it, onTestFinished, vi } from "vitest";

import { makeAuthInstance } from "../auth.js";
import { mockWorkerExecutionContext } from "./fixtures.js";

// The shared fixture swaps in PGlite; these tests need the real pg.Pool.
vi.unmock("drizzle-orm/node-postgres");

const secret = "test-secret-that-is-at-least-thirty-two-characters";
// AuthenticationOk, then ReadyForQuery (idle).
const handshake = Buffer.from("520000000800000000" + "5a0000000549", "hex");

const listen = async (onData: (socket: Socket, chunk: number) => void) => {
  const sockets = new Set<Socket>();
  const server = createServer((socket) => {
    let chunk = 0;
    sockets.add(socket);
    socket.on("error", () => undefined);
    socket.on("close", () => sockets.delete(socket));
    socket.on("data", () => {
      onData(socket, chunk++);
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
  return { port: address.port, sockets };
};

const getSession = async (port: number) => {
  const cookie = `__Secure-better-auth.session_token=${encodeURIComponent(
    `token.${await makeSignature("token", secret)}`,
  )}`;
  return Effect.runPromise(
    makeAuthInstance(
      `postgres://user:password@127.0.0.1:${String(port)}/x`,
    ).pipe(
      Effect.flatMap((auth) =>
        auth.use((client) =>
          client.api.getSession({ headers: new Headers({ cookie }) }),
        ),
      ),
      Effect.flip,
      Effect.scoped,
      Effect.provide(
        Layer.mergeAll(
          ConfigProvider.layer(
            ConfigProvider.fromEnv({
              env: {
                BETTER_AUTH_SECRET: secret,
                VITE_API_URL_BASE: "https://api.example.com",
                VITE_WEB_URL_BASE: "https://www.example.com",
              },
            }),
          ),
          Layer.succeed(Stage, "production"),
          Layer.mock(Id, {}),
          mockWorkerExecutionContext([]),
        ),
      ),
    ),
  );
};

describe("unresponsive database", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it.each([
    ["never completes the connection", 0],
    ["never answers a query", 1],
  ])("fails and closes the socket when it %s", async (_, silentFrom) => {
    let silent = false;
    const { port, sockets } = await listen((socket, chunk) => {
      if (chunk < silentFrom) socket.write(handshake);
      else silent = true;
    });
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
    const result = getSession(port);
    await vi.waitUntil(() => silent, { interval: 5 });

    await vi.advanceTimersByTimeAsync(5000);
    expect((await result)._tag).toBe("AuthRequestError");
    vi.useRealTimers();
    await vi.waitFor(() => {
      expect(sockets.size).toBe(0);
    });
  });
});
