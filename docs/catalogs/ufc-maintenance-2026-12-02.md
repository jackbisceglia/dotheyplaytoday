# December 2 UFC maintenance — interrupted, incomplete

Fetched main/HEAD: 5008dbc06ccb9314a7a9453330fa78029be322ae. Prior December 1 ledger inspected; #231 merged. Open PR deduplication remains incomplete (query returned unrelated results).

Full pages retrieved December 2:
- https://www.mmafighting.com/schedule/ufc now explicitly places Riley–Gabriel Santos and Chokheli–Dulatov main, Daniyalbekov–Bryczek prelims. Other December 5 pairs match prior ledger; Pinto absent.
- https://www.paramountplus.com/sneak-peak/how-to-watch-ufc-fight-night-adesanya-vs-magomedov/ places Riley and Chokheli main, still lists Pinto main; Daniyalbekov absent. Existing broadcast times supported.
- https://schedule.fightmag.com/events/ufc-fight-night-december-5-2026/ places Riley and Chokheli main, Daniyalbekov prelims; other pairs match prior ledger. Existing times/venue supported. Page displays December 1, exact update date unknown.
- Official event and Anvarbek athlete URLs were inaccessible via web tool. Athlete search snippet is only a pairing lead.

No catalog change applied. Potential additions remain to finish, not a no-change conclusion. Next: refresh Independent and MMA Mania URLs in prior ledger, check newer corrections/withdrawals and publication dates for Riley/Chokheli; inspect attribution/independence of MMA Fighting and FIGHTMAG Daniyalbekov entries, then apply corroborated subset. Refresh Pinto withdrawal report. Complete per-bout ledger, schema/feed review, seed bump and all validation, then December 12 review and scoped PR. Prior contradictions are not permanent withholding gates. No tests run; no PR created or CI claim. Resume from these concrete source steps.

## Resumed decisions

Base advanced by fast-forward to bc964636 (latest fetched main, includes unrelated merged #239). Open PR list inspected: no UFC update PR found; #240/#241 unrelated schedule updates remain separate.

Retrieved December 2 full content:
- I: https://www.the-independent.com/sport/ufc/ufc-schedule-2026-events-fights-november-b3077393.html still Chokheli prelims, Riley main. Live page, exact update date unavailable.
- M: https://www.mmamania.com/ufc-fight-cards/485363/latest-ufc-saudi-arabia-fight-card-paramount-start-time-date-and-location-adesanya-vs-shara-bullet updated Nov 30 14:24 UTC, Riley prelims, Chokheli main, Pinto struck out.
- N: https://www.mmanews.com/article/fight-pulled-ufc-saudi-arabia Andrew Ravens, December 1. Explicitly describes updated card and newly included Riley–Santos main; lists Chokheli main and Daniyalbekov prelims. Attributes Pinto cancellation to UFC stats removal and Pinto social confirmation, not an inference from absence alone. Updated Riley statement postdates M and agrees with revised F and broadcaster P. No attribution linking P to N or shared originating placement report in either text. Accepted P/N independent explicit agreement; F provides corroboration. This dated update resolves older M Riley placement, rather than majority voting.

Official preview https://www.ufc.com/news/fight-fight-preview-ufc-saudi-arabia-adesanya-magomedov appeared in search with main labels, but full page failed web and normal curl returned 403. Spanish/Brazilian public preview routes also inaccessible. Search content was not promoted to verification. Official event page inaccessible. No access restriction bypass attempted.

| Every December 5 candidate | Current catalog | Current actual claims and decision |
| --- | --- | --- |
| Adesanya–Magomedov | main fight-1 | F/P/I/M/G/N main; unchanged |
| Garry–Amosov | main fight-2 | F/P co-main/I/M/G/N main; unchanged |
| Silva–Filho | prelims fight-3 | F/P/I/M/G/N prelims; unchanged |
| Satybaldiev–Gnizditskiy | prelims fight-4 | F/P/I/M/G/N prelims; unchanged |
| Tulio–Park | prelims fight-5 | F/P/I/M/G/N prelims; unchanged name retained |
| Mairon Santos–Abdullaev | main fight-6 | F/P/I/M/G/N main; unchanged |
| Tuchalov–Cutelaba | main fight-7 | F/P/I/M/G/N main; unchanged |
| Andrusca–Osmanli | prelims fight-8 | F/P/I/M/G/N prelims; known spelling retained |
| Rodrigues–Duclos | prelims fight-9 | F/P/I/M/G/N prelims; known short name retained |
| Hussein–Sosa | prelims fight-10 | F/P/I/M/G/N prelims; unchanged |
| Rebecki–Brener | prelims fight-11 | F/P/M/G/N prelims; unchanged |
| Riley–Gabriel Santos | absent | P/I/G/N and revised F main; M older prelims superseded by dated N update and revised F. Add main fight-12. |
| Chokheli–Dulatov | absent | F/P/M/G/N main; I still prelims. No dated explicit placement correction resolving I; withhold disputed segment. |
| Daniyalbekov–Bryczek | absent | F/G/N prelims agreement; targeted withdrawal search revealed https://cdn.gidstats.com/events/ufc_fight_night-2026-11-28/robert_bryczek_vs_anvarbek_daniyalbekov.html cancellation label (search lead, full page inaccessible). https://agentmma.com/mma-lab/ufc-debuts-this-weekend search lead explicitly discusses that contradiction. https://lewysierpowymma.pl/artykuly/bryczek-z-daniyalbekovem-5-grudnia-doniesienia-o-ufc-db6a7447 accessible booking article, no segment correction established. https://ufc-poland.pl/news/adesanya-magomedov-fn/daniyalbekov-vs-bryczek inaccessible. Withhold while cancellation conflict unresolved; neither majority nor absence resolves status. |
| Spivac–Pinto | absent | P/I stale active, M cancellation and newer N explicit Pinto confirmation; leave absent. |

F/P/G URLs and retrieval claims above remain current retrieved full content from this run. F and M share ownership, never counted as independent origins. G listing has no concrete shared attribution to F in inspected content, but Daniyalbekov status dispute means no addition regardless. Existing venue and times retained; M times and F/I venue conflicts remain independent of Riley placement. No individual bout time added. Stable IDs retained, two fighter UUIDs allocated once, feeds derive from names and event participants, All coverage remains unchanged.

Remaining work: official accessible full segment correction for Chokheli; accessible official status update or substantiated correction of GIDStats label for Daniyalbekov. December 12 not fully audited; prior ledger leads remain. This is partial verification with one supported addition, not a complete future horizon audit.

Further targeted checks: GIDStats normal curl failed TLS certificate expiration (not bypassed). AgentMMA debut article full content accessible but discusses same unresolved cancellation label; it is not independent resolution. MMA Fight Advisor source-linked November 30 Daniyalbekov interview leads to https://sports.yahoo.com/mma/articles/debuting-anvarbek-daniyalbekov-plans-let-221017368.html (inaccessible); alternate MMA Junkie route inaccessible. Targeted Chokheli search found December 1 UFC interview https://www.ufc.ru/news/levan-chokheli-tailor-made-for-the-big-stage-ufc-saudi-arabia with explicit main-card claim in search content, but full Russian and English UFC pages inaccessible. This is a strong next-run lead, not claimed full-page verification. Targeted searches did not expose an accessible dated placement correction beyond those recorded.

Final base advanced to 8ef58a862d69d0e21c5cbfa89c57fc2192334861 (#240 merged during validation). Seed version bumped from its 2026-12-02.2 to 2026-12-02.3. Final validations rerun against this base. Earlier test failures were stale subject/participant count expectations; those narrowly necessary assertions updated, including development seed subject counts. Earlier missing tsrs fixed with pnpm install --frozen-lockfile.

## Final validation

Against base 8ef58a862d69d0e21c5cbfa89c57fc2192334861: pnpm build passed; pnpm test passed (64 files, 392 tests; 2 files/3 tests skipped); pnpm lint passed; pnpm typecheck passed with existing suggestions; git diff --check passed. Explicit UFC_TEST_DATABASE_URL=postgresql://localhost:5432/dtpt_ufc_test pnpm exec vitest run packages/data/src/seed/mma.test.ts: 4 passed, database case failed PgConnection: Failed to connect. No persistent infrastructure provisioned. Cloud/deployment check not run. Full test suite includes catalog integrity/feed and boundary checks. No merge/deploy performed.
