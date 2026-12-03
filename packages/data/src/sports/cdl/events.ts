import { exactOptional } from "@dtpt/core/lib/utils";

import type { SportsSeedEncoded } from "../../schema/sports.js";

type CdlSportEventSeed = SportsSeedEncoded["events"][number];
type CdlScheduleEntry = readonly [
  matchId: number,
  startsAt: string,
  homeTeam: string,
  awayTeam: string,
  event?: string,
];

// Official CDL schedule match IDs and scheduled UTC start times.
// prettier-ignore
const Schedule: readonly CdlScheduleEntry[] = [
  [13467, "2026-12-04T19:00:00Z", "Miami Heretics", "Houston Empire", "CDL Kickoff Minor"],
  [13466, "2026-12-04T19:00:00Z", "Paris Gentle Mates", "Huntsmen", "CDL Kickoff Minor"],
  [13472, "2026-12-04T20:30:00Z", "Cloud9 New York", "M80 Boston", "CDL Kickoff Minor"],
  [13471, "2026-12-04T20:30:00Z", "Toronto KOI", "Gentle Pink", "CDL Kickoff Minor"],
  [13477, "2026-12-04T22:00:00Z", "Riyadh Falcons", "Vancouver Surge", "CDL Kickoff Minor"],
  [13476, "2026-12-04T22:00:00Z", "OpTic Texas", "OMiT Brooklyn", "CDL Kickoff Minor"],
  [13482, "2026-12-04T23:30:00Z", "Los Angeles Thieves", "Carolina Royal Ravens", "CDL Kickoff Minor"],
  [13481, "2026-12-04T23:30:00Z", "FaZe Vegas", "Gentle Green", "CDL Kickoff Minor"],
];

export const events: readonly CdlSportEventSeed[] = Schedule.map(
  ([matchId, startsAt, homeTeam, awayTeam, event]) => {
    const id = `00000000-0000-4000-8000-cd1${String(matchId).padStart(9, "0")}`;

    return {
      id,
      _tag: "sports_game",
      sourceId: `sports_game:cdl:${id}`,
      startsAt,
      availability: "active",
      details: {
        _tag: "sports_game",
        leagueId: "cdl",
        ...exactOptional(event, (event) => ({ event })),
      },
      participants: [
        {
          _tag: "sports_game",
          details: {
            _tag: "sports_game",
            role: "home",
            title: homeTeam,
          },
        },
        {
          _tag: "sports_game",
          details: {
            _tag: "sports_game",
            role: "away",
            title: awayTeam,
          },
        },
      ],
    };
  },
);

export const getTeamFeedIds = (team: string) =>
  events
    .values()
    .filter((event) =>
      event.participants.some(
        (participant) => participant.details.title === team,
      ),
    )
    .map((event) => event.sourceId)
    .toArray();
