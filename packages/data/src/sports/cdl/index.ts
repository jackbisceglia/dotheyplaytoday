import { SportsCatalogSeedEncoded } from "../../schema/sports.js";
import { events } from "./events.js";
import { subjects } from "./subjects.js";

export const cdlCollection = SportsCatalogSeedEncoded.make({
  id: "sports.cdl",
  revision: "2026-12-12.1",
  subjects,
  events,
});
