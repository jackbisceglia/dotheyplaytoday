import { MmaCatalogSeedEncoded } from "../../schema/mma.js";
import { events } from "./events.js";
import { subjects } from "./subjects.js";

export const ufcCollection = MmaCatalogSeedEncoded.make({
  id: "mma.ufc",
  revision: "2026-12-07.1",
  subjects,
  events,
});
