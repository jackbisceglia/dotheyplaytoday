# December 9 UFC horizon audit

User requested coverage of all documented upcoming cards and explicitly authorized
using the app browser after the scheduled run's normal UFC HTTPS GET returned 403.
Browser navigation loaded the actual public UFC pages without a challenge or an
access workaround. This does not change the scheduled task's configured source
policy. Retrieved December 9, 2026 (America/New_York; December 10 UTC).

Fetched main at ed058354, read AGENTS.md, the UFC runbook and the December 9
maintenance ledger. No open UFC catalog PR existed; the UFC search returned only
unrelated web PRs. All pre-existing card/fighter IDs and feeds are preserved.

## Complete published event horizon

Opened https://www.ufc.com/events and https://www.ufc.com/events?page=1 in the app
browser. The upcoming tab reports nine events: UFC 335 plus eight 2027 cards,
ending March 6. The March 6 event has no next-event link. Paramount's December 8
schedule, https://www.paramountplus.com/sneak-peak/ufc-schedule-fights-events-2027/,
contains no additional events beyond this set. This audit covers the currently
published upcoming horizon, not historical backfill or a complete future season.

Each canonical event page below was opened in full. Its venue and labeled
Prelims/Early Prelims and Main Card broadcast times establish the new card's
metadata. Read the labels with their data-timestamp values; the resulting UTC
instants agree with the displayed EST times. Early prelims are folded into prelims.
All dates precede the March 14 US daylight-saving transition.

| Card / canonical source                                                                   | Venue                               | Earliest UTC | Main UTC     | Imported bouts |
| ----------------------------------------------------------------------------------------- | ----------------------------------- | ------------ | ------------ | -------------- |
| [Jan 16: Rodriguez–Garcia](https://www.ufc.com/event/ufc-fight-night-january-16-2027)     | American Airlines Center, Dallas    | Jan 16 22:00 | Jan 17 01:00 | 4              |
| [Jan 23: Brady–Bonfim](https://www.ufc.com/event/ufc-fight-night-january-23-2027)         | Meta APEX, Las Vegas                | Jan 23 22:00 | Jan 24 01:00 | 5              |
| [Jan 30: UFC 336](https://www.ufc.com/event/ufc-336)                                      | Scotiabank Arena, Toronto           | Jan 30 22:00 | Jan 31 02:00 | 2              |
| [Feb 6: Salkilld–Saint Denis](https://www.ufc.com/event/ufc-fight-night-february-06-2027) | Afterpay Arena, Sydney Olympic Park | Feb 6 22:00  | Feb 7 01:00  | 2              |
| [Feb 13: Pyfer–Nickal](https://www.ufc.com/event/ufc-fight-night-february-13-2027)        | Rocket Arena, Cleveland             | Feb 13 22:00 | Feb 14 01:00 | 1              |
| [Feb 20: UFC 337](https://www.ufc.com/event/ufc-337)                                      | Kia Center, Orlando                 | Feb 20 20:00 | Feb 20 22:00 | 0              |
| [Feb 27: Fight Night](https://www.ufc.com/event/ufc-fight-night-february-27-2027)         | Meta APEX, Las Vegas                | Feb 27 22:00 | Feb 28 01:00 | 0              |
| [Mar 6: Fight Night](https://www.ufc.com/event/ufc-fight-night-march-06-2027)             | Meta APEX, Las Vegas                | Mar 6 22:00  | Mar 7 01:00  | 0              |

UFC 337 and the final two Fight Nights have no announced fighters on their official
pages. Import them with empty participants, using date-based display titles for
the unnamed Fight Nights. They match coverage subscriptions; no fictitious TBD
fighter subjects are created. They retain their allocated UUIDs when renamed.

Re-opened UFC 335 in the browser: all 13 pairs and explicit segments agree with
the catalog, including Phillips–Ewing in prelims and Wellmaker–Yannis in early
prelims. It explicitly confirms 5 PM EST early prelims, 7 PM prelims and 9 PM main,
resolving the earlier uncertainty in favor of the retained times. No UFC 335 edit.

## Verified participant subset

The 2027 UFC event pages label their lineups only "Fight Card", so they establish
pairings but do not independently establish segments. Opened each corresponding
MMA Fighting event page and CBS event page in full:

| Card      | MMA Fighting                                                                     | CBS                                                                                                    |
| --------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| Dallas    | https://www.mmafighting.com/fight-card/521900/ufc-dallas-rodriguez-vs-garcia     | https://www.cbssports.com/ufc/event/31001890/ufc-fight-night-rodriguez-vs-garcia-january-16-2027/      |
| Jan 23    | https://www.mmafighting.com/fight-card/521910/ufc-vegas-125-bonfim-vs-brady      | https://www.cbssports.com/ufc/event/31001888/ufc-fight-night-bonfim-vs-brady-january-23-2027/          |
| UFC 336   | https://www.mmafighting.com/fight-card/517810/ufc-336-van-vs-kape                | https://www.cbssports.com/ufc/event/31001821/ufc-336-van-vs-kape-january-30-2027/                      |
| Sydney    | https://www.mmafighting.com/fight-card/518110/ufc-sydney-salkilld-vs-saint-denis | https://www.cbssports.com/ufc/event/31001820/ufc-fight-night-salkilld-vs-saint-denis-february-06-2027/ |
| Cleveland | https://www.mmafighting.com/fight-card/521890/ufc-cleveland-pyfer-vs-nickal      | https://www.cbssports.com/ufc/event/31001889/ufc-fight-night-pyfer-vs-nickal-february-13-2027/         |

These are separate editorial/broadcaster listings; neither attributes its segment
assignments to the other or a shared report. They explicitly agree on main for
the following 14 pairs; added only this agreement subset:

- Dallas: Yair Rodriguez–Steve Garcia; Daniel Rodriguez–Roberto Soldić;
  Chidi Njokuani–Ignacio Bahamondes; Geoff Neal–Chris Curtis.
- Jan 23: Sean Brady–Gabriel Bonfim; Pat Sabatini–Vinicius Oliveira;
  Neil Magny–Daniil Donchenko; Azamat Bekoev–Eric McConico;
  Yadier del Valle–Ezra Elliot.
- UFC 336: Joshua Van–Manel Kape; Carlos Prates–Michael Morales.
- Sydney: Quillan Salkilld–Benoît Saint Denis; Bogdan Guskov–Robert Whittaker.
- Cleveland: Joe Pyfer–Bo Nickal.

Additional opened evidence/provenance checks:

- [UFC Dallas announcement](https://www.ufc.com/news/action-packed-main-event-yair-rodriguez-vs-steve-garcia-headlines-ufc-return-to-dallas-texas),
  UFC Staff, November 19: explicit Rodriguez–Garcia main event; other bookings
  lack segment assignments. Retain January 16 from the actual event page; a
  linked MMA Mania summary says January 17 and is not used for scheduling.
- [Jan 23 announcement report](https://www.mmafighting.com/ufc/523204/gabriel-bonfim-vs-sean-brady-fight-night-event-adds-slew-of-undercard-fights),
  Jed Meshew, November 24: explicitly describes all five imported main-card
  bouts. It attributes announcements to UFC; not counted as another independent
  source on top of MMA Fighting's listing. Its other six bouts are called
  "undercard", which does not resolve CBS's main placement versus the listing's
  preliminary placement.
- [Whittaker interview](https://www.mmafighting.com/ufc/519152/robert-whittaker-says-there-were-other-names-thrown-in-the-hat-before-bogdan-guskov-at-ufc-sydney),
  Mike Heck, November 2: quotes Whittaker's podcast and explicitly identifies
  Guskov as his Sydney co-main opponent. The booking is attributed to UFC;
  not counted as a second placement source alongside that outlet's listing.
- [UFC 336 broadcaster guide](https://www.paramountplus.com/sneak-peak/how-to-watch-ufc-336/),
  Jake Nisse, published November 6: explicit Van–Kape main and Prates–Morales
  co-main and all three start times. Its "no other announced fights" paragraph
  is incomplete/older evidence, not a reason to remove newer official pairings.
  CBS and Paramount belong to the same broadcaster and are not counted twice.
- [Cleveland report](https://www.mmafighting.com/ufc/525215/cody-garbrandt-retirement-bout-announced-for-ufc-cleveland),
  Alexander K. Lee, December 9 10:40 EST, links directly to
  [UFC's December 9 announcement](https://www.ufc.com/news/rising-middleweight-clash-between-6-joe-pyfer-and-13-bo-nickal-headlines-ufc-return-cleveland).
  Opened the underlying UFC announcement: Pyfer–Nickal is explicitly main event;
  Garbrandt–Vera is a "featured bout", and the other five are additional bouts.
  It does not explicitly place those six in main/prelims. Reporting that quotes
  this announcement is not independent corroboration of an unstated segment.
- [Ezra Elliot official profile](https://www.ufc.com/athlete/ezra-elliot) opened:
  heading and upcoming Jan 23 fight say Elliot, while some prose/editorial
  listings say Elliott. Use official display "Ezra Elliot" consistently, without
  allocating separate identities for the spelling variants.

Reviewed the current event-specific news feeds above for newer corrections and
withdrawals. A targeted Google route initially found the official Dallas
announcement, then returned an unusual-traffic challenge; stopped searching there
without attempting to solve or bypass it. No withdrawal correction was established
in the opened material. This is scoped verification, not a guarantee no future
change will occur.

## Withheld candidates — concrete missing/conflicting fields

For each row below, pairing alone is insufficient. Official event pages have no
explicit segment for these bouts. The relevant event-specific source URLs are in
the table above; these conflicts are not decided by majority. Missing entries on
CBS or UFC are incomplete information, not withdrawal evidence.

| Card      | Bouts withheld                                                                                                                                                                                                                                                                            | Exact placement problem                                                                                                                                                |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Dallas    | Diego Ferreira–MarQuel Mederos; Magomed Zaynukov–Piero Guaylupo; John Garza–Toshiomi Kazama; Steven Asplund–Gokhan Saricam; Gilbert Urbina–Robert Valentin; Sam Hughes–Karolina Kowalkiewicz; Ryan Spann–Louie Sutherland; Kennedy Nzechukwu–Elisha Ellison; Alden Coria–Michael Aljarouj | MMA Fighting explicitly preliminary; CBS groups all nine under Main Card; UFC announcement/event page do not resolve it.                                               |
| Jan 23    | Trent Miller–Nick Klein; Ramon Taveras–Roman Gabriel Puga; Jamall Emmers–Ramiro Jimenez; Ty Miller–Christopher Alvidrez; Smilla Sundell–Melissa Mullins; Anna Melisano–Marina Spasic                                                                                                      | MMA Fighting explicitly preliminary; CBS groups all six under Main Card; opened dated report only says undercard.                                                      |
| UFC 336   | Lance Gibson Jr.–Michael Johnson; Cam Nelson–Sean Clancy Jr.; Serhiy Sidey–Louis Lee Scott; Marc-Andre Barriault–Tresean Gore; Gable Steveson–Terrance Chatman; Tanner Boser–Jose Montanha da Silva; Julien Leblanc–Vlasto Cepo                                                           | MMA Fighting explicitly preliminary; CBS groups all seven under Main Card; official event page has no segments. Broadcaster guide does not cover these later bookings. |
| Sydney    | Meng Bo–BoHyun Park; Jiniushiyue–Takaya Suzuki; Rabindra Dhant–Ryo Tajima; George Mangos–Dagiisuren Chagnaadorj; Kaan Ofli–Joanderson Brito; Marwan Rahiki–Joo Sang Yoo; Jonathan Micallef–Sam Patterson                                                                                  | MMA Fighting explicitly preliminary; CBS groups all seven under Main Card. The first four are absent from the partial official event card; no removal inferred.        |
| Sydney    | Tai Tuivasa–Jhonata Diniz; Modestas Bukauskas–Jimmy Crute; Nina Milosevic–Josiane Nunes                                                                                                                                                                                                   | MMA Fighting explicitly preliminary; absent from both partial UFC/CBS listings, so no second explicit segment source.                                                  |
| Cleveland | Cody Garbrandt–Carlos Vera                                                                                                                                                                                                                                                                | MMA Fighting explicitly main; CBS omits it. Today's official announcement confirms booking and says featured bout, without explicit segment.                           |
| Cleveland | Taner Trembley–Manolo Zecchini; Mitch Raposo–Alex Perez; Sean King III–Ollie Schmid; Cezary Oleksiejczuk–Ryan Loder; Jovan Leka–Thomas Petersen                                                                                                                                           | MMA Fighting explicitly preliminary; CBS omits them. Today's official announcement confirms all five bookings but no segment.                                          |

All eight documented cards are included despite partial lineups. The 38 withheld
bouts are not imported as fighter matches. Eleven newly imported fighters receive
one UUID each; existing identities are reused. Optional unverified athlete links
are omitted. Only mma.ufc revision changes, from main's 2026-12-09.1 to
2026-12-09.2; no shared version edit or other collection bump.

## Validation

Frozen-lockfile dependency installation succeeded. Final sequential `pnpm test`
(427 passed, 3 skipped), `pnpm build`, `pnpm lint` and `pnpm typecheck` passed.
Existing suggestion diagnostics remain. Updated catalog-count and broadcast-time
snapshots for the additional cards and fighter subjects. Formatting and
`git diff --check` passed.

Explicit local PostgreSQL run with
`UFC_TEST_DATABASE_URL=postgresql://jackb@127.0.0.1:5432/dtpt_ufc_test pnpm exec vitest run packages/data/src/seed/mma.test.ts`:
four boundary tests passed; the real import test failed with connection refused
at 127.0.0.1:5432. No psql/postgres/initdb tooling is available to create the
required empty database. Real PostgreSQL validation is unavailable, not passed;
no remote database was used. Cloud deployment validation is excluded.

Re-fetched main before publication; unchanged at ed058354. No concrete correction
or provenance check remains unfinished. No production writes, deploy, merge or
sends.
