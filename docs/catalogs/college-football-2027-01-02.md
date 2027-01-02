# College football maintenance — January 2, 2027

Base: 80f0e93d9669720f839368bdb5c6299c6497b873. No open same-league PR found. Latest catalog merge: #306. Reviewed January 2–15 Eastern and later CFP slots, preserving 112 subjects across eight conferences. All 224 regular/postseason requests succeeded. Historical regular-season omissions were closed by prior maintenance.

Retrieved January 2, 2027. Publication dates unspecified except Memphis January 1 announcement. ESPN event and competition timeValid are true with equal timestamps for every listed row; duplicate feeds agree. All listed provider statuses are scheduled. Actual participants are required separately: Georgia's TBD opponent is excluded despite valid time flags. EST is UTC−5; CST is UTC−6.

Sources read:
- https://collegefootballplayoff.com/sports/2018/8/31/cfp-games-schedule confirms Rose Bowl January 2 at 4 PM ET and Notre Dame–Utah January 15 at 7:30 PM ET. Venue text differs from FBSchedules but venue is not modeled.
- https://fbschedules.com/college-football-bowl-schedule/ independently agrees on all four changed starts and both unchanged games. Schedule listings carry no ESPN/syndicated attribution; used as independent corroboration.
- https://gotigersgo.com/news/2027/1/1/football-servpro-first-responder-bowl-kickoff-moved-to-3-pm-ct explicitly moves Memphis–Louisiana Tech from 2:30 to 3 PM CST January 2.
- https://lsusports.net/sports/fb/schedule/ explicitly moves LSU–Iowa State from 6:30 to 6:50 PM CST January 2. This current official correction outweighs ESPN's still-stale 00:30Z and older previews. FBSchedules agrees at 7:50 PM ET. IDs/participants retained; kickoff becomes 00:50Z January 3.

LSU all-sports page did not expose the correction in retrieved content. Yahoo article routes https://sports.yahoo.com/college-football/articles/start-time-changed-liberty-bowl-233537170.html , https://sports.yahoo.com/college-football/articles/lsu-vs-iowa-state-liberty-213226143.html and https://sports.yahoo.com/college-football/articles/liberty-bowl-announces-start-time-201525412.html failed to open; snippets were not used as proof.

Orange Bowl January 14 still requires the Texas/Wake Forest winner; January 25 final still requires both semifinal winners. Official CFP, FBSchedules and ESPN postseason feeds provide three routes but no complete opponents. Withheld; never substitute seeds for teams. Final provider ID not established by retrieved team feeds. No cancellations found. Notre Dame remains opponent only; generated participant-based feeds cover Utah and both supported sides of corrected games.

| Provider ID | Current UTC (active) | Proposed home / away; UTC | Decision | ESPN evidence URLs |
| --- | --- | --- | --- | --- |
| 401874300 | absent | Georgia Bulldogs / TBD; 2027-01-15T00:30:00Z | withheld: missing opponent | https://site.api.espn.com/apis/site/v2/sports/football/college-football/teams/61/schedule?season=2026&seasontype=3 |
| 401874395 | 2027-01-03T00:30:00Z | LSU Tigers / Iowa State Cyclones; 2027-01-03T00:50:00Z | verified official correction; ESPN stale | https://site.api.espn.com/apis/site/v2/sports/football/college-football/teams/66/schedule?season=2026&seasontype=3 ; https://site.api.espn.com/apis/site/v2/sports/football/college-football/teams/99/schedule?season=2026&seasontype=3 |
| 401874433 | 2027-01-02T20:30:00Z | Louisiana Tech Bulldogs / Memphis Tigers; 2027-01-02T21:00:00Z | verified correction | https://site.api.espn.com/apis/site/v2/sports/football/college-football/teams/235/schedule?season=2026&seasontype=3 |
| 401923399 | 2027-01-02T21:30:00Z | North Dakota State Bison / Ohio Bobcats; 2027-01-02T21:30:00Z | unchanged | https://site.api.espn.com/apis/site/v2/sports/football/college-football/teams/2449/schedule?season=2026&seasontype=3 ; https://site.api.espn.com/apis/site/v2/sports/football/college-football/teams/195/schedule?season=2026&seasontype=3 |
| 401874432 | 2027-01-02T17:00:00Z | Wisconsin Badgers / Oklahoma Sooners; 2027-01-02T17:00:00Z | unchanged | https://site.api.espn.com/apis/site/v2/sports/football/college-football/teams/201/schedule?season=2026&seasontype=3 ; https://site.api.espn.com/apis/site/v2/sports/football/college-football/teams/275/schedule?season=2026&seasontype=3 |
| 401874321 | 2027-01-02T01:00:00Z | Wake Forest Demon Deacons / Texas Longhorns; 2027-01-02T21:00:00Z | verified correction | https://site.api.espn.com/apis/site/v2/sports/football/college-football/teams/251/schedule?season=2026&seasontype=3 ; https://site.api.espn.com/apis/site/v2/sports/football/college-football/teams/154/schedule?season=2026&seasontype=3 |
| 401874301 | absent | Utah Utes / Notre Dame Fighting Irish; 2027-01-16T00:30:00Z | verified addition | https://site.api.espn.com/apis/site/v2/sports/football/college-football/teams/254/schedule?season=2026&seasontype=3 |

Raw responses and audit script: /tmp/ncaaf-jan02 and /tmp/ncaaf-audit-jan02.py. Validation and final head recorded in PR.

Validation passed sequentially: core build; data typecheck; data tests (100 passed, 2 optional integration tests skipped); pnpm lint; pnpm typecheck. Installed frozen-lockfile dependencies. Workspace typecheck required building data, API and jobs first to supply generated dist imports; final rerun passed. Main re-fetched unchanged before publication. No production actions.
