# December 9 UFC maintenance — UFC 335

Fetched origin/main at 1fdcf5be; clean HEAD matched main. Read AGENTS.md, runbook and December 8 evidence ledger. Open UFC search returned only unrelated web PRs #254/#255, no UFC catalog PR. Nearest card is December 12 UFC 335; publish this verified subset before expanding the horizon.

## Applied correction

One normal HTTPS GET of https://www.ufc.com/event/ufc-335 returned 403. Stopped that route without retry or workaround; search-index extracts of this URL and its pagination are not full-page evidence.

Read December 9:

- https://www.paramountplus.com/sneak-peak/how-to-watch-ufc-335-oliveira-lopes/ — Lance Cartelli, updated December 8 at 13:39 EST. Explicitly lists Phillips–Ewing as prelims, changing yesterday's main-card listing.
- https://www.mmafighting.com/fight-card/508123/ufc-335 — explicitly lists Phillips–Ewing under Preliminary Card. Separate broadcaster guide and editorial listing agree on pairing and segment; neither attributes this segment to the other or to a shared announcement. Booking reports are not counted as separate placement evidence.

Changed both existing fight-8 participants from main to prelims immediately after comparison and targeted newer withdrawal/correction searches. This resolves the December 8 ledger's conflict because the previously conflicting broadcaster has updated its explicit segment. No newer withdrawal found. Search extracts of December 7 official watch guide and preview also put the pair in prelims, but full opens failed and those extracts are not needed to establish the change.

Preserved card/fighter IDs, fight keys, names, source identity and feeds. Bumped only mma.ufc revision from fresh-main 2026-12-08.1 to 2026-12-09.1. No shared version change.

## Coverage and withheld candidates

Compared all 13 current pairs with both fallback card listings. Main: Oliveira–Lopes, Pereira–Pavlovich, Moreno–Johnson, Green–Gordon, Pinas–Ewert. Prelims (including early prelims): Phillips–Ewing, Hooper–Padilla, Gutierrez–Haddon, Pasley–Tafa, Cavalcanti–Montague, Wellmaker–Yannis, Hill–Dyer, Conceicao–Rojas. No other pairing or segment edit supported. Paramount uses Chris Ewert; this does not establish a change to the existing Christopher Ewert identity/name.

- Broadcast: retain December 12 22:00 UTC earliest and December 13 02:00 UTC main, and T-Mobile Arena, Las Vegas. Paramount explicitly publishes 5 PM ET early prelims, 7 PM prelims and 9 PM main. MMA Fighting still says 6 PM ET preliminary broadcast. No corroborated changed earliest start; preserve confirmed times. URLs are the two fallback sources above.
- Humphrey–Veretennikov: no addition. Opened https://mmasucka.com/news/nikolay-veretennikov-withdraws-from-ufc-335-fight-with-ronald-humphrey/ (Monika Thapa, November 30). It quotes and embeds Veretennikov's injury withdrawal announcement on Instagram; it does not establish any replacement or segment. Other reports repeating that statement are one underlying source. Exact-name/event-date searches did not establish a new opponent and placement. Both are already absent; omission alone is not a removal instruction.
- Wellmaker–Romero: withhold replacement claim, retain Wellmaker–Yannis. Search extract of https://www.ufc.com/news/fight-fight-preview-ufc-335-oliveira-vs-lopes (E. Spencer Kyte, December 7) has Anthony Romero in its summary but John Yannis in its detailed bout heading and prose. Full page open failed. https://khelnow.com/ufc/ufc-335-oliveira-vs-lopes-preview-202612 (December 9 search extract) repeats Romero in a list; full open also failed and independent reporting/attribution cannot be established. Targeted exact-name replacement search found no dated correction or withdrawal report. Canonical route, broadcaster/editorial listings and targeted official/reporting routes have been tried. Current full Paramount and MMA Fighting cards explicitly agree on Yannis; no supported replacement edit.
- Official watch guide https://www.ufc.com/news/how-watch-and-stream-ufc full open failed; search extract is not accepted as full evidence. No access workaround used.

No concrete correction/provenance check remains unfinished. Later cards were not expanded before this nearest-card publication. No merge, deploy, production write or live send.

## Validation

Frozen-lockfile dependency installation succeeded after the initial build lacked tsrs. Sequential pnpm build, pnpm test (407 passed, 3 skipped), pnpm lint and pnpm typecheck passed. Existing suggestion diagnostics remain. Explicit local PostgreSQL run: four boundary tests passed, real import failed with ECONNREFUSED 127.0.0.1:5432. No psql/postgres tooling is available to create the required empty dtpt_ufc_test database; real import validation is unavailable, not passed. No remote database used. Cloud deployment validation excluded. git diff --check passed. Re-fetched main before publication; unchanged at 1fdcf5be.
