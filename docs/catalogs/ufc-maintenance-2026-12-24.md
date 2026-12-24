# December 24 UFC maintenance — Dallas

Fetched main at 3e0449a9; checkout matched main. Read AGENTS.md, runbook and
December 14 ledger. Open UFC PR search returned only unrelated web PRs.

One normal GET of https://www.ufc.com/event/ufc-fight-night-january-16-2027
returned 403; stopped that route without retry or workaround.

## Verified subset

Opened December 24:

- https://www.paramountplus.com/sneak-peak/how-to-watch-ufc-fight-night-january-16-2027/
- https://www.mmafighting.com/fight-card/521900/ufc-dallas-rodriguez-vs-garcia
- https://www.cbssports.com/ufc/event/31001890/ufc-fight-night-rodriguez-vs-garcia-january-16-2027/

Jake Nisse's December 21 event guide explicitly places these seven pairs in
prelims, agreeing with the separate MMA Fighting editorial listing:
Steven Asplund–Gokhan Saricam; Gilbert Urbina–Robert Valentin;
Ryan Spann–Louie Sutherland; Kennedy Nzechukwu–Elisha Ellison;
Alden Coria–Michael Aljarouj; Sam Hughes–Karolina Kowalkiewicz;
John Garza–Toshiomi Kazama. Neither page attributes segment assignments to the
other or a common report. The newer event-specific broadcaster guide supersedes
the broadcaster's older generic CBS grouping under main. Added each verified pair
and 14 fighter identities after checking existing display names; optional profile
links omitted. Retained six confirmed main pairs, stable identities, venue and
22:00 UTC prelims / 01:00 UTC next-day main. Only collection revision bumped.

Exact-name/date withdrawal and official update searches found no newer withdrawal.
Opened https://www.mmamania.com/ufc-fight-cards/487471/latest-ufc-dallas-fight-card-paramount-start-time-date-location-rodriguez-vs-garcia
(November 19, Jesse Holland): older Zaynukov prelim assignment is superseded by
the December 21 broadcaster guide and current MMA Fighting main assignment.
MMA Mania is not counted independently from MMA Fighting.

## Withheld candidate

Douglas da Lapa–Jackson McVey: no explicit segment in either opened event guide
or MMA Fighting listing. Targeted exact-name search yielded booking reports but
no segment. Opened
https://www.mmanews.com/article/jake-paul-retirement-bet-cedric-doumbe-sean-omalley
(Mike Reichlin, December 16), which attributes booking to AG Fight and gives no
segment. https://www.sherdog.com/fighter/Douglas-da-Lapa-374446 and
https://agentmma.com/news/94147-douglas-da-lapa-to-face-jackson-mcvey-at-ufc-dallas-on-january-16
were search leads without explicit placement. No guessed placement or withdrawal.
Three public routes (broadcaster, editorial card, targeted reporting search) tried.
No concrete provenance/correction check remains pending. Scope is nearest-card
publication before expanding to later cards. No production writes or sends.

## Validation

Frozen-lockfile installation and build passed. Validation results follow below.

Final sequential test (451 passed, 3 skipped), lint and typecheck passed after
updating subject-count expectations. Existing suggestion diagnostics remain.
Formatting and git diff --check passed. Explicit local PostgreSQL test: four
boundary tests passed; real import failed ECONNREFUSED at 127.0.0.1:5432.
No psql tooling available to create the empty local database; real import
validation unavailable. No remote database or deployment check used.
Re-fetched main before publication; unchanged.
