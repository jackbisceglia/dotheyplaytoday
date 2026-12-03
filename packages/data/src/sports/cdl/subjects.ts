import type { SportsSeedEncoded } from "../../schema/sports.js";
import { getTeamFeedIds } from "./events.js";

// Keep the subject ID suffix stable when a franchise changes its branding.
// prettier-ignore
const Teams = [
  ["901", "CAR", "Carolina", "Royal Ravens", "Carolina Royal Ravens", "carolina-royal-ravens"],
  ["902", "C9NY", "New York", "Cloud9", "Cloud9 New York", "cloud9-new-york"],
  ["903", "VGS", "Vegas", "FaZe", "FaZe Vegas", "faze-vegas"],
  ["904", "HOU", "Houston", "Empire", "Houston Empire", "houston-empire"],
  ["905", "LAT", "Los Angeles", "Thieves", "Los Angeles Thieves", "los-angeles-thieves"],
  ["906", "BOS", "Boston", "M80", "M80 Boston", "m80-boston"],
  ["907", "MIA", "Miami", "Heretics", "Miami Heretics", "miami-heretics"],
  ["908", "TX", "Texas", "OpTic", "OpTic Texas", "optic-texas"],
  ["909", "PAR", "Paris", "Gentle Mates", "Paris Gentle Mates", "paris-gentle-mates"],
  ["910", "RYD", "Riyadh", "Falcons", "Riyadh Falcons", "riyadh-falcons"],
  ["911", "TOR", "Toronto", "KOI", "Toronto KOI", "toronto-koi"],
  ["912", "VAN", "Vancouver", "Surge", "Vancouver Surge", "vancouver-surge"],
] as const;

export const subjects: SportsSeedEncoded["subjects"] = Teams.map(
  ([idSuffix, abbreviation, location, name, display, slug]) => ({
    id: `00000000-0000-4000-8000-000000000${idSuffix}`,
    _tag: "sports_team",
    details: {
      _tag: "sports_team",
      league: { id: "cdl", conferenceId: "league" },
      abbreviation,
      location,
      name,
      display,
      slug,
    },
    feedIds: getTeamFeedIds(display),
  }),
);
