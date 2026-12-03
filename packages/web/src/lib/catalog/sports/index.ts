import type { Subject } from "@dtpt/core/modules/subjects/schema";
import type { SportTeamSubject } from "@dtpt/core/modules/subjects/variants/sport.schema";
import { Match, Predicate } from "effect";

import { getCdlLogo } from "./cdl.js";
import { getMlbLogo } from "./mlb.js";
import { getNbaLogo } from "./nba.js";
import { getNcaafLogo } from "./ncaaf.js";
import { getNcaamLogo } from "./ncaam.js";
import { getNflLogo } from "./nfl.js";
import { getNhlLogo } from "./nhl.js";

type League = {
  readonly id: SportTeamSubject["league"]["id"];
  readonly label: string;
};

export const leagues = [
  { id: "nba", label: "NBA" },
  { id: "nfl", label: "NFL" },
  { id: "mlb", label: "MLB" },
  { id: "nhl", label: "NHL" },
  { id: "ncaam", label: "NCAAM" },
  { id: "ncaaf", label: "NCAAF" },
] as const satisfies readonly League[];

export const getSportsLogo = (details: SportTeamSubject) =>
  Match.value(details.league.id).pipe(
    Match.when("nba", () => getNbaLogo(details.abbreviation)),
    Match.when("nfl", () => getNflLogo(details.abbreviation)),
    Match.when("mlb", () => getMlbLogo(details.abbreviation)),
    Match.when("nhl", () => getNhlLogo(details.abbreviation)),
    Match.when("ncaaf", () => getNcaafLogo(details.abbreviation)),
    Match.when("ncaam", () => getNcaamLogo(details.abbreviation)),
    Match.when("cdl", () => getCdlLogo(details.abbreviation)),
    Match.exhaustive,
  );

export type SportsSubject = Subject & { readonly details: SportTeamSubject };

export const isSportsSubject = (subject: Subject): subject is SportsSubject =>
  Predicate.isTagged(subject.details, "sports_team");

export const getTeams = (subjects: readonly Subject[]) =>
  subjects
    .filter(isSportsSubject)
    .toSorted((a, b) => a.details.display.localeCompare(b.details.display));
