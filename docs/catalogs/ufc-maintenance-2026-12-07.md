# December 7 UFC maintenance — UFC 335

Fetched fresh main at 01f052da, clean checkout, fast-forward already current. Open PR search for UFC returned only unrelated web-v2 PRs 254/255; no open catalog PR. Read December 5 evidence ledger. Nearest upcoming card is December 12 UFC 335; December 5 is historical. Later cards were not audited in this scoped publication.

## Applied verified subset

One ordinary HTTPS GET of https://www.ufc.com/event/ufc-335 returned 403 on December 7, 2026. Stopped this route without retries or access workarounds.

Read full event-specific fallback pages on December 7:

- P: https://www.paramountplus.com/sneak-peak/how-to-watch-ufc-335-oliveira-lopes/ — Lance Cartelli, updated December 4 at 13:42 EST. Explicit Wellmaker–Yannis prelims.
- F: https://www.mmafighting.com/fight-card/508123/ufc-335 — current December 7 listing, explicit Wellmaker–Yannis preliminary card. This supplies the previously missing second segment confirmation. Separate broadcaster and editorial listings show no attribution to each other or a shared placement announcement. Their booking reporting is not being counted as independent placement evidence.

Targeted exact-name/date withdrawal/correction searches found no newer cancellation or contradictory segment for Wellmaker–Yannis. Added both participants as prelims fight-12 immediately after verification, preserving all existing fight keys, IDs, feed derivation and source identity. Added John Yannis subject once with no unverified optional profile link; retained existing Malcolm Wellmaker subject. Bumped shared seed version from fresh main 2026-12-06.3 to 2026-12-07.1.

Compared all 11 existing pairs against P/F: Oliveira–Lopes, Pereira–Pavlovich, Moreno–Johnson, Pinas–Ewert, Cavalcanti–Montague, Pasley–Tafa, Conceicao–Rojas, Phillips–Ewing, Hooper–Padilla, Gutierrez–Haddon, Hill–Dyer. Pairings remain supported; explicit normalized segments agree except Phillips–Ewing below. No removal inferred from omission.

## Withheld candidates — completed relevant routes

- Phillips–Ewing segment: P explicitly main, F now prelims; current catalog main retained. Targeted search found https://www.cbssports.com/ufc/event/31001753/ufc-335-oliveira-vs-lopes-december-12-2026/ (full page read) also prelims, but this is the same broadcaster group as P and does not explicitly correct P's dated guide. https://www.mmamania.com/ufc-fight-cards/477126/latest-ufc-335-fight-card-start-time-date-location-oliveira-lopes-pereira still says main (and stale Susurkaev). No dated explicit correction resolves conflict; do not decide by majority. Canonical, broadcaster and targeted editorial routes checked.
- Broadcast start: retain confirmed December 12 22:00 UTC earliest and December 13 02:00 UTC main. P says 5 PM ET early/7 PM prelims/9 PM main, F says 6 PM prelims/9 PM main, CBS says 4 PM early/6 PM prelims/9 PM main. No explicit correction establishes changed earliest start. Venue remains T-Mobile Arena, Las Vegas.
- Green–Gordon: F explicitly main, P omits. https://www.mmamania.com/latest-news/489918/grudge-match-ufc-335-adds-king-green-vs-jared-gordon-2-in-last-second-addition (Andrew Richardson, December 5 06:00 UTC, full report read) confirms booking but no segment. Same publisher group as F, not independent corroboration. Targeted search found derivative prelim claims attributed to MMA Junkie/EssentiallySports, conflicting with F main. Underlying https://mmajunkie.usatoday.com/story/sports/ufc/2026/12/04/ufc-335-adds-two-fights-loses-anticipated-debut-green-vs-gordon/93095648007/ and mirror https://uk.sports.yahoo.com/news/ufc-335-gets-shakeup-addition-021517841.html both failed to open. Mirror search extract has an unsegmented list, not placement evidence. No second independent explicit segment established. Withhold pair, do not infer cancellation from P omission.
- Humphrey–Veretennikov: already absent, no catalog change. Derivative report of injury/no replacement is not new independently verified evidence; original and mirror access outcomes above.

No concrete provenance or correction follow-up remains unchecked. No deployment, merge, production writes or sends.

## Validation

Frozen-lockfile dependency install completed after initial build could not find tsrs. Then sequential `pnpm build`, `pnpm test` (399 passed, 3 skipped), `pnpm lint`, and `pnpm typecheck` passed. Updated existing participant/subject count assertions, including development seed counts exposed by initial test failure. Existing typecheck suggestions remain. Explicit local PostgreSQL import test ran: four boundary tests passed; real import failed with ECONNREFUSED 127.0.0.1:5432. PostgreSQL client/server tooling unavailable, so no empty local database could be created; integration validation unavailable, not passed. No remote database used. Cloud deployment test excluded. `git diff --check` passed. Re-fetched main before publication, unchanged at 01f052da.
