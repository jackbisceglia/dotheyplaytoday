import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createContext, runInContext } from "node:vm";

import { createBuilder } from "vite";
import type { Plugin } from "vite";
import { afterAll, beforeAll, expect, it, vi } from "vitest";

import type { SubjectsResult } from "../lib/subjects.js";

const root = fileURLToPath(new URL("../..", import.meta.url));

let out: string;
let render: (path: string) => Promise<string>;

const apiResponse = vi.fn(() => Response.json([]));

/** Lets the Worker bundle run in Node, with `apiResponse` as the API. */
const runInNode: Plugin = {
  name: "test:run-in-node",
  enforce: "pre",
  load: (id) =>
    id.endsWith("/src/lib/cloudflare-http-client.ts")
      ? `import { HttpClient, HttpClientResponse } from "effect/http";
         import { Effect } from "effect";
         export const CloudflareBindingHttpClient = HttpClient.make((request) =>
           Effect.sync(() => HttpClientResponse.fromWeb(request, globalThis.apiResponse())));`
      : undefined,
  configEnvironment: (name) => ({
    build: { outDir: join(out, name) },
    ...(name === "ssr" && {
      resolve: {
        noExternal: true,
        conditions: ["workerd", "worker", "module", "import", "default"],
      },
    }),
  }),
};

beforeAll(async () => {
  out = await mkdtemp(join(tmpdir(), "dtpt-web-build-"));
  vi.stubEnv("ALCHEMY_CLOUDFLARE_VITE_INJECTED", "1");
  vi.stubEnv("NODE_ENV", "production");
  vi.stubEnv("VITE_API_URL_BASE", "http://api.test");
  vi.stubGlobal("apiResponse", apiResponse);

  const builder = await createBuilder({
    root,
    configFile: join(root, "vite.config.ts"),
    logLevel: "error",
    // Without this the server build reads the manifest in web/dist, not `out`.
    builder: { sharedConfigBuild: true },
    plugins: [runInNode],
  });
  await builder.buildApp();

  // lint(anti-slop/require-safety-comment-for-type-assertion): Solid's build
  // exports handleRequest from the server entry.
  const server = (await import(
    pathToFileURL(join(out, "ssr/server.js")).href
  )) as { handleRequest: (request: Request) => Promise<Response> };
  render = async (path) => {
    const url = new URL(path, "http://web.test");
    const response = await server.handleRequest(new Request(url));
    return response.text();
  };
}, 60_000);

afterAll(async () => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  await rm(out, { recursive: true, force: true });
});

/** Runs the page's inline scripts and returns the catalog hydration reads. */
const readHydratedCatalog = (html: string): Promise<SubjectsResult> => {
  const context = createContext({
    document: { addEventListener: vi.fn(), getElementById: () => null },
  });
  runInContext("var self = globalThis, window = globalThis;", context);
  for (const [, script = ""] of html.matchAll(/<script>(.*?)<\/script>/gs)) {
    runInContext(script, context);
  }
  // lint(anti-slop/require-safety-comment-for-type-assertion): getSubjects
  // serializes its result under this key.
  return runInContext(
    `_$HY.r["subjects[]"]`,
    context,
  ) as Promise<SubjectsResult>;
};

// A failure that hydrates as anything else renders the signup form over the
// server's error markup, which halts Solid and kills "Try again".
it("hands the browser a failed catalog as a failure", async () => {
  expect(await readHydratedCatalog(await render("/"))).toHaveLength(0);

  vi.spyOn(console, "error").mockImplementation(() => undefined);
  apiResponse.mockImplementation(() => new Response(null, { status: 500 }));
  const html = await render("/");

  expect(html).toContain("We couldn't load the team list.");
  expect(await readHydratedCatalog(html)).toBeNull();
});
