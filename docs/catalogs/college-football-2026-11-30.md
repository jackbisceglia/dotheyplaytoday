# College football schedule refresh — November 30, 2026

Coverage: November 30–December 13 inclusive in America/New_York, plus newly
confirmed future games in all 112 supported team feeds and the ESPN postseason
scoreboard. Eight-conference football membership is unchanged. All sources below
were retrieved November 30, 2026; provider/listing publication dates are not supplied.

Base: `a61e772416c4152b2a0a433c20b8d13943abef28` (main fetched again before the
seed bump). Prior PR #224 is merged; no open same-league PR was found. Work branch:
`t3/verify-ncaaf-schedule-2`. The main seed version was `2026-11-29.3`, including
other leagues' merged changes; this update uses `2026-11-30.1`.

## Verified addition

ESPN 401874049: previously absent; add North Dakota State Bison at New Mexico
Lobos, active, December 4 at 7 p.m. MST / 9 p.m. EST, or December 5 at
02:00 UTC. Both named participants already have supported subjects. Derived feed
associations attach the single event to both; existing identities are untouched.

- [Mountain West announcement](https://themw.com/news/2026/11/29/new-mexico-to-host-north-dakota-state-in-2026-mw-football-championship.aspx), published November 29 at 6:59:29 a.m. (site does not label timezone): confirms both opponents, New Mexico hosting, December 4 and 7 p.m. MT on FOX.
- [Albuquerque Journal](https://www.abqjournal.com/sports/its-official-new-mexico-set-for-rematch-with-north-dakota-state-in-mountain-west-title-game/3171321), Sean Reider, published November 29 at 9:30 a.m., modified 8:40 p.m.: reports the pairing and 7 p.m. Friday kickoff in Albuquerque. This is staff reporting, citing the conference announcement for the selection; it is not treated as a second independent origin for that announcement. ESPN independently corroborates the schedule/time.
- Both ESPN team feeds linked in the ledger below independently agree with the official release on participants and kickoff. Event and competition `timeValid` are explicitly true and both timestamps are `2026-12-05T02:00Z`; status is `STATUS_SCHEDULED`.
- The [earlier host announcement](https://themw.com/news/2026/11/28/new-mexico-to-host-2026-mw-football-championship.aspx), displayed publication November 27, left the visitor TBD. The newer explicit selection supersedes it. Older composite-schedule search leads mentioning 8 p.m. do not outweigh the current official 7 p.m. MT announcement and agreeing feeds.

## Upcoming game decision ledger

For unchanged rows, current and proposed participants/time are identical; all are
active in the catalog and scheduled in both team feeds. Every pair of appearances
agrees, both flags are true, and event/competition UTC timestamps match. No upcoming
catalog fixture disappeared, changed time/participants, or had a cancellation or
postponement in these feeds. Feed publication dates are unspecified; retrieval is
November 30. All 112 feeds loaded successfully. The previous regular-season
omissions and Pac-12 flex pairings were already resolved by the merged maintenance
PRs; this pass does not reinterpret completed games' actual kickoff timestamps.

| ESPN ID | Current → decision | Away at designated home | UTC start | Evidence (both team feeds) |
| --- | --- | --- | --- | --- |
| 401869542 | Stored → unchanged | San Diego State Aztecs at Boise State Broncos | 2026-12-05T01:00Z | [team 68](https://site.api.espn.com/apis/site/v2/sports/football/college-football/teams/68/schedule?season=2026), [team 21](https://site.api.espn.com/apis/site/v2/sports/football/college-football/teams/21/schedule?season=2026) |
| 401869533 | Stored → unchanged | Texas Tech Red Raiders at Utah Utes | 2026-12-05T01:00Z | [team 2641](https://site.api.espn.com/apis/site/v2/sports/football/college-football/teams/2641/schedule?season=2026), [team 254](https://site.api.espn.com/apis/site/v2/sports/football/college-football/teams/254/schedule?season=2026) |
| 401874049 | Absent → verified addition | North Dakota State Bison at New Mexico Lobos | 2026-12-05T02:00Z | [team 167](https://site.api.espn.com/apis/site/v2/sports/football/college-football/teams/167/schedule?season=2026), [team 2449](https://site.api.espn.com/apis/site/v2/sports/football/college-football/teams/2449/schedule?season=2026) |
| 401869536 | Stored → unchanged | Toledo Rockets at Buffalo Bulls | 2026-12-05T17:00Z | [team 2084](https://site.api.espn.com/apis/site/v2/sports/football/college-football/teams/2084/schedule?season=2026), [team 2649](https://site.api.espn.com/apis/site/v2/sports/football/college-football/teams/2649/schedule?season=2026) |
| 401858318 | Stored → unchanged | Wake Forest Demon Deacons at Miami Hurricanes | 2026-12-05T17:00Z | [team 2390](https://site.api.espn.com/apis/site/v2/sports/football/college-football/teams/2390/schedule?season=2026), [team 154](https://site.api.espn.com/apis/site/v2/sports/football/college-football/teams/154/schedule?season=2026) |
| 401869545 | Stored → unchanged | Texas Longhorns at Georgia Bulldogs | 2026-12-05T21:00Z | [team 61](https://site.api.espn.com/apis/site/v2/sports/football/college-football/teams/61/schedule?season=2026), [team 251](https://site.api.espn.com/apis/site/v2/sports/football/college-football/teams/251/schedule?season=2026) |
| 401869534 | Stored → unchanged | Indiana Hoosiers at UCLA Bruins | 2026-12-06T01:00Z | [team 84](https://site.api.espn.com/apis/site/v2/sports/football/college-football/teams/84/schedule?season=2026), [team 26](https://site.api.espn.com/apis/site/v2/sports/football/college-football/teams/26/schedule?season=2026) |
| 401869532 | Stored → unchanged | North Texas Mean Green at UTSA Roadrunners | 2026-12-06T01:00Z | [team 249](https://site.api.espn.com/apis/site/v2/sports/football/college-football/teams/249/schedule?season=2026), [team 2636](https://site.api.espn.com/apis/site/v2/sports/football/college-football/teams/2636/schedule?season=2026) |
| 401862844 | Stored → unchanged | Navy Midshipmen at Army Black Knights | 2026-12-12T20:00Z | [team 349](https://site.api.espn.com/apis/site/v2/sports/football/college-football/teams/349/schedule?season=2026), [team 2426](https://site.api.espn.com/apis/site/v2/sports/football/college-football/teams/2426/schedule?season=2026) |

## Withheld postseason slots

Three relevant routes were read: the [ESPN postseason scoreboard](https://site.api.espn.com/apis/site/v2/sports/football/college-football/scoreboard?dates=2026&seasontype=3&groups=80&limit=1000),
the [FBSchedules bowl listing](https://fbschedules.com/college-football-bowl-schedule/),
and the [official CFP schedule](https://collegefootballplayoff.com/sports/2018/8/31/cfp-games-schedule).
The latter two supply bowl/round dates and times but conference tie-ins, TBDs or
round slots rather than complete matchups. No bracket seed is a team. ESPN returned
25 postseason rows (through December 26), all with both participants TBD and no
event-level time-valid flag, although competition-level flags are true. This
response is not claimed to enumerate every later bowl; later listings also have
no complete pairings. No disputed named matchup is pending from this review.

The following rows are all absent and remain withheld for missing opponents and
missing event-level time confirmation. Dates below are provider slot values only,
not proposed notification starts; status is scheduled in the provider. Evidence
for each is the full postseason URL above, retrieved November 30. Celebration Bowl
is additionally outside supported coverage. Revisit actual selections in the next
maintenance pass; do not infer cancellations from absence.

| ESPN ID | Provider slot UTC | Participants | Decision |
| --- | --- | --- | --- |
| 401874421 | 2026-12-12T17:00Z | TBD / TBD | Missing evidence; withhold |
| 401874403 | 2026-12-15T22:30Z | TBD / TBD | Missing evidence; withhold |
| 401874404 | 2026-12-16T02:00Z | TBD / TBD | Missing evidence; withhold |
| 401932016 | 2026-12-17T00:30Z | TBD / TBD | Missing evidence; withhold |
| 401874405 | 2026-12-18T16:00Z | TBD / TBD | Missing evidence; withhold |
| 401874406 | 2026-12-18T19:30Z | TBD / TBD | Missing evidence; withhold |
| 401874295 | 2026-12-19T01:00Z | TBD / TBD | Missing evidence; withhold |
| 401874296 | 2026-12-19T17:00Z | TBD / TBD | Missing evidence; withhold |
| 401874297 | 2026-12-19T20:30Z | TBD / TBD | Missing evidence; withhold |
| 401874298 | 2026-12-20T00:30Z | TBD / TBD | Missing evidence; withhold |
| 401874407 | 2026-12-21T16:00Z | TBD / TBD | Missing evidence; withhold |
| 401874408 | 2026-12-21T19:30Z | TBD / TBD | Missing evidence; withhold |
| 401874409 | 2026-12-22T18:30Z | TBD / TBD | Missing evidence; withhold |
| 401874410 | 2026-12-22T22:00Z | TBD / TBD | Missing evidence; withhold |
| 401874411 | 2026-12-23T01:30Z | TBD / TBD | Missing evidence; withhold |
| 401874412 | 2026-12-23T19:00Z | TBD / TBD | Missing evidence; withhold |
| 401874413 | 2026-12-23T22:30Z | TBD / TBD | Missing evidence; withhold |
| 401915245 | 2026-12-24T00:30Z | TBD / TBD | Missing evidence; withhold |
| 401874414 | 2026-12-24T02:00Z | TBD / TBD | Missing evidence; withhold |
| 401874415 | 2026-12-24T19:30Z | TBD / TBD | Missing evidence; withhold |
| 401874416 | 2026-12-25T00:00Z | TBD / TBD | Missing evidence; withhold |
| 401874417 | 2026-12-26T17:00Z | TBD / TBD | Missing evidence; withhold |
| 401874418 | 2026-12-26T19:00Z | TBD / TBD | Missing evidence; withhold |
| 401874419 | 2026-12-26T20:30Z | TBD / TBD | Missing evidence; withhold |
| 401874420 | 2026-12-26T22:30Z | TBD / TBD | Missing evidence; withhold |

The date-range scoreboard request
`https://site.api.espn.com/apis/site/v2/sports/football/college-football/scoreboard?dates=20261130-20261213&groups=80&limit=1000`
returned HTTP 400. Used all supported team schedules instead. The web reader could
not load the December 4 scoreboard; direct public team JSON was accessible. No
access restrictions were bypassed.

## Validation and resume state

The catalog now contains 767 events and 112 subjects. Existing schema, identity,
UTC-conversion and feed coverage tests cover the new event; the former assertion
excluding this championship is replaced with its confirmed pairing.

Validation results and exact PR head are recorded in the PR. Raw provider responses
and comparison script are retained locally in `/tmp/ncaaf-20261130`; this checked-in
ledger preserves decisions and URLs independently of temporary files. No production
seed, deployment, persistent development infrastructure or integration environment
was started. Remaining work is future bowl/CFP selection verification.
