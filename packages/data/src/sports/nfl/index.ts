import { SportsCatalogSeedEncoded } from "../../schema/sports.js";
import { events } from "./events.js";
import { subjects } from "./subjects.js";

export const nflCollection = SportsCatalogSeedEncoded.make({
  id: "sports.nfl",
  revision: "2026-12-02.1",
  subjects,
  events,
});
