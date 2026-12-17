import { EventsBlockWeeks } from "@dtpt/core/contracts/events";
import { query } from "@solidjs/router";

import { withApiClient } from "../api.js";

// Like preferences, private schedule data is read and preloaded client-side,
// a block of weeks at a time: the first with the page, each next one in the
// background.
export const getEvents = query(
  (block: number) =>
    withApiClient((api) =>
      api.events.list({ query: { week: block * EventsBlockWeeks } }),
    ),
  "user-events",
);
