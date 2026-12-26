# NCAAM maintenance December 26, 2026

Base: 5a7a75963c6ea32645dcbc59eb6d83ee16d0ead6. Branch: chore/refresh-ncaam-schedule-17. Prior merged PR #315 reviewed; no open league schedule PR (open #321 is documentation compaction).

Partial verification: screened 261 supported-team entries December 26–January 8 Eastern; 257 agree with current catalog. Provider agreement is not independent verification. Preserve 158 subjects and rankings. Add Valparaiso–UIC, January 8 at 8 PM CST (January 9 02:00 UTC); both official schedules and ESPN agree. Participant-derived feeds cover both teams. Count becomes 2153.

Withheld UC Irvine–Fresno State: https://ucirvinesports.com/sports/mens-basketball/schedule lists 6 PM, https://gobulldogs.com/sports/mens-basketball/schedule lists 7 PM PT; https://bigwest.org/schedule.aspx?schedule=2880 is the third official route. Conflict remains; retain existing event.
Utah State–Westminster: https://utahstateaggies.com/sports/mens-basketball/schedule and https://westminstergriffins.com/sports/mens-basketball/schedule/2026-27?grid=true return shells; https://utahstateaggies.evenue.net/events/MBS returns Loading. Three relevant routes attempted, addition withheld.
San José State–Hawaii: provider timeValid=false; retain confirmed stored start, never replace with placeholder.
All sources retrieved December 26, 2026; publication dates unspecified. No newly confirmed consolation identified. Future/postseason and historical consolation completeness remain unaudited; follow-up required. No production changes.

## Changed and withheld decisions

```json
[
  {
    "id": "401929183",
    "current": [
      "401929183",
      "2026-12-30T03:00:00Z",
      "UC Irvine Anteaters",
      "Fresno State Bulldogs"
    ],
    "proposed": [
      "401929183",
      "2026-12-30T02:00Z",
      "UC Irvine Anteaters",
      "Fresno State Bulldogs"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20261229&groups=50&limit=1000",
    "retrieved": "2026-12-26",
    "publication": "unspecified",
    "decision": "missing evidence"
  },
  {
    "id": "401929294",
    "current": null,
    "proposed": [
      "401929294",
      "2027-01-01T21:00Z",
      "Utah State Aggies",
      "Westminster (UT) Griffins"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270101&groups=50&limit=1000",
    "retrieved": "2026-12-26",
    "publication": "unspecified",
    "decision": "missing evidence"
  },
  {
    "id": "401911422",
    "current": [
      "401911422",
      "2027-01-02T22:00:00Z",
      "San Jos\u00e9 State Spartans",
      "Hawai'i Rainbow Warriors"
    ],
    "proposed": [
      "401911422",
      "2027-01-02T05:00Z",
      "San Jos\u00e9 State Spartans",
      "Hawai'i Rainbow Warriors"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": false,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270102&groups=50&limit=1000",
    "retrieved": "2026-12-26",
    "publication": "unspecified",
    "decision": "missing evidence"
  },
  {
    "id": "401922537",
    "current": null,
    "proposed": [
      "401922537",
      "2027-01-09T02:00Z",
      "Valparaiso Beacons",
      "UIC Flames"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270108&groups=50&limit=1000",
    "retrieved": "2026-12-26",
    "publication": "unspecified",
    "decision": "verified addition",
    "official": [
      "https://valpoathletics.com/sports/mens-basketball/schedule",
      "https://uicflames.com/sports/mens-basketball/schedule"
    ],
    "claim": "Both official schedules list January 8, 8 PM Central; ESPN independently agrees at January 9 02:00 UTC, timeValid=true."
  }
]
```

Validation: core build, data typecheck, data tests (100 passed, 2 skipped), pnpm lint and pnpm typecheck passed sequentially. Initial workspace typecheck lacked generated API/data/jobs dist modules; building those packages and rerunning passed. Optional integration tests remained skipped. Full screening ledger and raw daily responses retained in /tmp/ncaam-20261226 for resumption. No production integration exercised.
