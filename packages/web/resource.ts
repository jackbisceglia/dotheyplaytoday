import ApiWorker from "@dtpt/api/worker";
import { getManagedServiceDomain } from "@dtpt/core/lib/alchemy/domain";
import { exactOptional } from "@dtpt/core/lib/utils";
import { Stage } from "alchemy";
import * as Cloudflare from "@alchemy.run/cloudflare";
import { Effect } from "effect";
import { fileURLToPath } from "node:url";

const getWebDomain = (stage: string) => getManagedServiceDomain("web", stage);

export default class Web extends Cloudflare.Website.Vite<Web>()(
  "Web",
  Effect.gen(function* () {
    const stage = yield* Stage;
    const apiWorker = yield* ApiWorker;
    const domain = getWebDomain(stage);

    return {
      name: `dotheyplaytoday-web-${stage}`,
      rootDir: fileURLToPath(new URL(".", import.meta.url)),
      compatibility: {
        date: "2026-06-02",
        flags: ["nodejs_compat"],
      },
      dev: { port: 4321, strictPort: true },
      ...exactOptional(domain, (domain) => ({ domain })),
      env: {
        API: apiWorker,
        VITE_API_URL_BASE: apiWorker.url.as<string>(),
      },
    };
  }),
) {}

/** Late-binds Web's resolved public URL without creating a props-level cycle. */
export const bindWebUrl = (worker: Cloudflare.Worker, web: Cloudflare.Worker) =>
  worker.bind("WebUrl", {
    bindings: [
      {
        type: "plain_text",
        name: "VITE_WEB_URL_BASE",
        text: web.url.as<string>(),
      },
    ],
  });
