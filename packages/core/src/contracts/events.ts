import { Schema } from "effect";
import { HttpApiEndpoint, HttpApiError, HttpApiGroup } from "effect/http-api";

import { SubscriptionWithEvents } from "../modules/subscriptions/schema.js";

export const EventsResponse = Schema.Array(SubscriptionWithEvents);
export type EventsResponse = typeof EventsResponse.Type;

// Without `week`, the next fourteen local days; with it, `weeks` local weeks
// starting `week` weeks after the current one.
export const EventsQuery = Schema.Struct({
  week: Schema.optional(
    Schema.Int.check(Schema.isBetween({ minimum: 0, maximum: 52 })),
  ),
  weeks: Schema.optional(
    Schema.Int.check(Schema.isBetween({ minimum: 1, maximum: 4 })),
  ),
});

export const EventsGroup = HttpApiGroup.make("events").add(
  HttpApiEndpoint.get("list", "/events", {
    query: EventsQuery,
    success: EventsResponse,
    error: [HttpApiError.Unauthorized, HttpApiError.InternalServerError],
  }),
);
