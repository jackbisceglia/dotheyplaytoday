import { query } from "@solidjs/router";

import { withApiClient } from "../api.js";

// Like preferences, private schedule data is read and preloaded client-side,
// a block of weeks at a time: this week's with the page, each later one, named
// by its first week, in the background.
export const getEvents = query(
  (week: string | undefined) =>
    withApiClient((api) => api.events.list({ query: { week } })),
  "user-events",
);
