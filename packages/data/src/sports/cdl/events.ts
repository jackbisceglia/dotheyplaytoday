import type { SportsSeedEncoded } from "../../schema/sports.js";

type CdlSportEventSeed = SportsSeedEncoded["events"][number];
type CdlScheduleEntry = readonly [
  matchId: number,
  startsAt: string,
  homeTeam: string,
  awayTeam: string,
];

// Official CDL schedule match IDs and scheduled UTC start times.
// prettier-ignore
const Schedule: readonly CdlScheduleEntry[] = [
  [13467, "2026-12-04T19:00:00Z", "Miami Heretics", "Houston Empire"],
  [13466, "2026-12-04T19:00:00Z", "Paris Gentle Mates", "Huntsmen"],
  [13472, "2026-12-04T20:30:00Z", "Cloud9 New York", "M80 Boston"],
  [13471, "2026-12-04T20:30:00Z", "Toronto KOI", "Gentle Pink"],
  [13477, "2026-12-04T22:00:00Z", "Riyadh Falcons", "Vancouver Surge"],
  [13476, "2026-12-04T22:00:00Z", "OpTic Texas", "OMiT Brooklyn"],
  [13482, "2026-12-04T23:30:00Z", "Los Angeles Thieves", "Carolina Royal Ravens"],
  [13481, "2026-12-04T23:30:00Z", "FaZe Vegas", "Gentle Green"],
];

export const events: readonly CdlSportEventSeed[] = Schedule.map(
  ([matchId, startsAt, homeTeam, awayTeam]) => {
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
        eventName: "2026-27 CDL Kickoff",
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
