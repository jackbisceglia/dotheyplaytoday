# NCAAM maintenance December 28, 2026

Base: 5b8875cb3d478945cd2ab6984123f2d09f41416f. Current main fetched; merged #350 reviewed. No open same-league schedule PR. Preserve 158 subjects, conference coverage and rankings. Participant-derived feeds cover every supported participant.

Partial verification: 325 supported-team provider entries screened December 28–January 10 Eastern. Unchanged means provider agreement, not independent verification. Two verified changes below. Remaining January 9–10 candidates lack independent corroboration in this pass; future/postseason and historical consolation completeness remain outstanding. No newly confirmed consolation identified. No production changes.

Utah State–Westminster remains withheld: https://utahstateaggies.com/sports/mens-basketball/schedule and https://westminstergriffins.com/sports/mens-basketball/schedule/2026-27?grid=true returned shells; https://utahstateaggies.evenue.net/events/MBS returned Loading. All three retrieved December 28; publication dates unspecified. San José State–UNLV has timeValid=false; no placeholder import.

Raw daily responses and full ledger: /tmp/ncaam-20261228. Remaining work: corroborate listed missing-evidence games with official schedules, then audit future/postseason announcements. No cancellation inferred from missing data.

## Changed and withheld ledger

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
    "retrieved": "2026-12-28",
    "publication": "unspecified",
    "decision": "verified correction",
    "official": [
      "https://ucirvinesports.com/sports/mens-basketball/schedule",
      "https://gobulldogs.com/sports/mens-basketball/schedule"
    ],
    "claim": "Both official schedules now agree December 29 6 PM Pacific, matching ESPN 02:00 UTC December 30; previous Fresno conflict resolved."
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
    "retrieved": "2026-12-28",
    "publication": "unspecified",
    "decision": "missing evidence"
  },
  {
    "id": "401911481",
    "current": null,
    "proposed": [
      "401911481",
      "2027-01-09T05:00Z",
      "San Jos\u00e9 State Spartans",
      "UNLV Rebels"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": false,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270109&groups=50&limit=1000",
    "retrieved": "2026-12-28",
    "publication": "unspecified",
    "decision": "missing evidence"
  },
  {
    "id": "401927233",
    "current": null,
    "proposed": [
      "401927233",
      "2027-01-09T18:00Z",
      "Rhode Island Rams",
      "La Salle Explorers"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270109&groups=50&limit=1000",
    "retrieved": "2026-12-28",
    "publication": "unspecified",
    "decision": "missing evidence"
  },
  {
    "id": "401922539",
    "current": null,
    "proposed": [
      "401922539",
      "2027-01-09T18:00Z",
      "Indiana State Sycamores",
      "Northern Iowa Panthers"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270109&groups=50&limit=1000",
    "retrieved": "2026-12-28",
    "publication": "unspecified",
    "decision": "missing evidence"
  },
  {
    "id": "401918120",
    "current": null,
    "proposed": [
      "401918120",
      "2027-01-09T19:00Z",
      "Duke Blue Devils",
      "Pittsburgh Panthers"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270109&groups=50&limit=1000",
    "retrieved": "2026-12-28",
    "publication": "unspecified",
    "decision": "missing evidence"
  },
  {
    "id": "401927236",
    "current": null,
    "proposed": [
      "401927236",
      "2027-01-09T19:00Z",
      "George Washington Revolutionaries",
      "VCU Rams"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270109&groups=50&limit=1000",
    "retrieved": "2026-12-28",
    "publication": "unspecified",
    "decision": "missing evidence"
  },
  {
    "id": "401927235",
    "current": null,
    "proposed": [
      "401927235",
      "2027-01-09T19:00Z",
      "Fordham Rams",
      "St. Bonaventure Bonnies"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270109&groups=50&limit=1000",
    "retrieved": "2026-12-28",
    "publication": "unspecified",
    "decision": "missing evidence"
  },
  {
    "id": "401927231",
    "current": null,
    "proposed": [
      "401927231",
      "2027-01-09T19:00Z",
      "Loyola Chicago Ramblers",
      "Duquesne Dukes"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270109&groups=50&limit=1000",
    "retrieved": "2026-12-28",
    "publication": "unspecified",
    "decision": "missing evidence"
  },
  {
    "id": "401911539",
    "current": null,
    "proposed": [
      "401911539",
      "2027-01-09T19:00Z",
      "Air Force Falcons",
      "UTEP Miners"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270109&groups=50&limit=1000",
    "retrieved": "2026-12-28",
    "publication": "unspecified",
    "decision": "missing evidence"
  },
  {
    "id": "401911086",
    "current": null,
    "proposed": [
      "401911086",
      "2027-01-09T19:00Z",
      "Ohio Bobcats",
      "Massachusetts Minutemen"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270109&groups=50&limit=1000",
    "retrieved": "2026-12-28",
    "publication": "unspecified",
    "decision": "missing evidence"
  },
  {
    "id": "401911083",
    "current": null,
    "proposed": [
      "401911083",
      "2027-01-09T19:00Z",
      "Western Michigan Broncos",
      "Kent State Golden Flashes"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270109&groups=50&limit=1000",
    "retrieved": "2026-12-28",
    "publication": "unspecified",
    "decision": "missing evidence"
  },
  {
    "id": "401927234",
    "current": null,
    "proposed": [
      "401927234",
      "2027-01-09T19:30Z",
      "Davidson Wildcats",
      "Richmond Spiders"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270109&groups=50&limit=1000",
    "retrieved": "2026-12-28",
    "publication": "unspecified",
    "decision": "missing evidence"
  },
  {
    "id": "401922791",
    "current": null,
    "proposed": [
      "401922791",
      "2027-01-09T20:00Z",
      "Colorado Buffaloes",
      "West Virginia Mountaineers"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270109&groups=50&limit=1000",
    "retrieved": "2026-12-28",
    "publication": "unspecified",
    "decision": "missing evidence"
  },
  {
    "id": "401911084",
    "current": null,
    "proposed": [
      "401911084",
      "2027-01-09T20:30Z",
      "Eastern Michigan Eagles",
      "Bowling Green Falcons"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270109&groups=50&limit=1000",
    "retrieved": "2026-12-28",
    "publication": "unspecified",
    "decision": "missing evidence"
  },
  {
    "id": "401922786",
    "current": null,
    "proposed": [
      "401922786",
      "2027-01-09T21:00Z",
      "Arizona State Sun Devils",
      "UCF Knights"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270109&groups=50&limit=1000",
    "retrieved": "2026-12-28",
    "publication": "unspecified",
    "decision": "missing evidence"
  },
  {
    "id": "401917605",
    "current": null,
    "proposed": [
      "401917605",
      "2027-01-09T21:00Z",
      "San Diego Toreros",
      "Portland Pilots"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270109&groups=50&limit=1000",
    "retrieved": "2026-12-28",
    "publication": "unspecified",
    "decision": "missing evidence"
  },
  {
    "id": "401927232",
    "current": null,
    "proposed": [
      "401927232",
      "2027-01-09T21:30Z",
      "Saint Joseph's Hawks",
      "George Mason Patriots"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270109&groups=50&limit=1000",
    "retrieved": "2026-12-28",
    "publication": "unspecified",
    "decision": "missing evidence"
  },
  {
    "id": "401911358",
    "current": null,
    "proposed": [
      "401911358",
      "2027-01-09T21:30Z",
      "Grand Canyon Lopes",
      "Wyoming Cowboys"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270109&groups=50&limit=1000",
    "retrieved": "2026-12-28",
    "publication": "unspecified",
    "decision": "missing evidence"
  },
  {
    "id": "401927230",
    "current": null,
    "proposed": [
      "401927230",
      "2027-01-09T23:00Z",
      "Saint Louis Billikens",
      "Dayton Flyers"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270109&groups=50&limit=1000",
    "retrieved": "2026-12-28",
    "publication": "unspecified",
    "decision": "missing evidence"
  },
  {
    "id": "401927760",
    "current": null,
    "proposed": [
      "401927760",
      "2027-01-09T23:30Z",
      "Gonzaga Bulldogs",
      "Colorado State Rams"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270109&groups=50&limit=1000",
    "retrieved": "2026-12-28",
    "publication": "unspecified",
    "decision": "missing evidence"
  },
  {
    "id": "401924901",
    "current": null,
    "proposed": [
      "401924901",
      "2027-01-09T23:45Z",
      "New Mexico Lobos",
      "UC Davis Aggies"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270109&groups=50&limit=1000",
    "retrieved": "2026-12-28",
    "publication": "unspecified",
    "decision": "missing evidence"
  },
  {
    "id": "401922787",
    "current": null,
    "proposed": [
      "401922787",
      "2027-01-10T00:00Z",
      "Utah Utes",
      "Cincinnati Bearcats"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270109&groups=50&limit=1000",
    "retrieved": "2026-12-28",
    "publication": "unspecified",
    "decision": "missing evidence"
  },
  {
    "id": "401922540",
    "current": null,
    "proposed": [
      "401922540",
      "2027-01-10T00:00Z",
      "Southern Illinois Salukis",
      "Bradley Braves"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270109&groups=50&limit=1000",
    "retrieved": "2026-12-28",
    "publication": "unspecified",
    "decision": "missing evidence"
  },
  {
    "id": "401917606",
    "current": null,
    "proposed": [
      "401917606",
      "2027-01-10T00:00Z",
      "Denver Pioneers",
      "Seattle U Redhawks"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270109&groups=50&limit=1000",
    "retrieved": "2026-12-28",
    "publication": "unspecified",
    "decision": "missing evidence"
  },
  {
    "id": "401922538",
    "current": null,
    "proposed": [
      "401922538",
      "2027-01-10T01:00Z",
      "Murray State Racers",
      "Evansville Purple Aces"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270109&groups=50&limit=1000",
    "retrieved": "2026-12-28",
    "publication": "unspecified",
    "decision": "missing evidence"
  },
  {
    "id": "401927759",
    "current": null,
    "proposed": [
      "401927759",
      "2027-01-10T02:00Z",
      "Boise State Broncos",
      "Oregon State Beavers"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270109&groups=50&limit=1000",
    "retrieved": "2026-12-28",
    "publication": "unspecified",
    "decision": "missing evidence"
  },
  {
    "id": "401917607",
    "current": null,
    "proposed": [
      "401917607",
      "2027-01-10T02:00Z",
      "Pepperdine Waves",
      "Loyola Marymount Lions"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270109&groups=50&limit=1000",
    "retrieved": "2026-12-28",
    "publication": "unspecified",
    "decision": "missing evidence"
  },
  {
    "id": "401927761",
    "current": null,
    "proposed": [
      "401927761",
      "2027-01-10T03:30Z",
      "San Diego State Aztecs",
      "Fresno State Bulldogs"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270109&groups=50&limit=1000",
    "retrieved": "2026-12-28",
    "publication": "unspecified",
    "decision": "verified addition",
    "official": [
      "https://gobulldogs.com/sports/mens-basketball/schedule"
    ],
    "claim": "Fresno official lists at San Diego State January 9 7:30 PM PT; ESPN independently agrees 03:30 UTC January 10."
  },
  {
    "id": "401927762",
    "current": null,
    "proposed": [
      "401927762",
      "2027-01-10T18:00Z",
      "Texas State Bobcats",
      "Utah State Aggies"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270110&groups=50&limit=1000",
    "retrieved": "2026-12-28",
    "publication": "unspecified",
    "decision": "missing evidence"
  },
  {
    "id": "401927652",
    "current": null,
    "proposed": [
      "401927652",
      "2027-01-10T18:00Z",
      "Florida Atlantic Owls",
      "Memphis Tigers"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270110&groups=50&limit=1000",
    "retrieved": "2026-12-28",
    "publication": "unspecified",
    "decision": "missing evidence"
  },
  {
    "id": "401927651",
    "current": null,
    "proposed": [
      "401927651",
      "2027-01-10T19:00Z",
      "East Carolina Pirates",
      "UTSA Roadrunners"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270110&groups=50&limit=1000",
    "retrieved": "2026-12-28",
    "publication": "unspecified",
    "decision": "missing evidence"
  },
  {
    "id": "401927654",
    "current": null,
    "proposed": [
      "401927654",
      "2027-01-10T20:00Z",
      "Tulane Green Wave",
      "South Florida Bulls"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270110&groups=50&limit=1000",
    "retrieved": "2026-12-28",
    "publication": "unspecified",
    "decision": "missing evidence"
  },
  {
    "id": "401927650",
    "current": null,
    "proposed": [
      "401927650",
      "2027-01-10T21:00Z",
      "Charlotte 49ers",
      "Temple Owls"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270110&groups=50&limit=1000",
    "retrieved": "2026-12-28",
    "publication": "unspecified",
    "decision": "missing evidence"
  },
  {
    "id": "401927653",
    "current": null,
    "proposed": [
      "401927653",
      "2027-01-10T22:00Z",
      "Rice Owls",
      "North Texas Mean Green"
    ],
    "status": "STATUS_SCHEDULED",
    "timeValid": true,
    "url": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=20270110&groups=50&limit=1000",
    "retrieved": "2026-12-28",
    "publication": "unspecified",
    "decision": "missing evidence"
  }
]
```

Validation passed sequentially: `pnpm --filter @dtpt/core build`, `pnpm --filter @dtpt/data typecheck`, `pnpm --filter @dtpt/data test` (100 passed, 2 skipped), `pnpm lint`, `pnpm typecheck`. Initial missing dependencies resolved with frozen-lockfile install; initial workspace typecheck required generated data/API/jobs modules, then passed after sequential package builds. Optional database integration tests skipped; production integration not exercised. Event count validated at 2154. Revision 2026-12-28.1.
