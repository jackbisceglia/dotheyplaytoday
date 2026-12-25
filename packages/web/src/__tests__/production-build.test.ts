import { mkdtemp, readdir, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import { createBuilder } from "vite";
import type { Plugin } from "vite";
import { afterAll, beforeAll, expect, it, vi } from "vitest";

const root = fileURLToPath(new URL("../..", import.meta.url));

let out: string;
let html: string;

/** Lets the Worker bundle run in Node, with an API that has no catalog. */
const runInNode: Plugin = {
  name: "test:run-in-node",
  enforce: "pre",
  load: (id) =>
    id.endsWith("/src/lib/cloudflare-http-client.ts")
      ? `import { HttpClient, HttpClientResponse } from "effect/http";
         import { Effect } from "effect";
         export const CloudflareBindingHttpClient = HttpClient.make((request) =>
           Effect.succeed(HttpClientResponse.fromWeb(request, Response.json([]))));`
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
  const response = await server.handleRequest(new Request("http://web.test/"));
  html = await response.text();
}, 60_000);

afterAll(async () => {
  vi.unstubAllEnvs();
  await rm(out, { recursive: true, force: true });
});

// The entry hydrates the whole document, so a script that runs before the
// shell is parsed leaves a page that looks fine and ignores every click.
// Immutable caching below makes an early script more likely, so it depends on
// this holding.
it("loads the client entry only after the whole shell", async () => {
  const shell = html.slice(0, html.indexOf("</html>"));
  const scripts = shell.match(/<script[^>]*\ssrc=[^>]*>/g);
  expect(scripts).toHaveLength(1);

  const src = /src="\/assets\/([^"]+)"/.exec(scripts?.[0] ?? "")?.[1];
  expect(await readdir(join(out, "client/assets"))).toContain(src);
  expect(shell).toMatch(
    /<\/footer>(<!--[^>]*-->)*<script[^>]*\ssrc=[^>]*><\/script><\/body>$/,
  );
});

it("caches only content-hashed files as immutable", async () => {
  const rules = (await readFile(join(out, "client/_headers"), "utf8"))
    .split("\n")
    .filter((line) => line && !line.startsWith("#"));
  expect(rules).toEqual([
    "/assets/*",
    "  Cache-Control: public, max-age=31536000, immutable",
  ]);

  const assets = await readdir(join(out, "client/assets"));
  expect(assets).not.toHaveLength(0);
  expect(assets.filter((name) => !/-[\w-]{8}\.\w+$/.test(name))).toEqual([]);
});
