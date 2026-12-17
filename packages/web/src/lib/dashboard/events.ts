import { query } from "@solidjs/router";

import { withApiClient } from "../api.js";

// The schedule loads its weeks in blocks: the first with the page, each next
// one in the background.
export const scheduleBlockWeeks = 4;

// Like preferences, private schedule data is read and preloaded client-side.
export const getEvents = query(
  (block: number) =>
    withApiClient((api) =>
      api.events.list({
        query: { week: block * scheduleBlockWeeks, weeks: scheduleBlockWeeks },
      }),
    ),
  "user-events",
);
