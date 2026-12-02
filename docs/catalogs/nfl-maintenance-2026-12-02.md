# NFL maintenance — December 2, 2026

Coverage: all 32 supported teams, December 2–15 America/New_York (29 games),
plus provider screening of every remaining regular-season game and the nearest
incomplete postseason round. Retrieved December 2, 2026. Initial activation
already occurred November 17. No subject expansion, participant or feed changes.

## Decisions

Correct only ESPN 401873119, Kansas City at Cincinnati, December 13 from
21:25 UTC to 18:00 UTC (1 p.m. EST, UTC−05:00), retaining UUID/source ID and
both existing feed associations. Dated official correction A outweighs the
original May release. ESPN independently supplies the same confirmed instant;
B reports the same league announcement and is corroboration, not another
independent originating announcement. Other 28 window games match N13/N14
and ESPN with valid times. No cancellation/postponement is indicated.
Future provider screening found no other changed confirmed instant.

The 24 active midnight-Eastern placeholders remain a **product blocker**:
four Week 16, four Week 17, sixteen Week 18. N16/N17/N18 show TBD and ESPN
has competition timeValid=false. Their stored Sunday dates are also unconfirmed.
The third route, original official weekly release D, designates these slots
as unassigned. No truthful catalog-only correction exists: core events/schema.ts
requires startsAt and permits only active/cancelled; the database requires a
non-null start. Sports seed feed edges are additive; omission cannot remove
stored events or feeds. Cancellation would falsely describe TBD games.
A separate product change must represent unconfirmed starts and reconcile
persisted events; otherwise replace each timestamp in place when announced.
These rows remain defects, not verified kickoffs. No invented status/time.

Six wildcard slots remain withheld for unnamed participants and invalid starts.
P lists unnamed slots, Q has TBD teams and invalid times, R redirects to the
regular-season schedule. No playoff teams inferred from standings. Later rounds
on P are unnamed too. These three distinct routes supply no eligible fixture.

## Evidence

All sources retrieved 2026-12-02. Live pages/provider responses have no stated
publication date; A/B published 2026-12-01, D released 2026-05-14.

- A: https://www.bengals.com/news/chiefs-bengals-week-14-2026-game-time-change — official dated kickoff correction.
- B: https://www.nbcsports.com/nfl/profootballtalk/rumor-mill/news/nfl-moves-chiefs-bengals-to-1-p-m-et-on-sunday-of-week-14 — corroborating report of league announcement.
- D: https://media.nfl.com/content/dam/communications/football-communications/2026/news/05%2014%2026%20-%202026%20NFL%20Schedule%20-%20By%20Week.pdf — original schedule and TBD designations; superseded for corrected games.
- P: https://fbschedules.com/nfl-playoff-schedule/ — unnamed playoff slots.
- Q: https://site.api.espn.com/apis/site/v2/sports/football/nfl/scoreboard?dates=2026&seasontype=3&week=1&limit=1000 — six unconfirmed wildcard slots.
- R: https://www.nfl.com/schedules/2026/post1/ — redirects; no postseason matchup evidence.

- N13: https://www.nfl.com/schedules/2026/by-week/week-13 — official schedule.
- E13: https://site.api.espn.com/apis/site/v2/sports/football/nfl/scoreboard?dates=2026&seasontype=2&week=13&limit=1000 — independent provider instant and competition timeValid.

- N14: https://www.nfl.com/schedules/2026/by-week/week-14 — official schedule.
- E14: https://site.api.espn.com/apis/site/v2/sports/football/nfl/scoreboard?dates=2026&seasontype=2&week=14&limit=1000 — independent provider instant and competition timeValid.

- N15: https://www.nfl.com/schedules/2026/by-week/week-15 — official schedule.
- E15: https://site.api.espn.com/apis/site/v2/sports/football/nfl/scoreboard?dates=2026&seasontype=2&week=15&limit=1000 — independent provider instant and competition timeValid.

- N16: https://www.nfl.com/schedules/2026/by-week/week-16 — official schedule.
- E16: https://site.api.espn.com/apis/site/v2/sports/football/nfl/scoreboard?dates=2026&seasontype=2&week=16&limit=1000 — independent provider instant and competition timeValid.

- N17: https://www.nfl.com/schedules/2026/by-week/week-17 — official schedule.
- E17: https://site.api.espn.com/apis/site/v2/sports/football/nfl/scoreboard?dates=2026&seasontype=2&week=17&limit=1000 — independent provider instant and competition timeValid.

- N18: https://www.nfl.com/schedules/2026/by-week/week-18 — official schedule.
- E18: https://site.api.espn.com/apis/site/v2/sports/football/nfl/scoreboard?dates=2026&seasontype=2&week=18&limit=1000 — independent provider instant and competition timeValid.

## Per-game ledger

All existing rows are active; UUID is `00000000-0000-4000-8000-000<ID>` and
source ID is `sports_game:espn:<UUID>`. Participants stay as listed (away at home).
UTC starts include their date. Future unchanged rows are provider screening;
window rows and unknown starts were also checked against official schedules.

| ESPN ID   | Week      | Participants                                  | Current UTC          | Proposed UTC/status                         | Decision                                 | Evidence/claim               |
| --------- | --------- | --------------------------------------------- | -------------------- | ------------------------------------------- | ---------------------------------------- | ---------------------------- |
| 401873096 | 13        | Kansas City Chiefs at Los Angeles Rams        | 2026-12-04T01:15:00Z | 2026-12-04T01:15Z; active                   | unchanged                                | N13/E13; timeValid=true      |
| 401873098 | 13        | Detroit Lions at Atlanta Falcons              | 2026-12-06T18:00:00Z | 2026-12-06T18:00Z; active                   | unchanged                                | N13/E13; timeValid=true      |
| 401873100 | 13        | Jacksonville Jaguars at Chicago Bears         | 2026-12-06T18:00:00Z | 2026-12-06T18:00Z; active                   | unchanged                                | N13/E13; timeValid=true      |
| 401873097 | 13        | Cincinnati Bengals at Cleveland Browns        | 2026-12-06T18:00:00Z | 2026-12-06T18:00Z; active                   | unchanged                                | N13/E13; timeValid=true      |
| 401873102 | 13        | Washington Commanders at Tennessee Titans     | 2026-12-06T18:00:00Z | 2026-12-06T18:00Z; active                   | unchanged                                | N13/E13; timeValid=true      |
| 401873099 | 13        | Green Bay Packers at New Orleans Saints       | 2026-12-06T18:00:00Z | 2026-12-06T18:00Z; active                   | unchanged                                | N13/E13; timeValid=true      |
| 401873095 | 13        | San Francisco 49ers at New York Giants        | 2026-12-06T18:00:00Z | 2026-12-06T18:00Z; active                   | unchanged                                | N13/E13; timeValid=true      |
| 401873101 | 13        | Los Angeles Chargers at Tampa Bay Buccaneers  | 2026-12-06T18:00:00Z | 2026-12-06T18:00Z; active                   | unchanged                                | N13/E13; timeValid=true      |
| 401873103 | 13        | Miami Dolphins at Denver Broncos              | 2026-12-06T21:05:00Z | 2026-12-06T21:05Z; active                   | unchanged                                | N13/E13; timeValid=true      |
| 401873104 | 13        | Philadelphia Eagles at Arizona Cardinals      | 2026-12-06T21:05:00Z | 2026-12-06T21:05Z; active                   | unchanged                                | N13/E13; timeValid=true      |
| 401873106 | 13        | Carolina Panthers at Minnesota Vikings        | 2026-12-06T21:25:00Z | 2026-12-06T21:25Z; active                   | unchanged                                | N13/E13; timeValid=true      |
| 401873105 | 13        | Buffalo Bills at New England Patriots         | 2026-12-06T21:25:00Z | 2026-12-06T21:25Z; active                   | unchanged                                | N13/E13; timeValid=true      |
| 401873107 | 13        | Houston Texans at Pittsburgh Steelers         | 2026-12-07T01:20:00Z | 2026-12-07T01:20Z; active                   | unchanged                                | N13/E13; timeValid=true      |
| 401873108 | 13        | Dallas Cowboys at Seattle Seahawks            | 2026-12-08T01:15:00Z | 2026-12-08T01:15Z; active                   | unchanged                                | N13/E13; timeValid=true      |
| 401873109 | 14        | Minnesota Vikings at New England Patriots     | 2026-12-11T01:15:00Z | 2026-12-11T01:15Z; active                   | unchanged                                | N14/E14; timeValid=true      |
| 401873119 | 14        | Kansas City Chiefs at Cincinnati Bengals      | 2026-12-13T21:25:00Z | 2026-12-13T18:00Z; active                   | verified correction                      | N14/E14; A/B; timeValid=true |
| 401873110 | 14        | Atlanta Falcons at Cleveland Browns           | 2026-12-13T18:00:00Z | 2026-12-13T18:00Z; active                   | unchanged                                | N14/E14; timeValid=true      |
| 401873117 | 14        | Tennessee Titans at Detroit Lions             | 2026-12-13T18:00:00Z | 2026-12-13T18:00Z; active                   | unchanged                                | N14/E14; timeValid=true      |
| 401873111 | 14        | Chicago Bears at Miami Dolphins               | 2026-12-13T18:00:00Z | 2026-12-13T18:00Z; active                   | unchanged                                | N14/E14; timeValid=true      |
| 401873112 | 14        | Denver Broncos at New York Jets               | 2026-12-13T18:00:00Z | 2026-12-13T18:00Z; active                   | unchanged                                | N14/E14; timeValid=true      |
| 401873114 | 14        | Indianapolis Colts at Philadelphia Eagles     | 2026-12-13T18:00:00Z | 2026-12-13T18:00Z; active                   | unchanged                                | N14/E14; timeValid=true      |
| 401873113 | 14        | Houston Texans at Washington Commanders       | 2026-12-13T18:00:00Z | 2026-12-13T18:00Z; active                   | unchanged                                | N14/E14; timeValid=true      |
| 401873115 | 14        | New Orleans Saints at Carolina Panthers       | 2026-12-13T18:00:00Z | 2026-12-13T18:00Z; active                   | unchanged                                | N14/E14; timeValid=true      |
| 401873116 | 14        | Tampa Bay Buccaneers at Baltimore Ravens      | 2026-12-13T18:00:00Z | 2026-12-13T18:00Z; active                   | unchanged                                | N14/E14; timeValid=true      |
| 401873118 | 14        | Los Angeles Chargers at Las Vegas Raiders     | 2026-12-13T21:05:00Z | 2026-12-13T21:05Z; active                   | unchanged                                | N14/E14; timeValid=true      |
| 401873120 | 14        | Los Angeles Rams at San Francisco 49ers       | 2026-12-13T21:25:00Z | 2026-12-13T21:25Z; active                   | unchanged                                | N14/E14; timeValid=true      |
| 401873121 | 14        | New York Giants at Seattle Seahawks           | 2026-12-13T21:25:00Z | 2026-12-13T21:25Z; active                   | unchanged                                | N14/E14; timeValid=true      |
| 401873122 | 14        | Buffalo Bills at Green Bay Packers            | 2026-12-14T01:20:00Z | 2026-12-14T01:20Z; active                   | unchanged                                | N14/E14; timeValid=true      |
| 401873123 | 14        | Pittsburgh Steelers at Jacksonville Jaguars   | 2026-12-15T01:15:00Z | 2026-12-15T01:15Z; active                   | unchanged                                | N14/E14; timeValid=true      |
| 401873124 | 15        | San Francisco 49ers at Los Angeles Chargers   | 2026-12-18T01:15:00Z | 2026-12-18T01:15Z; active                   | unchanged                                | N15/E15; timeValid=true      |
| 401873125 | 15        | Seattle Seahawks at Philadelphia Eagles       | 2026-12-19T22:00:00Z | 2026-12-19T22:00Z; active                   | unchanged                                | N15/E15; timeValid=true      |
| 401873126 | 15        | Chicago Bears at Buffalo Bills                | 2026-12-20T01:20:00Z | 2026-12-20T01:20Z; active                   | unchanged                                | N15/E15; timeValid=true      |
| 401873133 | 15        | Miami Dolphins at Green Bay Packers           | 2026-12-20T18:00:00Z | 2026-12-20T18:00Z; active                   | unchanged                                | N15/E15; timeValid=true      |
| 401873131 | 15        | Indianapolis Colts at Tennessee Titans        | 2026-12-20T18:00:00Z | 2026-12-20T18:00Z; active                   | unchanged                                | N15/E15; timeValid=true      |
| 401873130 | 15        | Cleveland Browns at New York Giants           | 2026-12-20T18:00:00Z | 2026-12-20T18:00Z; active                   | unchanged                                | N15/E15; timeValid=true      |
| 401873128 | 15        | Baltimore Ravens at Pittsburgh Steelers       | 2026-12-20T18:00:00Z | 2026-12-20T18:00Z; active                   | unchanged                                | N15/E15; timeValid=true      |
| 401873134 | 15        | New Orleans Saints at Tampa Bay Buccaneers    | 2026-12-20T18:00:00Z | 2026-12-20T18:00Z; active                   | unchanged                                | N15/E15; timeValid=true      |
| 401873127 | 15        | Atlanta Falcons at Washington Commanders      | 2026-12-20T18:00:00Z | 2026-12-20T18:00Z; active                   | unchanged                                | N15/E15; timeValid=true      |
| 401873129 | 15        | Cincinnati Bengals at Carolina Panthers       | 2026-12-20T18:00:00Z | 2026-12-20T18:00Z; active                   | unchanged                                | N15/E15; timeValid=true      |
| 401873132 | 15        | Jacksonville Jaguars at Houston Texans        | 2026-12-20T18:00:00Z | 2026-12-20T18:00Z; active                   | unchanged                                | N15/E15; timeValid=true      |
| 401873135 | 15        | New York Jets at Arizona Cardinals            | 2026-12-20T21:05:00Z | 2026-12-20T21:05Z; active                   | unchanged                                | N15/E15; timeValid=true      |
| 401873137 | 15        | Denver Broncos at Las Vegas Raiders           | 2026-12-20T21:25:00Z | 2026-12-20T21:25Z; active                   | unchanged                                | N15/E15; timeValid=true      |
| 401873136 | 15        | Dallas Cowboys at Los Angeles Rams            | 2026-12-20T21:25:00Z | 2026-12-20T21:25Z; active                   | unchanged                                | N15/E15; timeValid=true      |
| 401873138 | 15        | Detroit Lions at Minnesota Vikings            | 2026-12-21T01:20:00Z | 2026-12-21T01:20Z; active                   | unchanged                                | N15/E15; timeValid=true      |
| 401873139 | 15        | New England Patriots at Kansas City Chiefs    | 2026-12-22T01:15:00Z | 2026-12-22T01:15Z; active                   | unchanged                                | N15/E15; timeValid=true      |
| 401873140 | 16        | Houston Texans at Philadelphia Eagles         | 2026-12-25T01:15:00Z | 2026-12-25T01:15Z; active                   | unchanged                                | N16/E16; timeValid=true      |
| 401873141 | 16        | Green Bay Packers at Chicago Bears            | 2026-12-25T18:00:00Z | 2026-12-25T18:00Z; active                   | unchanged                                | N16/E16; timeValid=true      |
| 401873142 | 16        | Buffalo Bills at Denver Broncos               | 2026-12-25T21:30:00Z | 2026-12-25T21:30Z; active                   | unchanged                                | N16/E16; timeValid=true      |
| 401873143 | 16        | Los Angeles Rams at Seattle Seahawks          | 2026-12-26T01:15:00Z | 2026-12-26T01:15Z; active                   | unchanged                                | N16/E16; timeValid=true      |
| 401873146 | 16        | Tampa Bay Buccaneers at Atlanta Falcons       | 2026-12-27T05:00:00Z | TBD; no valid replacement; no status change | blocked: unknown date/start; no mutation | N16/E16; timeValid=false     |
| 401873145 | 16        | Cincinnati Bengals at Indianapolis Colts      | 2026-12-27T05:00:00Z | TBD; no valid replacement; no status change | blocked: unknown date/start; no mutation | N16/E16; timeValid=false     |
| 401873147 | 16        | Washington Commanders at Minnesota Vikings    | 2026-12-27T05:00:00Z | TBD; no valid replacement; no status change | blocked: unknown date/start; no mutation | N16/E16; timeValid=false     |
| 401873144 | 16        | Carolina Panthers at Pittsburgh Steelers      | 2026-12-27T05:00:00Z | TBD; no valid replacement; no status change | blocked: unknown date/start; no mutation | N16/E16; timeValid=false     |
| 401873150 | 16        | Los Angeles Chargers at Miami Dolphins        | 2026-12-27T18:00:00Z | 2026-12-27T18:00Z; active                   | unchanged                                | N16/E16; timeValid=true      |
| 401873148 | 16        | Arizona Cardinals at New Orleans Saints       | 2026-12-27T18:00:00Z | 2026-12-27T18:00Z; active                   | unchanged                                | N16/E16; timeValid=true      |
| 401873151 | 16        | New England Patriots at New York Jets         | 2026-12-27T18:00:00Z | 2026-12-27T18:00Z; active                   | unchanged                                | N16/E16; timeValid=true      |
| 401873149 | 16        | Cleveland Browns at Baltimore Ravens          | 2026-12-27T18:00:00Z | 2026-12-27T18:00Z; active                   | unchanged                                | N16/E16; timeValid=true      |
| 401873152 | 16        | Tennessee Titans at Las Vegas Raiders         | 2026-12-27T21:05:00Z | 2026-12-27T21:05Z; active                   | unchanged                                | N16/E16; timeValid=true      |
| 401873153 | 16        | San Francisco 49ers at Kansas City Chiefs     | 2026-12-27T21:25:00Z | 2026-12-27T21:25Z; active                   | unchanged                                | N16/E16; timeValid=true      |
| 401873154 | 16        | Jacksonville Jaguars at Dallas Cowboys        | 2026-12-28T01:20:00Z | 2026-12-28T01:20Z; active                   | unchanged                                | N16/E16; timeValid=true      |
| 401873155 | 16        | New York Giants at Detroit Lions              | 2026-12-29T01:15:00Z | 2026-12-29T01:15Z; active                   | unchanged                                | N16/E16; timeValid=true      |
| 401873156 | 17        | Baltimore Ravens at Cincinnati Bengals        | 2027-01-01T01:15:00Z | 2027-01-01T01:15Z; active                   | unchanged                                | N17/E17; timeValid=true      |
| 401873157 | 17        | Denver Broncos at New England Patriots        | 2027-01-03T05:00:00Z | TBD; no valid replacement; no status change | blocked: unknown date/start; no mutation | N17/E17; timeValid=false     |
| 401873158 | 17        | Kansas City Chiefs at Los Angeles Chargers    | 2027-01-03T05:00:00Z | TBD; no valid replacement; no status change | blocked: unknown date/start; no mutation | N17/E17; timeValid=false     |
| 401873159 | 17        | Los Angeles Rams at Tampa Bay Buccaneers      | 2027-01-03T05:00:00Z | TBD; no valid replacement; no status change | blocked: unknown date/start; no mutation | N17/E17; timeValid=false     |
| 401873160 | 17        | Washington Commanders at Jacksonville Jaguars | 2027-01-03T05:00:00Z | TBD; no valid replacement; no status change | blocked: unknown date/start; no mutation | N17/E17; timeValid=false     |
| 401873164 | 17        | New Orleans Saints at Atlanta Falcons         | 2027-01-03T18:00:00Z | 2027-01-03T18:00Z; active                   | unchanged                                | N17/E17; timeValid=true      |
| 401873162 | 17        | Indianapolis Colts at Cleveland Browns        | 2027-01-03T18:00:00Z | 2027-01-03T18:00Z; active                   | unchanged                                | N17/E17; timeValid=true      |
| 401873165 | 17        | New York Giants at Dallas Cowboys             | 2027-01-03T18:00:00Z | 2027-01-03T18:00Z; active                   | unchanged                                | N17/E17; timeValid=true      |
| 401873166 | 17        | Pittsburgh Steelers at Tennessee Titans       | 2027-01-03T18:00:00Z | 2027-01-03T18:00Z; active                   | unchanged                                | N17/E17; timeValid=true      |
| 401873161 | 17        | Buffalo Bills at Miami Dolphins               | 2027-01-03T18:00:00Z | 2027-01-03T18:00Z; active                   | unchanged                                | N17/E17; timeValid=true      |
| 401873163 | 17        | Minnesota Vikings at New York Jets            | 2027-01-03T18:00:00Z | 2027-01-03T18:00Z; active                   | unchanged                                | N17/E17; timeValid=true      |
| 401873167 | 17        | Seattle Seahawks at Carolina Panthers         | 2027-01-03T18:00:00Z | 2027-01-03T18:00Z; active                   | unchanged                                | N17/E17; timeValid=true      |
| 401873168 | 17        | Las Vegas Raiders at Arizona Cardinals        | 2027-01-03T21:05:00Z | 2027-01-03T21:05Z; active                   | unchanged                                | N17/E17; timeValid=true      |
| 401873169 | 17        | Detroit Lions at Chicago Bears                | 2027-01-03T21:25:00Z | 2027-01-03T21:25Z; active                   | unchanged                                | N17/E17; timeValid=true      |
| 401873170 | 17        | Philadelphia Eagles at San Francisco 49ers    | 2027-01-04T01:20:00Z | 2027-01-04T01:20Z; active                   | unchanged                                | N17/E17; timeValid=true      |
| 401873171 | 17        | Houston Texans at Green Bay Packers           | 2027-01-05T01:15:00Z | 2027-01-05T01:15Z; active                   | unchanged                                | N17/E17; timeValid=true      |
| 401873181 | 18        | New York Jets at Buffalo Bills                | 2027-01-10T05:00:00Z | TBD; no valid replacement; no status change | blocked: unknown date/start; no mutation | N18/E18; timeValid=false     |
| 401873174 | 18        | Cleveland Browns at Cincinnati Bengals        | 2027-01-10T05:00:00Z | TBD; no valid replacement; no status change | blocked: unknown date/start; no mutation | N18/E18; timeValid=false     |
| 401873179 | 18        | Los Angeles Chargers at Denver Broncos        | 2027-01-10T05:00:00Z | TBD; no valid replacement; no status change | blocked: unknown date/start; no mutation | N18/E18; timeValid=false     |
| 401873176 | 18        | Detroit Lions at Green Bay Packers            | 2027-01-10T05:00:00Z | TBD; no valid replacement; no status change | blocked: unknown date/start; no mutation | N18/E18; timeValid=false     |
| 401873177 | 18        | Jacksonville Jaguars at Indianapolis Colts    | 2027-01-10T05:00:00Z | TBD; no valid replacement; no status change | blocked: unknown date/start; no mutation | N18/E18; timeValid=false     |
| 401873178 | 18        | Las Vegas Raiders at Kansas City Chiefs       | 2027-01-10T05:00:00Z | TBD; no valid replacement; no status change | blocked: unknown date/start; no mutation | N18/E18; timeValid=false     |
| 401873185 | 18        | Seattle Seahawks at Los Angeles Rams          | 2027-01-10T05:00:00Z | TBD; no valid replacement; no status change | blocked: unknown date/start; no mutation | N18/E18; timeValid=false     |
| 401873173 | 18        | Chicago Bears at Minnesota Vikings            | 2027-01-10T05:00:00Z | TBD; no valid replacement; no status change | blocked: unknown date/start; no mutation | N18/E18; timeValid=false     |
| 401873180 | 18        | Miami Dolphins at New England Patriots        | 2027-01-10T05:00:00Z | TBD; no valid replacement; no status change | blocked: unknown date/start; no mutation | N18/E18; timeValid=false     |
| 401873186 | 18        | Tampa Bay Buccaneers at New Orleans Saints    | 2027-01-10T05:00:00Z | TBD; no valid replacement; no status change | blocked: unknown date/start; no mutation | N18/E18; timeValid=false     |
| 401873182 | 18        | Philadelphia Eagles at New York Giants        | 2027-01-10T05:00:00Z | TBD; no valid replacement; no status change | blocked: unknown date/start; no mutation | N18/E18; timeValid=false     |
| 401873184 | 18        | San Francisco 49ers at Arizona Cardinals      | 2027-01-10T05:00:00Z | TBD; no valid replacement; no status change | blocked: unknown date/start; no mutation | N18/E18; timeValid=false     |
| 401873175 | 18        | Dallas Cowboys at Washington Commanders       | 2027-01-10T05:00:00Z | TBD; no valid replacement; no status change | blocked: unknown date/start; no mutation | N18/E18; timeValid=false     |
| 401873172 | 18        | Atlanta Falcons at Carolina Panthers          | 2027-01-10T05:00:00Z | TBD; no valid replacement; no status change | blocked: unknown date/start; no mutation | N18/E18; timeValid=false     |
| 401873183 | 18        | Pittsburgh Steelers at Baltimore Ravens       | 2027-01-10T05:00:00Z | TBD; no valid replacement; no status change | blocked: unknown date/start; no mutation | N18/E18; timeValid=false     |
| 401873187 | 18        | Tennessee Titans at Houston Texans            | 2027-01-10T05:00:00Z | TBD; no valid replacement; no status change | blocked: unknown date/start; no mutation | N18/E18; timeValid=false     |
| 401872910 | Wild card | TBD at TBD                                    | absent               | TBD; no valid replacement; no status change | withheld: unnamed opponents/start        | P/Q/R; timeValid=false       |
| 401872911 | Wild card | TBD at TBD                                    | absent               | TBD; no valid replacement; no status change | withheld: unnamed opponents/start        | P/Q/R; timeValid=false       |
| 401872912 | Wild card | TBD at TBD                                    | absent               | TBD; no valid replacement; no status change | withheld: unnamed opponents/start        | P/Q/R; timeValid=false       |
| 401872913 | Wild card | TBD at TBD                                    | absent               | TBD; no valid replacement; no status change | withheld: unnamed opponents/start        | P/Q/R; timeValid=false       |
| 401872914 | Wild card | TBD at TBD                                    | absent               | TBD; no valid replacement; no status change | withheld: unnamed opponents/start        | P/Q/R; timeValid=false       |
| 401872915 | Wild card | TBD at TBD                                    | absent               | TBD; no valid replacement; no status change | withheld: unnamed opponents/start        | P/Q/R; timeValid=false       |

## Resume and validation

Branch `t3/audit-nfl-late-season-schedule-5`, existing isolated checkout.
Rebased onto `8ef58a862d69d0e21c5cbfa89c57fc2192334861` after main advanced. Prior NFL PRs #220 and #223 merged; no open NFL PR found.
Merged NCAAF #239 used December 2 .1; NCAAM #240 used .2; this retains .3.
The shared seed-version conflict was resolved without regressing main.
Raw provider and official responses are retained in the checkout Git directory
under `nfl-20261202`. No persistent infrastructure, merge or deployment.

Validation results and exact PR head are recorded in the PR body. Remaining:
revisit 24 placeholders and playoff slots after confirmed announcements; address
the unknown-kickoff product gap separately. Counts and identities unchanged.
