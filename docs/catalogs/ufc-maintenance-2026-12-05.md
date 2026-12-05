# December 5 UFC maintenance — December 5 and UFC 335

Fetched origin/main at c338b605; HEAD already matched, clean initial checkout. Open UFC PR search returned none. All retrievals below were December 5, 2026, around 09:00 UTC. One ordinary HTTPS GET per canonical event page returned HTTP 403; stopped that route without retries or bypasses:

- https://www.ufc.com/event/ufc-fight-night-december-05-2026
- https://www.ufc.com/event/ufc-335

## December 5 — no catalog edit supported

Compared all 14 existing pairs and explicit segments against the broadcaster and specialist listings. Retain the current snapshot, IDs, venue and 15:00/18:00 UTC broadcasts.

- https://www.paramountplus.com/sneak-peak/how-to-watch-ufc-fight-night-adesanya-vs-magomedov/ — Jake Nisse, December 4, 09:00 EST: current headliner, six main bouts, seven prelim bouts, The Venue and 10 AM/1 PM ET. Daniyalbekov–Bryczek omission is incomplete data, not withdrawal.
- https://www.mmafighting.com/schedule/ufc and https://www.mmafighting.com/fight-card/520048/ufc-saudi-arabia-adesanya-vs-kopylov — six main and eight prelim bouts, including Daniyalbekov–Bryczek; broadcasts agree, venue labeled ANB Arena. These are one publisher, not two sources.
- https://www.mmafighting.com/ufc/524467/ufc-saudi-arabia-weigh-in-results-roman-kopylov-makes-weight-for-last-minute-fight-with-israel-adesanya — Guilherme Cruz, December 4, 13:30 UTC: affirmative weigh-ins for all 14 pairs, including Daniyalbekov–Bryczek and Silva–Filho.

Candidate decisions: Kopylov replacement, Chokheli–Dulatov main and Daniyalbekov–Bryczek prelims already applied on main. No additional change. Spivac–Pinto remains excluded, as in the previous ledger; targeted search found UFC's December 3 cancellation announcement at https://www.ufc.com/news/updates-ufc-saudi-arabia, but opening full content failed, so that search extract is not new verified evidence. Venue rename withheld: broadcaster says The Venue, specialist says ANB Arena; no explicit correction established.

Silva cancellation withheld: older Sherdog lead suggested he had not weighed in, but accessible dated MMA Fighting results affirm 125.5 pounds. https://www.sherdog.com/news/news/UFC-Saudi-Arabia-weighin-results-Israel-Adesanya-sets-return-203859 remained inaccessible. Independent accessible https://news.bet365.com/en-us/article/ufc-saudi-arabia-official-weigh-in-results/2026120415050907301 also lists his weight. Targeted exact-name/date searches found no newer affirmative cancellation. Retain the pairing; do not infer removal from early incomplete weigh-in coverage.

## UFC 335 — verified subset applied immediately

P: https://www.paramountplus.com/sneak-peak/how-to-watch-ufc-335-oliveira-lopes/ — Lance Cartelli, updated December 4, 13:42 EST. Full event-specific broadcaster guide read. Explicit Ewert–Pinas and Phillips–Ewing main; Hooper–Padilla and Gutierrez–Haddon prelims; Hill–Dyer early prelims. Early prelims fold into our prelims. Confirms venue and 5 PM/9 PM ET earliest/main broadcasts. Weight-class differences are not catalog fields.

F: https://www.mmafighting.com/fight-card/508123/ufc-335 and its public schedule — explicit Ewert–Pinas and Phillips–Ewing main. Separate editorial listing, no attribution to P found. Incomplete prelim list does not remove retained rows.

R: https://www.mmafighting.com/ufc/523986/damian-pinas-gets-replacement-opponent-for-ufc-335 — Jed Meshew, November 30, 18:30 UTC, Damon Martin contributed: MMA Fighting explicitly says it confirmed Ewert replacing injured Susurkaev. No attribution to P or another report. R/F count once. Newer targeted searches found no correction reversing the replacement.

M: https://www.mmamania.com/ufc-fight-cards/477126/latest-ufc-335-fight-card-start-time-date-location-oliveira-lopes-pereira — Jesse Holland, original October 6, current retrieved content: explicit Hooper–Padilla, Gutierrez–Haddon and Hill–Dyer prelims. These pairings and normalized segments independently agree with P. Editorial list has no attribution to P or shared placement report; affiliate viewing link is not a source attribution. Its Susurkaev row is outdated and superseded by R/P/F, not counted for current opponent. M/F share a publisher group and are not counted as independent from each other. Targeted searches for each added pair found no newer withdrawal/correction. P supplies fresher event-specific confirmation.

Applied in order: replace Susurkaev with Christopher Ewert in existing main fight-4; add Phillips–Ewing main fight-8; add Hooper–Padilla prelim fight-9, Gutierrez–Haddon prelim fight-10, Hill–Dyer prelim fight-11. Preserve every existing card/fighter ID, fight key, source URL and derived feed behavior. Add eight missing subjects once without unverified athlete links. Retain Susurkaev subject. Existing Oliveira–Lopes, Pereira–Pavlovich, Moreno–Johnson, Cavalcanti–Montague, Pasley–Tafa and Conceicao–Rojas pairs remain; no cancellation inferred from omission or spelling differences.

## Withheld candidates and completed routes

- Broadcast edit: F says prelims 6 PM ET; P says earliest early prelims 5 PM ET, later prelims 7 PM ET. M says 5 PM earliest in its summary but 6 PM section heading. Retain existing 22:00 UTC earliest/02:00 UTC main; no change supported. Three distinct public routes checked (canonical GET, broadcaster, specialist reporting/listing); do not shift startsAt based on an incomplete later-prelim listing.
- Wellmaker–Yannis: P explicitly says prelims; fresh reporting confirms booking but no independent reliable segment confirmation was established. https://mmasucka.com/news/malcolm-wellmaker-gets-a-chance-to-end-his-three-fight-losing-streak-against-john-yannis-at-ufc-335/ (Chynelle Dirksz, December 4) attributes booking to Sherdog and gives no segment. https://www.essentiallysports.com/ufc-mma-news-two-new-fights-added-to-ufc-335-while-prospects-debut-put-on-hold/ (Biplob Chakraborty, December 5, 01:43 EST) says prelims but attributes news to MMA Junkie. Underlying https://mmajunkie.usatoday.com/story/sports/ufc/2026/12/04/ufc-335-adds-two-fights-loses-anticipated-debut-green-vs-gordon/93095648007/ and Yahoo mirror https://uk.sports.yahoo.com/news/ufc-335-gets-shakeup-addition-021517841.html failed to open. Cannot check the original segment claim/attribution, so do not count the derivative as independent placement evidence. Canonical, broadcaster, and targeted editorial routes exhausted for this run.
- Green–Gordon: same December 5 report and failed underlying pages above. P/F/M do not list this pair; omission is not cancellation, but no second independent explicit placement confirmation exists. Withhold new participants until segment corroboration is available. Yardbarker is a syndicated EssentiallySports repeat, not another source.
- Humphrey–Veretennikov remains absent. Same derivative report says injury/no replacement. No addition or removal needed; no new catalog fact inferred from inaccessible original.

No unchecked concrete provenance/correction follow-up remains in this candidate list. Later cards are outside this publication, not claimed audited. Shared seed version bumped from fresh main 2026-12-04.1 to 2026-12-05.1 only because catalog rows changed. No merge, deployment, production write or live send.

## Validation

Commands ran sequentially after a frozen-lockfile dependency install. `pnpm build`, `pnpm test` (65 files passed, 2 skipped; 399 tests passed, 3 skipped), `pnpm lint`, and `pnpm typecheck` passed. Existing typecheck suggestions remain. Updated existing subject/participant count snapshots for 349 total subjects and 22 UFC 335 participants; initial test run exposed two remaining count snapshots, fixed before the passing rerun.

Explicit `UFC_TEST_DATABASE_URL=postgresql://jackb@127.0.0.1:5432/dtpt_ufc_test pnpm exec vitest run packages/data/src/seed/mma.test.ts` ran: four boundary tests passed; real import test could not connect (`ECONNREFUSED 127.0.0.1:5432`). PostgreSQL client/server tooling is unavailable here, so no empty local database could be created; database integration validation is unavailable, not passed. No remote database used. Cloud deployment test excluded by the no-deployment scope. `git diff --check` passed. Re-fetched main before publication; still c338b605.
