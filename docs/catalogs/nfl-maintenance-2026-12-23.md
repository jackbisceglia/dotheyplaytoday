# NFL maintenance — December 23, 2026

Coverage: all 32 teams, December 23–January 5 America/New_York (32 games), plus Week 18 and postseason screening. Five in-place kickoff corrections; identities, participants, statuses and feeds preserved. EST is UTC minus five hours. No cancellation evidence found.

Sixteen Week 18 active midnight placeholders remain a product blocker: required startsAt and active/cancelled cannot truthfully represent unknown kickoff. Omission cannot remove persisted events. No false cancellations or deletions. Prior November 17 and December 15 ledgers describe the same gap. Revisit assignments and resolve unknown-start support separately.

Sources retrieved December 23, 2026. Live pages have no publication date. A and B published December 22; D published May 14. ESPN is independent provider confirmation. B reports A and is corroboration, not an independent originating announcement.

- A: https://media.nfl.com/news-and-releases/nfl-finalizes-week-17-schedule--broncos-patriots-to-sunday-night
- B: https://fbschedules.com/nfl-schedule-2026-week-17-tv-slate-finalized/
- D: https://media.nfl.com/content/dam/communications/football-communications/2026/news/05%2014%2026%20-%202026%20NFL%20Schedule%20-%20By%20Week.pdf
- P: https://fbschedules.com/nfl-playoff-schedule/
- Q: https://site.api.espn.com/apis/site/v2/sports/football/nfl/scoreboard?dates=2026&seasontype=3&week=1&limit=1000
- R: https://www.nfl.com/schedules/2026/post1/

Week 18: N18, E18 and original schedule D leave assignments unresolved. Playoffs: P shows a provisional standings picture, not confirmed fixtures; Q has invalid TBD slots; R redirects to regular-season schedule. No postseason teams inferred. These three routes yield no qualifying addition.

- N16: https://www.nfl.com/schedules/2026/by-week/week-16
- E16: https://site.api.espn.com/apis/site/v2/sports/football/nfl/scoreboard?dates=2026&seasontype=2&week=16&limit=1000
- N17: https://www.nfl.com/schedules/2026/by-week/week-17
- E17: https://site.api.espn.com/apis/site/v2/sports/football/nfl/scoreboard?dates=2026&seasontype=2&week=17&limit=1000
- N18: https://www.nfl.com/schedules/2026/by-week/week-18
- E18: https://site.api.espn.com/apis/site/v2/sports/football/nfl/scoreboard?dates=2026&seasontype=2&week=18&limit=1000

Current/proposed starts are UTC; existing status active. Provider ID identifies the preserved UUID and source ID.

| ESPN ID | Week | Participants | Current | Proposed | Decision | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| 401873140 | 16 | Houston Texans at Philadelphia Eagles | 2026-12-25T01:15:00Z | 2026-12-25T01:15:00Z | unchanged | E16; timeValid=True; N16 |
| 401873141 | 16 | Green Bay Packers at Chicago Bears | 2026-12-25T18:00:00Z | 2026-12-25T18:00:00Z | unchanged | E16; timeValid=True; N16 |
| 401873142 | 16 | Buffalo Bills at Denver Broncos | 2026-12-25T21:30:00Z | 2026-12-25T21:30:00Z | unchanged | E16; timeValid=True; N16 |
| 401873143 | 16 | Los Angeles Rams at Seattle Seahawks | 2026-12-26T01:15:00Z | 2026-12-26T01:15:00Z | unchanged | E16; timeValid=True; N16 |
| 401873145 | 16 | Cincinnati Bengals at Indianapolis Colts | 2026-12-26T21:30:00Z | 2026-12-26T21:30:00Z | unchanged | E16; timeValid=True; N16 |
| 401873147 | 16 | Washington Commanders at Minnesota Vikings | 2026-12-27T01:00:00Z | 2026-12-27T01:00:00Z | unchanged | E16; timeValid=True; N16 |
| 401873146 | 16 | Tampa Bay Buccaneers at Atlanta Falcons | 2026-12-27T18:00:00Z | 2026-12-27T18:00:00Z | unchanged | E16; timeValid=True; N16 |
| 401873150 | 16 | Los Angeles Chargers at Miami Dolphins | 2026-12-27T18:00:00Z | 2026-12-27T18:00:00Z | unchanged | E16; timeValid=True; N16 |
| 401873148 | 16 | Arizona Cardinals at New Orleans Saints | 2026-12-27T18:00:00Z | 2026-12-27T18:00:00Z | unchanged | E16; timeValid=True; N16 |
| 401873151 | 16 | New England Patriots at New York Jets | 2026-12-27T18:00:00Z | 2026-12-27T18:00:00Z | unchanged | E16; timeValid=True; N16 |
| 401873144 | 16 | Carolina Panthers at Pittsburgh Steelers | 2026-12-27T18:00:00Z | 2026-12-27T18:00:00Z | unchanged | E16; timeValid=True; N16 |
| 401873149 | 16 | Cleveland Browns at Baltimore Ravens | 2026-12-27T18:00:00Z | 2026-12-27T18:00:00Z | unchanged | E16; timeValid=True; N16 |
| 401873152 | 16 | Tennessee Titans at Las Vegas Raiders | 2026-12-27T21:05:00Z | 2026-12-27T21:05:00Z | unchanged | E16; timeValid=True; N16 |
| 401873153 | 16 | San Francisco 49ers at Kansas City Chiefs | 2026-12-27T21:25:00Z | 2026-12-27T21:25:00Z | unchanged | E16; timeValid=True; N16 |
| 401873154 | 16 | Jacksonville Jaguars at Dallas Cowboys | 2026-12-28T01:20:00Z | 2026-12-28T01:20:00Z | unchanged | E16; timeValid=True; N16 |
| 401873155 | 16 | New York Giants at Detroit Lions | 2026-12-29T01:15:00Z | 2026-12-29T01:15:00Z | unchanged | E16; timeValid=True; N16 |
| 401873156 | 17 | Baltimore Ravens at Cincinnati Bengals | 2027-01-01T01:15:00Z | 2027-01-01T01:15:00Z | unchanged | E17; timeValid=True; A |
| 401873160 | 17 | Washington Commanders at Jacksonville Jaguars | 2027-01-03T05:00:00Z | 2027-01-02T21:30:00Z | verified correction | E17; timeValid=True; A |
| 401873158 | 17 | Kansas City Chiefs at Los Angeles Chargers | 2027-01-03T05:00:00Z | 2027-01-03T01:00:00Z | verified correction | E17; timeValid=True; A |
| 401873164 | 17 | New Orleans Saints at Atlanta Falcons | 2027-01-03T18:00:00Z | 2027-01-03T18:00:00Z | unchanged | E17; timeValid=True; A |
| 401873162 | 17 | Indianapolis Colts at Cleveland Browns | 2027-01-03T18:00:00Z | 2027-01-03T18:00:00Z | unchanged | E17; timeValid=True; A |
| 401873165 | 17 | New York Giants at Dallas Cowboys | 2027-01-03T18:00:00Z | 2027-01-03T18:00:00Z | unchanged | E17; timeValid=True; A |
| 401873166 | 17 | Pittsburgh Steelers at Tennessee Titans | 2027-01-03T18:00:00Z | 2027-01-03T18:00:00Z | unchanged | E17; timeValid=True; A |
| 401873161 | 17 | Buffalo Bills at Miami Dolphins | 2027-01-03T18:00:00Z | 2027-01-03T18:00:00Z | unchanged | E17; timeValid=True; A |
| 401873163 | 17 | Minnesota Vikings at New York Jets | 2027-01-03T18:00:00Z | 2027-01-03T18:00:00Z | unchanged | E17; timeValid=True; A |
| 401873159 | 17 | Los Angeles Rams at Tampa Bay Buccaneers | 2027-01-03T05:00:00Z | 2027-01-03T18:00:00Z | verified correction | E17; timeValid=True; A |
| 401873167 | 17 | Seattle Seahawks at Carolina Panthers | 2027-01-03T18:00:00Z | 2027-01-03T18:00:00Z | unchanged | E17; timeValid=True; A |
| 401873168 | 17 | Las Vegas Raiders at Arizona Cardinals | 2027-01-03T21:05:00Z | 2027-01-03T21:05:00Z | unchanged | E17; timeValid=True; A |
| 401873169 | 17 | Detroit Lions at Chicago Bears | 2027-01-03T21:25:00Z | 2027-01-03T21:25:00Z | unchanged | E17; timeValid=True; A |
| 401873170 | 17 | Philadelphia Eagles at San Francisco 49ers | 2027-01-04T01:20:00Z | 2027-01-03T21:25:00Z | verified correction | E17; timeValid=True; A |
| 401873157 | 17 | Denver Broncos at New England Patriots | 2027-01-03T05:00:00Z | 2027-01-04T01:20:00Z | verified correction | E17; timeValid=True; A |
| 401873171 | 17 | Houston Texans at Green Bay Packers | 2027-01-05T01:15:00Z | 2027-01-05T01:15:00Z | unchanged | E17; timeValid=True; A |
| 401873181 | 18 | New York Jets at Buffalo Bills | 2027-01-10T05:00:00Z | TBD; no mutation | blocked unknown kickoff | E18; timeValid=False; N18 |
| 401873174 | 18 | Cleveland Browns at Cincinnati Bengals | 2027-01-10T05:00:00Z | TBD; no mutation | blocked unknown kickoff | E18; timeValid=False; N18 |
| 401873179 | 18 | Los Angeles Chargers at Denver Broncos | 2027-01-10T05:00:00Z | TBD; no mutation | blocked unknown kickoff | E18; timeValid=False; N18 |
| 401873176 | 18 | Detroit Lions at Green Bay Packers | 2027-01-10T05:00:00Z | TBD; no mutation | blocked unknown kickoff | E18; timeValid=False; N18 |
| 401873177 | 18 | Jacksonville Jaguars at Indianapolis Colts | 2027-01-10T05:00:00Z | TBD; no mutation | blocked unknown kickoff | E18; timeValid=False; N18 |
| 401873178 | 18 | Las Vegas Raiders at Kansas City Chiefs | 2027-01-10T05:00:00Z | TBD; no mutation | blocked unknown kickoff | E18; timeValid=False; N18 |
| 401873185 | 18 | Seattle Seahawks at Los Angeles Rams | 2027-01-10T05:00:00Z | TBD; no mutation | blocked unknown kickoff | E18; timeValid=False; N18 |
| 401873173 | 18 | Chicago Bears at Minnesota Vikings | 2027-01-10T05:00:00Z | TBD; no mutation | blocked unknown kickoff | E18; timeValid=False; N18 |
| 401873180 | 18 | Miami Dolphins at New England Patriots | 2027-01-10T05:00:00Z | TBD; no mutation | blocked unknown kickoff | E18; timeValid=False; N18 |
| 401873186 | 18 | Tampa Bay Buccaneers at New Orleans Saints | 2027-01-10T05:00:00Z | TBD; no mutation | blocked unknown kickoff | E18; timeValid=False; N18 |
| 401873182 | 18 | Philadelphia Eagles at New York Giants | 2027-01-10T05:00:00Z | TBD; no mutation | blocked unknown kickoff | E18; timeValid=False; N18 |
| 401873184 | 18 | San Francisco 49ers at Arizona Cardinals | 2027-01-10T05:00:00Z | TBD; no mutation | blocked unknown kickoff | E18; timeValid=False; N18 |
| 401873175 | 18 | Dallas Cowboys at Washington Commanders | 2027-01-10T05:00:00Z | TBD; no mutation | blocked unknown kickoff | E18; timeValid=False; N18 |
| 401873172 | 18 | Atlanta Falcons at Carolina Panthers | 2027-01-10T05:00:00Z | TBD; no mutation | blocked unknown kickoff | E18; timeValid=False; N18 |
| 401873183 | 18 | Pittsburgh Steelers at Baltimore Ravens | 2027-01-10T05:00:00Z | TBD; no mutation | blocked unknown kickoff | E18; timeValid=False; N18 |
| 401873187 | 18 | Tennessee Titans at Houston Texans | 2027-01-10T05:00:00Z | TBD; no mutation | blocked unknown kickoff | E18; timeValid=False; N18 |
| 401872910 | Wild card | TBD at TBD | absent | withheld | missing confirmed opponents/start | P/Q/R; timeValid=false |
| 401872911 | Wild card | TBD at TBD | absent | withheld | missing confirmed opponents/start | P/Q/R; timeValid=false |
| 401872912 | Wild card | TBD at TBD | absent | withheld | missing confirmed opponents/start | P/Q/R; timeValid=false |
| 401872913 | Wild card | TBD at TBD | absent | withheld | missing confirmed opponents/start | P/Q/R; timeValid=false |
| 401872914 | Wild card | TBD at TBD | absent | withheld | missing confirmed opponents/start | P/Q/R; timeValid=false |
| 401872915 | Wild card | TBD at TBD | absent | withheld | missing confirmed opponents/start | P/Q/R; timeValid=false |

Base/head before changes: `4e4ba04a0f0238da79dc3b1fa4c49f00da890256`. Branch `chore/audit-nfl-schedule-11`. Prior NFL PR #293 merged; no open same-league maintenance PR found. Raw provider snapshots: `/tmp/nfl-2026-12-23`. Validation and final head recorded in PR.
