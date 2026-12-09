import { SportsCatalogSeedEncoded } from "../../schema/sports.js";
import { events } from "./events.js";
import { subjects } from "./subjects.js";

export const ncaamCollection = SportsCatalogSeedEncoded.make({
  id: "sports.ncaam",
  revision: "2026-12-09.1",
  subjects,
  events,
});
