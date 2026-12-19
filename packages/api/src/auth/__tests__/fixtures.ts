import { Stage } from "alchemy";
import { exactOptional } from "@dtpt/core/lib/utils";
import * as Cloudflare from "@alchemy.run/cloudflare";
import { Id } from "@dtpt/core/lib/id/service";
import {
  sendConfirmationCode,
  sendConfirmationLink,
} from "@dtpt/core/modules/email/transactional/confirmation";
import {
  sendSignInCode,
  sendSignInLink,
} from "@dtpt/core/modules/email/transactional/sign-in";
import { readFile } from "node:fs/promises";
import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import { ConfigProvider, Effect, Layer } from "effect";
import { afterAll, beforeAll, vi } from "vitest";

import { makeAuthInstance } from "../auth.js";

// Keep the production auth/adapter configuration; replace only the DB driver.
const storage = vi.hoisted<{ current?: PGlite }>(() => ({}));
vi.mock("drizzle-orm/node-postgres", () => ({
  drizzle: () => {
    if (!storage.current) throw new Error("Missing test database");
    return drizzle({ client: storage.current });
  },
}));
vi.mock("@dtpt/core/modules/email/transactional/confirmation", () => ({
  sendConfirmationLink: vi.fn(() => Effect.void),
  sendConfirmationCode: vi.fn(() => Effect.void),
}));
vi.mock("@dtpt/core/modules/email/transactional/sign-in", () => ({
  sendSignInLink: vi.fn(() => Effect.void),
  sendSignInCode: vi.fn(() => Effect.void),
}));

beforeAll(async () => {
  const database = new PGlite();
  storage.current = database;
  await database.exec(
    await readFile(
      new URL(
        "../../../../data/migrations/postgres/0001_initial.sql",
        import.meta.url,
      ),
      "utf8",
    ),
  );
  await database.exec(
    await readFile(
      new URL(
        "../../../../data/migrations/postgres/0004_better_auth.sql",
        import.meta.url,
      ),
      "utf8",
    ),
  );
});

afterAll(async () => {
  await storage.current?.close();
  delete storage.current;
});

let client = 0;

export type AuthFixtureOptions = {
  readonly stage?: string;
  readonly env?: Record<string, string | undefined>;
};

export const mockWorkerExecutionContext = (pending: Promise<unknown>[]) =>
  Layer.mock(Cloudflare.WorkerExecutionContext, {
    exports: {},
    cache: { purge: () => Effect.die("Cache is not used by auth") },
    raw: {
      waitUntil: (promise) => {
        pending.push(promise);
      },
      passThroughOnException: () => undefined,
      exports: {},
      props: {},
      mapVirtualHost: () => {
        throw new Error("Virtual hosts are not used by auth");
      },
      abort: () => {
        throw new Error("Unexpected auth request abort");
      },
      get tracing(): never {
        throw new Error("Tracing is not used by auth");
      },
    },
  });

export const makeAuthFixture = async (options?: AuthFixtureOptions) => {
  const database = storage.current;
  if (!database) throw new Error("Missing test database");
  // Per-test PGlite WASM heaps accumulate before GC. Reuse one per file while
  // resetting persisted state for every fixture.
  await database.exec(`TRUNCATE users, subjects, events, auth_verifications CASCADE;
    INSERT INTO users (id, email, timezone, unsubscribe_token)
    VALUES ('existing-notification-user', 'user@example.com', 'America/New_York', 'existing-unsubscribe-token')`);
  const rows = async (
    table: "users" | "auth_sessions" | "auth_verifications",
  ) =>
    (await database.query<Record<string, unknown>>(`SELECT * FROM ${table}`))
      .rows;
  const confirmation = vi.mocked(sendConfirmationLink).mockReset();
  confirmation.mockImplementation(() => Effect.void);
  const signIn = vi.mocked(sendSignInLink).mockReset();
  signIn.mockImplementation(() => Effect.void);
  const signInCode = vi.mocked(sendSignInCode).mockReset();
  signInCode.mockImplementation(() => Effect.void);
  const confirmationCode = vi.mocked(sendConfirmationCode).mockReset();
  confirmationCode.mockImplementation(() => Effect.void);
  const pending: Promise<unknown>[] = [];
  const layer = Layer.mergeAll(
    ConfigProvider.layer(
      ConfigProvider.fromEnv({
        env: {
          BETTER_AUTH_SECRET:
            "test-secret-that-is-at-least-thirty-two-characters",
          VITE_API_URL_BASE: "https://api.example.com",
          VITE_WEB_URL_BASE: "https://www.example.com",
          ...options?.env,
        },
      }),
    ),
    Layer.succeed(Stage, options?.stage ?? "production"),
    Layer.mock(Id, {}),
    mockWorkerExecutionContext(pending),
  );
  const makeAuth = () =>
    Effect.runPromise(
      makeAuthInstance("postgres://user:password@localhost:5432/database").pipe(
        Effect.provide(layer),
        Effect.scoped,
      ),
    );
  const auth = await makeAuth();
  const ip = `192.0.2.${String(++client)}`;
  const request = (
    path: string,
    body?: unknown,
    origin = "https://www.example.com",
  ) =>
    new Request(`https://api.example.com/api/auth${path}`, {
      method: body === undefined ? "GET" : "POST",
      headers: {
        "content-type": "application/json",
        "cf-connecting-ip": ip,
        origin,
      },
      ...exactOptional(body, (body) => ({ body: JSON.stringify(body) })),
    });

  return {
    layer,
    auth,
    makeAuth,
    database,
    rows,
    sendConfirmationLink: confirmation,
    sendSignInLink: signIn,
    sendSignInCode: signInCode,
    sendConfirmationCode: confirmationCode,
    pending,
    request,
  };
};
