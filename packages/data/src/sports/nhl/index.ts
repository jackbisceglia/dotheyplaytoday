import { SportsCatalogSeedEncoded } from "../../schema/sports.js";
import { events } from "./events.js";
import { subjects } from "./subjects.js";

export const nhlCollection = SportsCatalogSeedEncoded.make({
  id: "sports.nhl",
  revision: "2026-10-15.1",
  subjects,
  events,
});
