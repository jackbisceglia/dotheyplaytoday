import { SportsCatalogSeedEncoded } from "../../schema/sports.js";
import { events } from "./events.js";
import { subjects } from "./subjects.js";

export const nbaCollection = SportsCatalogSeedEncoded.make({
  id: "sports.nba",
  revision: "2026-12-06.1",
  subjects,
  events,
});
