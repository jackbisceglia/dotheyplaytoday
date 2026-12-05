import { SubscriptionsResponse } from "@dtpt/core/contracts/subscription";
import { UserResponse } from "@dtpt/core/contracts/user";
import { Effect, Schema } from "effect";
import { Command, Query } from "effect/ui";

import { withApiClient } from "../api.js";

export const PreferencesResponse = Schema.Struct({
  user: UserResponse,
  subscriptions: SubscriptionsResponse,
});
export type PreferencesResponse = typeof PreferencesResponse.Type;

export class GetPreferences extends Query.Service<GetPreferences>()(
  "GetPreferences",
  {
    success: PreferencesResponse,
    error: Schema.Literal("PreferencesLoadFailed"),
    staleTime: "30 seconds",
    idleTimeToLive: 0,
  },
) {
  static readonly layer = this.toLayer(() =>
    withApiClient((api) =>
      Effect.all(
        { user: api.user.get(), subscriptions: api.subscription.list() },
        { concurrency: "unbounded" },
      ),
    ).pipe(Effect.mapError(() => "PreferencesLoadFailed" as const)),
  );
}

export class RetryPreferences extends Command.Service<RetryPreferences>()(
  "RetryPreferences",
  {
    success: Schema.Void,
    invalidates: () => [GetPreferences],
  },
) {
  static readonly layer = this.toLayer(() => Effect.void);
}
