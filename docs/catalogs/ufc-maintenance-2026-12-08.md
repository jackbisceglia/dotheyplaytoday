# December 8 UFC maintenance — UFC 335

Fetched origin/main at 5efdc64c; HEAD already matched, checkout clean. Read AGENTS.md, runbook and December 7 ledger. Open PR list contained no UFC catalog PR (264 is the unmerged catalog revision architecture change). Nearest card: December 12 UFC 335. This publication covers that card only.

## Verified change applied

One normal HTTPS GET of https://www.ufc.com/event/ufc-335 returned 403; stopped that route without retry or workaround.

Read on December 8:

- https://www.paramountplus.com/sneak-peak/how-to-watch-ufc-335-oliveira-lopes/ — Lance Cartelli, updated December 7, 13:26 EST. Still omits Green–Gordon; omission is incomplete evidence, not cancellation.
- https://www.mmafighting.com/fight-card/508123/ufc-335 — explicitly places Green–Gordon in main card.
- https://www.cbssports.com/ufc/event/31001753/ufc-335-oliveira-vs-lopes-december-12-2026/ — now explicitly places Green–Gordon under Main Card. Separate broadcaster and editorial listings agree on pairing and segment. Neither attributes placement to the other or a shared report. Their booking stories are not counted as independent placement confirmation.

Targeted exact-name/event-date searches found no newer Green–Gordon withdrawal or correction. Added both as main fight-13 immediately after verification. Neither fighter existed in the current subject catalog; allocated each UUID once, omitted unverified optional profile links. Existing card ID, fight keys, source identity and derived feeds preserved. After integrating merged PR #264 with a forward merge commit, bumped only mma.ufc revision in packages/data/src/mma/ufc/index.ts from fresh-main 2026-12-07.1 to 2026-12-08.1. Kept main’s seed/config.ts unchanged; other collection revisions remain unchanged.

Compared existing pairs against fallback listings: Oliveira–Lopes, Pereira–Pavlovich, Moreno–Johnson, Pinas–Ewert, Cavalcanti–Montague, Pasley–Tafa, Conceicao–Rojas, Phillips–Ewing, Hooper–Padilla, Gutierrez–Haddon, Hill–Dyer, Wellmaker–Yannis. No additional pairing edit supported. Hill–Dyer omission from Paramount does not remove the existing confirmed pair. Normalized early prelims remain prelims.

## Withheld candidates and completed checks

- Phillips–Ewing: Paramount still explicitly main; MMA Fighting and CBS prelims. Retain catalog main pending explicit correction. Targeted newer official https://us.ufcespanol.com/news/fight-fight-preview-ufc-335-oliveira-vs-lopes search extract says main, but full page inaccessible; not accepted as full evidence. https://www.ufc.com/news/how-watch-and-stream-ufc also inaccessible. No explicit correction resolved conflict after canonical, broadcaster and targeted editorial/official routes. Do not decide by majority.
- Broadcast times: retain December 12 22:00 UTC earliest and December 13 02:00 UTC main. Paramount and CBS now agree with retained times; MMA Fighting still lists 6 PM ET preliminary start rather than 5 PM ET earliest. No change required; no independently corroborated changed earliest start. Venue unchanged, T-Mobile Arena, Las Vegas.
- Humphrey–Veretennikov: remains absent. Targeted search still points to injury claims derived from fighter social media/KALUGIN, not a verified new replacement with placement. No addition supported. https://cagebrothers.com/news/nikolay-veretennikov-reportedly-out-of-ufc-335-bout-with-humphrey/ is a lead, not accepted independent evidence.
- Underlying December 4 reporting https://mmajunkie.usatoday.com/story/sports/ufc/2026/12/04/ufc-335-adds-two-fights-loses-anticipated-debut-green-vs-gordon/93095648007/ failed to open. Newer event-specific Yahoo preview https://ca.sports.yahoo.com/news/ufc-335-full-fight-card-start-time-odds-everything-to-know-for-oliveira-vs-lopes-pereira-vs-pavlovich-001734784.html and AS guide https://as.com/masdeporte/polideportivo/cuando-es-el-ufc-335-tv-horarios-como-y-donde-ver-el-oliveira-vs-lopes-en-vivo-online-f202612-n/ also failed to open; snippets not counted for provenance or correction.

No concrete correction/provenance check remains pending. Later cards not expanded before publishing this nearest verified subset. No merge, deployment, production writes or sends.

## Validation

Frozen-lockfile dependency installation completed after the initial build lacked tsrs. Sequential pnpm build, pnpm test (399 passed, 3 skipped), pnpm lint and pnpm typecheck passed; existing suggestion diagnostics remain. Updated existing subject/participant count assertions. Explicit local PostgreSQL test: four boundary tests passed, real import failed with ECONNREFUSED 127.0.0.1:5432. No psql/postgres tooling available to create the empty local dtpt_ufc_test database, so real import validation is unavailable, not passed. No remote database used. Cloud deployment validation excluded. git diff --check passed. Re-fetched main before publication; unchanged.

## PR #264 integration validation

Merged main c21c855a with normal two-parent commit f004ad86. Sequential pnpm build, pnpm test (407 passed, 3 skipped), pnpm lint and pnpm typecheck passed. Retried explicit local PostgreSQL import: four boundary tests passed; import remains unavailable with ECONNREFUSED 127.0.0.1:5432. Cloud deployment test excluded. git diff --check passed. Diff against fresh main contains only UFC participants, subjects, revision, related count assertions and this evidence ledger; seed/config.ts matches main and no other collection revision changed. Existing schedule data and evidence preserved.
