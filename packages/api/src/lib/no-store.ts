import { Effect } from "effect";
import { HttpEffect, HttpServerResponse } from "effect/http";

export const withNoStoreResponse = HttpEffect.withPreResponseHandler(
  (_request, response) =>
    Effect.succeed(
      HttpServerResponse.setHeader(response, "cache-control", "no-store"),
    ),
);
