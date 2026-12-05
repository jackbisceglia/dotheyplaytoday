import { EventsResponse } from "@dtpt/core/contracts/events";
import { Effect, Schema } from "effect";
import { Command, Query } from "effect/ui";

import { withApiClient } from "../api.js";

export class GetEvents extends Query.Service<GetEvents>()("GetEvents", {
  success: EventsResponse,
  error: Schema.Literal("EventsLoadFailed"),
  staleTime: "30 seconds",
  idleTimeToLive: 0,
}) {
  static readonly layer = this.toLayer(() =>
    withApiClient((api) => api.events.list()).pipe(
      Effect.mapError(() => "EventsLoadFailed" as const),
    ),
  );
}

export class RetryEvents extends Command.Service<RetryEvents>()("RetryEvents", {
  success: Schema.Void,
  invalidates: () => [GetEvents],
}) {
  static readonly layer = this.toLayer(() => Effect.void);
}
