import "server-only";

import { env } from "cloudflare:workers";
import {
  fromCloudflareFetcher,
  toHttpClient,
} from "@alchemy.run/cloudflare/Fetcher";

export const CloudflareBindingHttpClient = toHttpClient(
  fromCloudflareFetcher(env.API),
);
