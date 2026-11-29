# College football schedule refresh — November 29, 2026

Reviewed November 29 at 08:22–08:30 UTC. Added two active games with ESPN
event IDs, preserving existing identities. Both teams' regular ESPN schedule
feeds agree with the championship scoreboard on participants and UTC start.
Both time-valid flags are true in each team feed. Each game reaches both
supported subjects through the derived feeds.

| ESPN event | Previously | Confirmed visitors | Designated home | Kickoff |
| --- | --- | --- | --- | --- |
| 401869532 | Absent | North Texas Mean Green | UTSA Roadrunners | Dec 5, 8 p.m. ET (Dec 6 01:00 UTC) |
| 401869534 | Absent | Indiana Hoosiers | UCLA Bruins | Dec 5, 8 p.m. ET (Dec 6 01:00 UTC) |

- American: [conference announcement](https://theamerican.org/news/2026/11/29/football-unt-clinches-spot-in-llh-healthcare-american-conference-championship-game.aspx) confirms the pairing, UTSA hosting and kickoff. ESPN team IDs [249](https://site.api.espn.com/apis/site/v2/sports/football/college-football/teams/249/schedule?season=2026) and [2636](https://site.api.espn.com/apis/site/v2/sports/football/college-football/teams/2636/schedule?season=2026).
- Big Ten: [UCLA announcement](https://uclabruins.com/news/2026/11/28/ucla-to-meet-indiana-in-2026-big-ten-championship-game) and [Indiana game center](https://iuhoosiers.com/game-center/29217) confirm the neutral-site game in Indianapolis. ESPN team IDs [84](https://site.api.espn.com/apis/site/v2/sports/football/college-football/teams/84/schedule?season=2026) and [26](https://site.api.espn.com/apis/site/v2/sports/football/college-football/teams/26/schedule?season=2026) agree on UCLA's designated home role.
- [CBS Sports](https://www.cbssports.com/college-football/news/conference-championship-scenarios-2026-big-ten-sec-acc-big-12/) independently corroborates both matchups and kickoffs. The [ESPN December 5 scoreboard](https://site.api.espn.com/apis/site/v2/sports/football/college-football/scoreboard?dates=20261205&groups=80&limit=1000) also now names Texas against Georgia.

## Rivalry week and remaining games

Compared 63 catalog rows from November 26 UTC onward, including the two new
games, against all 112 supported ESPN regular team feeds. No cancellations or
postponements surfaced. The November 29 production seed cutoff is November 28
00:00 UTC. Older games retain their records and IDs. For South Carolina at
Clemson (401856764, final), ESPN now lists 20:10 UTC, the official gamebook
records the actual kickoff as 20:12 UTC, and the published schedule was
20:00 UTC. Retained the scheduled kickoff at 20:00 UTC.
[Clemson announcement](https://clemsontigers.com/news/2026/11/24/fbgameday26-scar),
[Clemson gamebook](https://data.clemsontigers.com/pdf/football/2026-27/BoxScores/CU261128.pdf),
[independent schedule](https://fbschedules.com/college-football-tv-schedule-slate-finalized-for-rivalry-week-2026/).

Army–Navy remains December 12 at 3 p.m. ET (20:00 UTC), corroborated by
[Army](https://goarmywestpoint.com/game-center/20144) and
[MetLife Stadium](https://www.metlifestadium.com/events/detail/army-navy).

Mountain West (401874049) is withheld. New Mexico is the confirmed host
but the visitor remains TBD in the [conference announcement](https://themw.com/news/2026/11/28/new-mexico-to-host-2026-mw-football-championship.aspx)
and [ESPN December 4 scoreboard](https://site.api.espn.com/apis/site/v2/sports/football/college-football/scoreboard?dates=20261204&groups=80&limit=1000).
Bowl and CFP slots lack named pairings across the [ESPN postseason scoreboard](https://site.api.espn.com/apis/site/v2/sports/football/college-football/scoreboard?dates=2026&seasontype=3&groups=80&limit=1000),
[official CFP schedule](https://collegefootballplayoff.com/sports/2018/8/31/cfp-games-schedule)
and [FBSchedules bowl listing](https://fbschedules.com/college-football-bowl-schedule/).
C-USA and Sun Belt title games are outside the supported conference scope.

The catalog has 766 events and 112 subjects. Seed version is `2026-11-29.1`.
