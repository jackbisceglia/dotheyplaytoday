import { Api } from "@dtpt/core/contracts/api";
import { ApiUrl } from "@dtpt/core/lib/config/api";
import { Effect, Layer } from "effect";
import { FetchHttpClient, HttpClient } from "effect/http";
import { HttpApiClient } from "effect/http-api";

export const BrowserHttpClient = FetchHttpClient.layer.pipe(
  Layer.provide(
    Layer.succeed(FetchHttpClient.RequestInit, { credentials: "include" }),
  ),
);

export const apiClient = Effect.gen(function* () {
  const baseUrl = yield* ApiUrl;
  const httpClient = yield* HttpClient.HttpClient;
  return yield* HttpApiClient.makeWith(Api, { baseUrl, httpClient });
});

export function withApiClient<A, E, R>(
  useClient: (
    client: Effect.Success<typeof apiClient>,
  ) => Effect.Effect<A, E, R>,
) {
  return Effect.flatMap(apiClient, useClient).pipe(
    Effect.timeout("10 seconds"),
  );
}
