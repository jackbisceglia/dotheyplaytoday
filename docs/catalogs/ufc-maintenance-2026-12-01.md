# UFC maintenance — December 1, 2026

Base: 2c4bf6f0a43e4033bc1ace5b1af39eb84a8972df, freshly fetched main. Open repository PR search returned none. Prior merged #221 evidence inspected; not reused as current factual evidence.

## Sources

All retrieved December 1, 2026, full content unless failure specified.

- F: https://www.mmafighting.com/schedule/ufc — undated live editorial listing.
- P: https://www.paramountplus.com/sneak-peak/how-to-watch-ufc-fight-night-adesanya-vs-magomedov/ — Jake Nisse, November 30, 11 AM EST, broadcaster guide.
- I: https://www.the-independent.com/sport/ufc/ufc-schedule-2026-events-fights-november-b3077393.html — current accessible schedule; publication date not captured.
- M: https://www.mmamania.com/ufc-fight-cards/485363/latest-ufc-saudi-arabia-fight-card-paramount-start-time-date-and-location-adesanya-vs-shara-bullet — Jesse Holland, updated November 30 14:24 UTC.
- G: https://schedule.fightmag.com/events/ufc-fight-night-december-5-2026/ — undated live schedule.
- W: https://www.mmamania.com/ufc-news/489211/injury-leaves-polar-bear-on-ice-shakes-up-ufc-saudi-arabia-fight-card — Jesse Holland, November 30 19:21 UTC; quotes Pinto Instagram statement that opponent injured and no replacement available.

P and F are separate broadcaster/editorial publications, with no attribution to each other or shared originating report in the inspected listings. Accepted as independent absent concrete shared-report evidence. M and F share SB Nation/PMC ownership and are not counted as two independent origins. I and G offer additional editorial comparisons, not votes to settle contradictory fields.

Official identity retained: https://www.ufc.com/event/ufc-fight-night-december-05-2026 returned 403. Dated announcement https://www.ufc.com/news/ufc-returns-to-saudi-arabia-middleweight-showdown-between-israel-adesanya-shara-magomedov and preview https://us.ufcespanol.com/news/fight-fight-preview-ufc-saudi-arabia-adesanya-magomedov also returned 403. No bypass; inaccessible pages did not verify facts. Sherdog withdrawal report also returned 403.

## December 5 per-bout ledger

| Pair | Catalog before | Actual explicit source claims | Decision |
| --- | --- | --- | --- |
| Adesanya–Magomedov | main fight-1 | F/P/I/M/G main | unchanged |
| Garry–Amosov | main fight-2 | F/I/M/G main; P co-main | unchanged |
| Silva–Filho | prelims fight-3 | F/P/I/M/G prelims | unchanged |
| Satybaldiev–Gnizditskiy | prelims fight-4 | F/P/I/M/G prelims | unchanged |
| Tulio–Park | prelims fight-5 | F/P/I/M/G prelims; some JunYong spellings | unchanged known spelling |
| Mairon Santos–Akbar Abdullaev | absent | F/P/I/M/G main | add main fight-6 |
| Tuchalov–Cutelaba | absent | F/P/I/M/G main | add main fight-7 |
| Andrusca–Osmanli | absent | F/P/M prelims, Mahammadali; I/G Mehemmedeli | add prelims fight-8 using F/P/M spelling |
| Rodrigues–Duclos | absent | F/P/M prelims Matthieu Duclos; I/G Matthieu Letho Duclos | add prelims fight-9 using agreed short name |
| Hussein–Sosa | absent | F/P/I/M/G prelims | add prelims fight-10 |
| Rebecki–Brener | absent | F/P/M/G prelims; P/M use Rębecki | add prelims fight-11 with F/G spelling |
| Spivac–Pinto | absent | F/P/I main; M struck through cancelled; W quotes Pinto confirming no fight/replacement | withhold; newer withdrawal report contradicts stale active listings |
| Chokheli–Dulatov | absent | F/P/M/G main; I prelims | disputed placement, withhold |
| Riley–Gabriel Santos | absent | F/M prelims; P/I/G main | disputed placement, withhold |
| Daniyalbekov–Bryczek | absent | G prelims only among full listings reviewed | missing independent corroboration; withhold |

Eight original candidates individually reviewed: six added, Spivac withheld, Chokheli disputed. Riley separately disputed. No removal inferred from omissions. New fighter UUIDs allocated once; existing event/bout/subject IDs retained. Feeds derive from exact participant titles; coverage remains existing All association. No profile URLs invented.

Venue: existing The Venue retained; P/M/G agree, F/I ANB Arena conflict. Official announcement unavailable. Times: existing December 5 15:00Z prelims/18:00Z main retained; P/F/G agree 10AM/1PM EST. M conflicts at 1PM/4PM EST; no individual bout times estimated.

Remaining concrete work: obtain accessible official segment update or dated correction resolving Chokheli and Riley; targeted source routes used include I, event-specific M, G after official failure. No majority vote resolves their contradictions. Daniyalbekov–Bryczek surfaced in G, requires targeted matchup corroboration. December 12 remains to review after publishing this subset: F/I list Phillips–Ewing main; M sidebar reports Pinas replacement Christopher Ewert after Susurkaev injury, full original report not yet inspected. Do not infer withdrawals or apply these leads without verification. Rankings not audited.

## Validation

pnpm install --frozen-lockfile passed after initial build lacked tsrs. Final pnpm build, pnpm test (64 files passed, 2 skipped; 391 tests passed, 3 skipped), pnpm lint and pnpm typecheck passed. Typecheck emitted suggestions. Database command UFC_TEST_DATABASE_URL=postgresql://localhost:5432/dtpt_ufc_test pnpm exec vitest run packages/data/src/seed/mma.test.ts: four passed, database case failed because local PostgreSQL unavailable. No persistent infrastructure provisioned. Cloud/deployment checks not run. git diff --check passed.
