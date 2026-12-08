import { SportsCatalogSeedEncoded } from "../../schema/sports.js";
import { events } from "./events.js";
import { subjects } from "./subjects.js";

export const ncaafCollection = SportsCatalogSeedEncoded.make({
  id: "sports.ncaaf",
  revision: "2026-12-07.1",
  subjects,
  events,
});
