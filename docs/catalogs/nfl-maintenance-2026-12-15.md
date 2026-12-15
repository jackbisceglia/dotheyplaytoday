# NFL maintenance — December 15, 2026

Coverage: all 32 supported teams; December 15–28 America/New_York inclusive
(32 games), plus all remaining regular-season games and the nearest incomplete
postseason round. All sources retrieved December 15, 2026. Activation occurred
November 17; prior November 17/19 and December 2 ledgers were reviewed.

## Decisions

Replace four Week 16 midnight placeholders with announced starts, preserving
UUIDs, source IDs, participants, active status and both team feed associations:
Bengals at Colts December 26 4:30 p.m. EST; Commanders at Vikings December 26
8 p.m. EST; Buccaneers at Falcons and Panthers at Steelers December 27 1 p.m.
EST. EST is UTC−05:00. A is the dated official assignment; E16 independently
confirms all four instants with competition timeValid=true. B reports the same
NFL announcement and is corroboration, not an independent originating announcement.
The remaining 28 window games agree with official schedules and ESPN. No
postponements or cancellations are indicated. Future provider screening reveals
no additional confirmed changes.

**Product blocker:** 20 active midnight placeholders remain: four Week 17 and
sixteen Week 18. N17/N18 show TBD, E17/E18 report timeValid=false, and the
original official release D leaves these slots unassigned. These three routes
provide no confirmed replacement dates/times. Stored Sunday dates are not
confirmed assignments. Event schema/database require startsAt and allow only
active/cancelled. Sports seed feed edges are additive; omission does not remove
persisted events. No truthful catalog-only correction exists until kickoff is
announced or a separate product change supports unknown starts and reconciles
stored events. These remain defects, not verified midnight kickoffs; no false
cancellations or deletions are made.

Six wild-card slots remain withheld: P lists unnamed slots, Q has TBD opponents
and timeValid=false, R redirects to the regular-season schedule. These three
routes yield no confirmed fixture. P also leaves later-round participants unnamed.
No postseason teams inferred from standings.

## Evidence and provenance

All retrieved 2026-12-15. Live schedule/provider pages do not state publication
dates. A and B were published 2026-12-14; D was released 2026-05-14. References
in every ledger row resolve to these full URLs.

- A: https://media.nfl.com/news-and-releases/nfl-finalizes-network-assignments-for-week-16 — official final Week 16 schedule and four assignments.
- B: https://fbschedules.com/nfl-schedule-2026-week-16-tv-slate-finalized/ — Kevin Kelley reporting the NFL announcement, consistent with A.
- D: https://media.nfl.com/content/dam/communications/football-communications/2026/news/05%2014%2026%20-%202026%20NFL%20Schedule%20-%20By%20Week.pdf — original TBD slots; superseded by A for Week 16.
- P: https://fbschedules.com/nfl-playoff-schedule/ — unnamed playoff slots.
- Q: https://site.api.espn.com/apis/site/v2/sports/football/nfl/scoreboard?dates=2026&seasontype=3&week=1&limit=1000 — six unconfirmed wild-card slots.
- R: https://www.nfl.com/schedules/2026/post1/ — redirects to regular-season schedule.

- N15: https://www.nfl.com/schedules/2026/by-week/week-15 — official schedule, retrieved and read.
- E15: https://site.api.espn.com/apis/site/v2/sports/football/nfl/scoreboard?dates=2026&seasontype=2&week=15&limit=1000 — independent provider starts, status and competition timeValid.

- E16: https://site.api.espn.com/apis/site/v2/sports/football/nfl/scoreboard?dates=2026&seasontype=2&week=16&limit=1000 — independent provider starts, status and competition timeValid.

- N17: https://www.nfl.com/schedules/2026/by-week/week-17 — official schedule, retrieved and read.
- E17: https://site.api.espn.com/apis/site/v2/sports/football/nfl/scoreboard?dates=2026&seasontype=2&week=17&limit=1000 — independent provider starts, status and competition timeValid.

- N18: https://www.nfl.com/schedules/2026/by-week/week-18 — official schedule, retrieved and read.
- E18: https://site.api.espn.com/apis/site/v2/sports/football/nfl/scoreboard?dates=2026&seasontype=2&week=18&limit=1000 — independent provider starts, status and competition timeValid.

## Per-game ledger

Existing rows are active. UUID is `00000000-0000-4000-8000-000<ID>`;
source ID is `sports_game:espn:<UUID>`. Participants remain as listed (away at
home). Dates/starts are UTC, including the next UTC date for evening EST games.
Week 17 confirmed rows are provider screening; Week 15/16 and unconfirmed
rows also have official corroboration. Unconfirmed rows retain their current
catalog values only because of the product blocker above.

| ESPN ID   | Week      | Participants                                  | Current UTC          | Proposed UTC/status                        | Decision                 | Evidence/claim                         |
| --------- | --------- | --------------------------------------------- | -------------------- | ------------------------------------------ | ------------------------ | -------------------------------------- |
| 401873124 | 15        | San Francisco 49ers at Los Angeles Chargers   | 2026-12-18T01:15:00Z | 2026-12-18T01:15:00Z; active               | unchanged                | N15/E15; timeValid=true                |
| 401873125 | 15        | Seattle Seahawks at Philadelphia Eagles       | 2026-12-19T22:00:00Z | 2026-12-19T22:00:00Z; active               | unchanged                | N15/E15; timeValid=true                |
| 401873126 | 15        | Chicago Bears at Buffalo Bills                | 2026-12-20T01:20:00Z | 2026-12-20T01:20:00Z; active               | unchanged                | N15/E15; timeValid=true                |
| 401873133 | 15        | Miami Dolphins at Green Bay Packers           | 2026-12-20T18:00:00Z | 2026-12-20T18:00:00Z; active               | unchanged                | N15/E15; timeValid=true                |
| 401873131 | 15        | Indianapolis Colts at Tennessee Titans        | 2026-12-20T18:00:00Z | 2026-12-20T18:00:00Z; active               | unchanged                | N15/E15; timeValid=true                |
| 401873130 | 15        | Cleveland Browns at New York Giants           | 2026-12-20T18:00:00Z | 2026-12-20T18:00:00Z; active               | unchanged                | N15/E15; timeValid=true                |
| 401873128 | 15        | Baltimore Ravens at Pittsburgh Steelers       | 2026-12-20T18:00:00Z | 2026-12-20T18:00:00Z; active               | unchanged                | N15/E15; timeValid=true                |
| 401873134 | 15        | New Orleans Saints at Tampa Bay Buccaneers    | 2026-12-20T18:00:00Z | 2026-12-20T18:00:00Z; active               | unchanged                | N15/E15; timeValid=true                |
| 401873127 | 15        | Atlanta Falcons at Washington Commanders      | 2026-12-20T18:00:00Z | 2026-12-20T18:00:00Z; active               | unchanged                | N15/E15; timeValid=true                |
| 401873129 | 15        | Cincinnati Bengals at Carolina Panthers       | 2026-12-20T18:00:00Z | 2026-12-20T18:00:00Z; active               | unchanged                | N15/E15; timeValid=true                |
| 401873132 | 15        | Jacksonville Jaguars at Houston Texans        | 2026-12-20T18:00:00Z | 2026-12-20T18:00:00Z; active               | unchanged                | N15/E15; timeValid=true                |
| 401873135 | 15        | New York Jets at Arizona Cardinals            | 2026-12-20T21:05:00Z | 2026-12-20T21:05:00Z; active               | unchanged                | N15/E15; timeValid=true                |
| 401873137 | 15        | Denver Broncos at Las Vegas Raiders           | 2026-12-20T21:25:00Z | 2026-12-20T21:25:00Z; active               | unchanged                | N15/E15; timeValid=true                |
| 401873136 | 15        | Dallas Cowboys at Los Angeles Rams            | 2026-12-20T21:25:00Z | 2026-12-20T21:25:00Z; active               | unchanged                | N15/E15; timeValid=true                |
| 401873138 | 15        | Detroit Lions at Minnesota Vikings            | 2026-12-21T01:20:00Z | 2026-12-21T01:20:00Z; active               | unchanged                | N15/E15; timeValid=true                |
| 401873139 | 15        | New England Patriots at Kansas City Chiefs    | 2026-12-22T01:15:00Z | 2026-12-22T01:15:00Z; active               | unchanged                | N15/E15; timeValid=true                |
| 401873140 | 16        | Houston Texans at Philadelphia Eagles         | 2026-12-25T01:15:00Z | 2026-12-25T01:15:00Z; active               | unchanged                | A/E16; B corroborates; timeValid=true  |
| 401873141 | 16        | Green Bay Packers at Chicago Bears            | 2026-12-25T18:00:00Z | 2026-12-25T18:00:00Z; active               | unchanged                | A/E16; B corroborates; timeValid=true  |
| 401873142 | 16        | Buffalo Bills at Denver Broncos               | 2026-12-25T21:30:00Z | 2026-12-25T21:30:00Z; active               | unchanged                | A/E16; B corroborates; timeValid=true  |
| 401873143 | 16        | Los Angeles Rams at Seattle Seahawks          | 2026-12-26T01:15:00Z | 2026-12-26T01:15:00Z; active               | unchanged                | A/E16; B corroborates; timeValid=true  |
| 401873145 | 16        | Cincinnati Bengals at Indianapolis Colts      | 2026-12-27T05:00:00Z | 2026-12-26T21:30:00Z; active               | verified correction      | A/E16; B corroborates; timeValid=true  |
| 401873147 | 16        | Washington Commanders at Minnesota Vikings    | 2026-12-27T05:00:00Z | 2026-12-27T01:00:00Z; active               | verified correction      | A/E16; B corroborates; timeValid=true  |
| 401873146 | 16        | Tampa Bay Buccaneers at Atlanta Falcons       | 2026-12-27T05:00:00Z | 2026-12-27T18:00:00Z; active               | verified correction      | A/E16; B corroborates; timeValid=true  |
| 401873150 | 16        | Los Angeles Chargers at Miami Dolphins        | 2026-12-27T18:00:00Z | 2026-12-27T18:00:00Z; active               | unchanged                | A/E16; B corroborates; timeValid=true  |
| 401873148 | 16        | Arizona Cardinals at New Orleans Saints       | 2026-12-27T18:00:00Z | 2026-12-27T18:00:00Z; active               | unchanged                | A/E16; B corroborates; timeValid=true  |
| 401873151 | 16        | New England Patriots at New York Jets         | 2026-12-27T18:00:00Z | 2026-12-27T18:00:00Z; active               | unchanged                | A/E16; B corroborates; timeValid=true  |
| 401873144 | 16        | Carolina Panthers at Pittsburgh Steelers      | 2026-12-27T05:00:00Z | 2026-12-27T18:00:00Z; active               | verified correction      | A/E16; B corroborates; timeValid=true  |
| 401873149 | 16        | Cleveland Browns at Baltimore Ravens          | 2026-12-27T18:00:00Z | 2026-12-27T18:00:00Z; active               | unchanged                | A/E16; B corroborates; timeValid=true  |
| 401873152 | 16        | Tennessee Titans at Las Vegas Raiders         | 2026-12-27T21:05:00Z | 2026-12-27T21:05:00Z; active               | unchanged                | A/E16; B corroborates; timeValid=true  |
| 401873153 | 16        | San Francisco 49ers at Kansas City Chiefs     | 2026-12-27T21:25:00Z | 2026-12-27T21:25:00Z; active               | unchanged                | A/E16; B corroborates; timeValid=true  |
| 401873154 | 16        | Jacksonville Jaguars at Dallas Cowboys        | 2026-12-28T01:20:00Z | 2026-12-28T01:20:00Z; active               | unchanged                | A/E16; B corroborates; timeValid=true  |
| 401873155 | 16        | New York Giants at Detroit Lions              | 2026-12-29T01:15:00Z | 2026-12-29T01:15:00Z; active               | unchanged                | A/E16; B corroborates; timeValid=true  |
| 401873156 | 17        | Baltimore Ravens at Cincinnati Bengals        | 2027-01-01T01:15:00Z | 2027-01-01T01:15:00Z; active               | unchanged                | E17 provider screening; timeValid=true |
| 401873157 | 17        | Denver Broncos at New England Patriots        | 2027-01-03T05:00:00Z | Date/start TBD; no mutation                | blocked: unknown kickoff | N17/E17/D; timeValid=false             |
| 401873158 | 17        | Kansas City Chiefs at Los Angeles Chargers    | 2027-01-03T05:00:00Z | Date/start TBD; no mutation                | blocked: unknown kickoff | N17/E17/D; timeValid=false             |
| 401873159 | 17        | Los Angeles Rams at Tampa Bay Buccaneers      | 2027-01-03T05:00:00Z | Date/start TBD; no mutation                | blocked: unknown kickoff | N17/E17/D; timeValid=false             |
| 401873160 | 17        | Washington Commanders at Jacksonville Jaguars | 2027-01-03T05:00:00Z | Date/start TBD; no mutation                | blocked: unknown kickoff | N17/E17/D; timeValid=false             |
| 401873164 | 17        | New Orleans Saints at Atlanta Falcons         | 2027-01-03T18:00:00Z | 2027-01-03T18:00:00Z; active               | unchanged                | E17 provider screening; timeValid=true |
| 401873162 | 17        | Indianapolis Colts at Cleveland Browns        | 2027-01-03T18:00:00Z | 2027-01-03T18:00:00Z; active               | unchanged                | E17 provider screening; timeValid=true |
| 401873165 | 17        | New York Giants at Dallas Cowboys             | 2027-01-03T18:00:00Z | 2027-01-03T18:00:00Z; active               | unchanged                | E17 provider screening; timeValid=true |
| 401873166 | 17        | Pittsburgh Steelers at Tennessee Titans       | 2027-01-03T18:00:00Z | 2027-01-03T18:00:00Z; active               | unchanged                | E17 provider screening; timeValid=true |
| 401873161 | 17        | Buffalo Bills at Miami Dolphins               | 2027-01-03T18:00:00Z | 2027-01-03T18:00:00Z; active               | unchanged                | E17 provider screening; timeValid=true |
| 401873163 | 17        | Minnesota Vikings at New York Jets            | 2027-01-03T18:00:00Z | 2027-01-03T18:00:00Z; active               | unchanged                | E17 provider screening; timeValid=true |
| 401873167 | 17        | Seattle Seahawks at Carolina Panthers         | 2027-01-03T18:00:00Z | 2027-01-03T18:00:00Z; active               | unchanged                | E17 provider screening; timeValid=true |
| 401873168 | 17        | Las Vegas Raiders at Arizona Cardinals        | 2027-01-03T21:05:00Z | 2027-01-03T21:05:00Z; active               | unchanged                | E17 provider screening; timeValid=true |
| 401873169 | 17        | Detroit Lions at Chicago Bears                | 2027-01-03T21:25:00Z | 2027-01-03T21:25:00Z; active               | unchanged                | E17 provider screening; timeValid=true |
| 401873170 | 17        | Philadelphia Eagles at San Francisco 49ers    | 2027-01-04T01:20:00Z | 2027-01-04T01:20:00Z; active               | unchanged                | E17 provider screening; timeValid=true |
| 401873171 | 17        | Houston Texans at Green Bay Packers           | 2027-01-05T01:15:00Z | 2027-01-05T01:15:00Z; active               | unchanged                | E17 provider screening; timeValid=true |
| 401873181 | 18        | New York Jets at Buffalo Bills                | 2027-01-10T05:00:00Z | Date/start TBD; no mutation                | blocked: unknown kickoff | N18/E18/D; timeValid=false             |
| 401873174 | 18        | Cleveland Browns at Cincinnati Bengals        | 2027-01-10T05:00:00Z | Date/start TBD; no mutation                | blocked: unknown kickoff | N18/E18/D; timeValid=false             |
| 401873179 | 18        | Los Angeles Chargers at Denver Broncos        | 2027-01-10T05:00:00Z | Date/start TBD; no mutation                | blocked: unknown kickoff | N18/E18/D; timeValid=false             |
| 401873176 | 18        | Detroit Lions at Green Bay Packers            | 2027-01-10T05:00:00Z | Date/start TBD; no mutation                | blocked: unknown kickoff | N18/E18/D; timeValid=false             |
| 401873177 | 18        | Jacksonville Jaguars at Indianapolis Colts    | 2027-01-10T05:00:00Z | Date/start TBD; no mutation                | blocked: unknown kickoff | N18/E18/D; timeValid=false             |
| 401873178 | 18        | Las Vegas Raiders at Kansas City Chiefs       | 2027-01-10T05:00:00Z | Date/start TBD; no mutation                | blocked: unknown kickoff | N18/E18/D; timeValid=false             |
| 401873185 | 18        | Seattle Seahawks at Los Angeles Rams          | 2027-01-10T05:00:00Z | Date/start TBD; no mutation                | blocked: unknown kickoff | N18/E18/D; timeValid=false             |
| 401873173 | 18        | Chicago Bears at Minnesota Vikings            | 2027-01-10T05:00:00Z | Date/start TBD; no mutation                | blocked: unknown kickoff | N18/E18/D; timeValid=false             |
| 401873180 | 18        | Miami Dolphins at New England Patriots        | 2027-01-10T05:00:00Z | Date/start TBD; no mutation                | blocked: unknown kickoff | N18/E18/D; timeValid=false             |
| 401873186 | 18        | Tampa Bay Buccaneers at New Orleans Saints    | 2027-01-10T05:00:00Z | Date/start TBD; no mutation                | blocked: unknown kickoff | N18/E18/D; timeValid=false             |
| 401873182 | 18        | Philadelphia Eagles at New York Giants        | 2027-01-10T05:00:00Z | Date/start TBD; no mutation                | blocked: unknown kickoff | N18/E18/D; timeValid=false             |
| 401873184 | 18        | San Francisco 49ers at Arizona Cardinals      | 2027-01-10T05:00:00Z | Date/start TBD; no mutation                | blocked: unknown kickoff | N18/E18/D; timeValid=false             |
| 401873175 | 18        | Dallas Cowboys at Washington Commanders       | 2027-01-10T05:00:00Z | Date/start TBD; no mutation                | blocked: unknown kickoff | N18/E18/D; timeValid=false             |
| 401873172 | 18        | Atlanta Falcons at Carolina Panthers          | 2027-01-10T05:00:00Z | Date/start TBD; no mutation                | blocked: unknown kickoff | N18/E18/D; timeValid=false             |
| 401873183 | 18        | Pittsburgh Steelers at Baltimore Ravens       | 2027-01-10T05:00:00Z | Date/start TBD; no mutation                | blocked: unknown kickoff | N18/E18/D; timeValid=false             |
| 401873187 | 18        | Tennessee Titans at Houston Texans            | 2027-01-10T05:00:00Z | Date/start TBD; no mutation                | blocked: unknown kickoff | N18/E18/D; timeValid=false             |
| 401872910 | Wild card | TBD at TBD                                    | absent               | Withheld; opponents/date/start unconfirmed | missing evidence         | P/Q/R; Q timeValid=false               |
| 401872911 | Wild card | TBD at TBD                                    | absent               | Withheld; opponents/date/start unconfirmed | missing evidence         | P/Q/R; Q timeValid=false               |
| 401872912 | Wild card | TBD at TBD                                    | absent               | Withheld; opponents/date/start unconfirmed | missing evidence         | P/Q/R; Q timeValid=false               |
| 401872913 | Wild card | TBD at TBD                                    | absent               | Withheld; opponents/date/start unconfirmed | missing evidence         | P/Q/R; Q timeValid=false               |
| 401872914 | Wild card | TBD at TBD                                    | absent               | Withheld; opponents/date/start unconfirmed | missing evidence         | P/Q/R; Q timeValid=false               |
| 401872915 | Wild card | TBD at TBD                                    | absent               | Withheld; opponents/date/start unconfirmed | missing evidence         | P/Q/R; Q timeValid=false               |

## Resume and validation

Branch `chore/maintain-nfl-schedule-2`, scheduled isolated checkout. Base/main
`48b1eb442e99753c77c7dc40ef3383479c2adec3`. No open same-league PR existed;
previous NFL PRs #220, #223 and #241 are merged. Latest main NFL revision was
`2026-12-02.1`; this correction uses `2026-12-15.1`. No shared version edit.
Provider snapshots and pre-edit catalog are saved locally under
`/tmp/nfl-maintenance-2026-12-15/`; this checked-in ledger preserves decisions
and source URLs independently of temporary snapshots. PR body records final
head SHA and check results. Remaining work after publication: revisit Week 17,
Week 18 and playoff assignments; resolve unknown-start product gap separately.

Sequential validation passed:

- `pnpm --filter @dtpt/core build`
- `pnpm --filter @dtpt/data typecheck`
- `pnpm --filter @dtpt/data test` — 13 files passed, one skipped; 100 tests passed, two skipped.
- `pnpm lint`
- `pnpm typecheck`
- `git diff --check`

Initial core build lacked dependencies; `pnpm install --frozen-lockfile` restored
them without manifest/lockfile changes. Initial workspace typecheck lacked API,
data and jobs dist imports; sequential `pnpm --filter @dtpt/api build`,
`pnpm --filter @dtpt/data build`, and `pnpm --filter @dtpt/jobs build` generated
them, then `pnpm typecheck` passed. Existing Effect suggestions are non-failing.
Both skipped optional database integration cases require `UFC_TEST_DATABASE_URL`,
which is unavailable. No production or integration database was touched.
A one-off data audit also checked each changed UTC instant against ESPN and
America/New_York conversion, and verified two existing feed references per game.
Event counts are unchanged; no count assertions needed updating.
