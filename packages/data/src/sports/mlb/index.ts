import { SportsCatalogSeedEncoded } from "../../schema/sports.js";
import { events } from "./events.js";
import { subjects } from "./subjects.js";

export const mlbCollection = SportsCatalogSeedEncoded.make({
  id: "sports.mlb",
  revision: "2026-10-29.1",
  subjects,
  events,
});
