import { Api } from "@dtpt/core/contracts/api";
import { HttpApiBuilder } from "effect/http-api";
import { Effect } from "effect";

export const PingGroupLayer = HttpApiBuilder.group(Api, "ping", (handlers) =>
  handlers.handle(
    "get",
    Effect.fn("PingHttpApi.get")(function* () {
      return yield* Effect.succeed({
        ok: true as const,
        service: "api" as const,
      });
    }),
  ),
);
