import { Schema } from "effect";
import { HttpApiEndpoint, HttpApiError, HttpApiGroup } from "effect/http-api";

import { SubscriptionWithEvents } from "../modules/subscriptions/schema.js";

export const EventsResponse = Schema.Array(SubscriptionWithEvents);
export type EventsResponse = typeof EventsResponse.Type;

// A block of this many local weeks, from this one or from the local date
// `week` names. Dates keep a block where the client counted it, even once the
// user's week rolls over.
export const EventsBlockWeeks = 4;

export const EventsQuery = Schema.Struct({
  week: Schema.optional(
    Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/)),
  ),
});

export const EventsGroup = HttpApiGroup.make("events").add(
  HttpApiEndpoint.get("list", "/events", {
    query: EventsQuery,
    success: EventsResponse,
    error: [HttpApiError.Unauthorized, HttpApiError.InternalServerError],
  }),
);
