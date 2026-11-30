import "server-only";

import { env } from "cloudflare:workers";
import {
  fromCloudflareFetcher,
  toHttpClient,
} from "@alchemy.run/cloudflare/Bridge";

export const CloudflareBindingHttpClient = toHttpClient(
  fromCloudflareFetcher(env.API),
);
