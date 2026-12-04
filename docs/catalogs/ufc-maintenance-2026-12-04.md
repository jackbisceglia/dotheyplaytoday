# December 4 UFC maintenance — December 5 subset

Fresh origin/main f302b14d; clean checkout fast-forward checked. Open UFC PR search returned none. Retrieved full source content December 4, 2026:

- P: https://www.paramountplus.com/sneak-peak/how-to-watch-ufc-fight-night-adesanya-vs-magomedov/ — Jake Nisse, December 3, 4:46 PM EST. Explicit Kopylov replacement/main event, Chokheli–Dulatov main, remaining retained bouts and existing 10 AM/1 PM ET broadcasts. Daniyalbekov omitted; omission is not withdrawal evidence.
- F: https://www.mmafighting.com/schedule/ufc — Kopylov main, Chokheli–Dulatov main, Daniyalbekov–Bryczek prelims.
- I: https://www.the-independent.com/sport/ufc/ufc-schedule-2026-events-fights-november-b3077393.html — explicitly describes Kopylov replacement; now Chokheli main (corrected from prior prelims claim); Daniyalbekov prelims.
- W: https://www.mmafighting.com/ufc/524467/ufc-saudi-arabia-weigh-in-results-roman-kopylov-makes-weight-for-last-minute-fight-with-israel-adesanya — Guilherme Cruz, December 4 13:30 UTC, reports Kopylov's replacement and weigh-in, Chokheli/Dulatov weights, Daniyalbekov 186 and Bryczek 185.5. This dated affirmative participation report supersedes the older GIDStats cancellation label; F/I independently agree on explicit prelim placement. W/F count as one publisher.

P is a broadcaster's own listing, I separate editorial coverage, F separate specialist coverage. Inspected text attributes neither listing to the other or to a common placement report. No syndicated repeats counted. P/F/I agree on replacement and Chokheli main. F/I agree on Daniyalbekov prelims, W supplies newer affirmative status evidence. Existing name spellings preserved.

Official update https://www.ufc.com/news/updates-ufc-saudi-arabia, official weigh-in https://www.ufc.com/news/official-weigh-in-results-ufc-saudi-arabia-adesanya-kopylov, Brazilian weigh-in https://www.ufc.com.br/news/resultados-pesagem-ufc-arabia-saudita-2026 and official YouTube https://www.youtube.com/watch?v=qBuMZzRxxGk inaccessible via web tool. No denial bypassed; snippets not counted as verified full content. Direct MMA Fighting event URL inaccessible; public schedule and dated reporting accessible.

Decisions: replace Magomedov with Kopylov in existing fight-1 and rename card; add Chokheli–Dulatov main fight-13; add Daniyalbekov–Bryczek prelim fight-14. Retain event UUID/source URL, all existing fight keys and derived feed links. Add missing subjects once, without unverified athlete URLs. Retain confirmed broadcast instants and venue independently of arena naming discrepancy (P The Venue, F/I ANB Arena).

All other December 5 pairs retained: Garry–Amosov, Silva–Filho, Satybaldiev–Gnizditskiy, Tulio–Park, Mairon Santos–Abdullaev, Tuchalov–Cutelaba, Andrusca–Osmanli, Rodrigues–Duclos, Hussein–Sosa, Rebecki–Brener, Riley–Gabriel Santos. P/F/I confirm their current segments, W records their weigh-ins. Sherdog search lead suggests Silva did not weigh in, contradicting accessible W's explicit 125.5/126 weights; full Sherdog article inaccessible: https://www.sherdog.com/news/news/UFC-Saudi-Arabia-weighin-results-Israel-Adesanya-sets-return-203859. No affirmative withdrawal established, retain confirmed pairing.

Spivac–Pinto remains absent: https://www.mmanews.com/article/fight-pulled-ufc-saudi-arabia explicitly reports Pinto confirming cancellation; refreshed full text December 4. No further December 5 candidate withheld. December 12 and later cards excluded from this scoped publication, not claimed audited.

Validation results appended below. No merge, deployment, production writes or live sends.

Silva follow-up: targeted search plus accessible full bet365 results https://news.bet365.com/en-us/article/ufc-saudi-arabia-official-weigh-in-results/2026120415050907301 explicitly report Silva 125.5. Yahoo/MMA Junkie https://sports.yahoo.com/mma/articles/ufc-fight-night-295-official-043016094.html inaccessible full page, search extract leaves his weight blank; Sherdog search text expressly says status unclear. These do not establish withdrawal; retain pairing and withhold any cancellation edit. No weight fields imported.

Final validation: pnpm build passed after frozen dependency install; pnpm test passed (65 files passed, 2 skipped; 399 tests passed, 3 skipped); pnpm lint passed; pnpm typecheck passed with existing suggestions. Commands ran sequentially. Explicit local PostgreSQL check failed ECONNREFUSED 127.0.0.1:5432 (4 boundary tests passed); unavailable database validation disclosed, no infrastructure provisioned. git diff --check passed. Seed version advanced from fresh main 2026-12-03.4 to 2026-12-04.1. Subject/participant snapshot counts updated for five new fighters and four added participants.
