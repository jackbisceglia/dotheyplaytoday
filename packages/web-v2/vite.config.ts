import cloudflare from "@alchemy.run/cloudflare-runtime/vite";
import { readFile, unlink } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import type { Plugin, ViteDevServer } from "vite";

const injected = process.env.ALCHEMY_CLOUDFLARE_VITE_INJECTED === "1";
const index = fileURLToPath(new URL("./index.html", import.meta.url));
const builtIndex = fileURLToPath(
  new URL("./dist/client/index.html", import.meta.url),
);

function standaloneCloudflare() {
  if (injected) return null;
  return cloudflare({
    compatibilityDate: "2026-06-02",
    compatibilityFlags: ["nodejs_compat"],
    worker: {
      name: "dtpt-web-v2-local",
      bindings: [],
      assets: { runWorkerFirst: ["/", "/index", "/index.html"] },
    },
  });
}

function documentShell(): Plugin {
  const id = "virtual:dtpt/document-shell";
  let server: ViteDevServer | undefined;
  return {
    name: "dtpt:document-shell",
    configureServer(devServer) {
      server = devServer;
    },
    resolveId(source) {
      if (source === id) return "\0" + id;
      return undefined;
    },
    async load(source) {
      if (source !== "\0" + id) return undefined;
      this.addWatchFile(index);
      const html = server
        ? await server.transformIndexHtml("/", await readFile(index, "utf8"))
        : await readFile(builtIndex, "utf8");
      return `export default ${JSON.stringify(html)}`;
    },
  };
}

function verifyProductionUi(): Plugin {
  return {
    name: "dtpt:verify-production-ui",
    apply: "build",
    applyToEnvironment: ({ name }) => name === "client" || name === "ssr",
    async buildStart() {
      const importer = fileURLToPath(import.meta.resolve("effect/ui"));
      for (const [source, suffix] of [
        ["#ui/dev", "/ui/internal/devOff.js"],
        ["#ui/hot", "/ui/html/internal/hotOff.js"],
      ] as const) {
        const resolved = await this.resolve(source, importer);
        if (!resolved?.id.endsWith(suffix)) {
          this.error(
            `${this.environment.name} resolved ${source} to ${resolved?.id ?? "unresolved"}, expected ${suffix}`,
          );
        }
      }
    },
  };
}

export default defineConfig(({ command }) => ({
  publicDir: "../web/public",
  appType: "custom",
  envDir: injected ? false : "../..",
  define: {
    __DTPT_STANDALONE_DEV__: JSON.stringify(command === "serve" && !injected),
  },
  environments: {
    client: { build: { rolldownOptions: { input: index } } },
    ssr: {
      build: { rolldownOptions: { input: { index: "./src/entry.server.ts" } } },
    },
  },
  builder: {
    async buildApp(builder) {
      const { client, ssr } = builder.environments;
      if (!client || !ssr)
        throw new Error("Expected client and ssr build environments");
      await builder.build(client);
      await builder.build(ssr);
      await unlink(builtIndex);
    },
  },
  plugins: [
    standaloneCloudflare(),
    documentShell(),
    verifyProductionUi(),
    {
      name: "dtpt:disable-ssr-dependency-discovery",
      enforce: "post",
      configEnvironment(name) {
        if (name === "ssr") return { optimizeDeps: { noDiscovery: true } };
        return undefined;
      },
    },
  ],
}));
