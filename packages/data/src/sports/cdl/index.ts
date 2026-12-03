import { SportsSeedEncoded } from "../../schema/sports.js";
import { events } from "./events.js";
import { subjects } from "./subjects.js";

export const cdlCollection = SportsSeedEncoded.make({
  id: "sports.cdl",
  subjects,
  events,
});
