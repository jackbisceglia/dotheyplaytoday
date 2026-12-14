# December 14 UFC maintenance — Dallas

Fetched main at 4e8b4b11 and fast-forward check reported current. Read AGENTS.md,
runbook and latest December 9 horizon ledger. Repository-scoped open UFC PR
search returned none. Nearest upcoming card is January 16; December 12 has passed.

## Verified subset

One normal HTTPS GET of https://www.ufc.com/event/ufc-fight-night-january-16-2027
returned HTTP 403. Stopped that route, without retries or workarounds.

Opened December 14:

- https://www.mmafighting.com/fight-card/521900/ufc-dallas-rodriguez-vs-garcia
- https://www.cbssports.com/ufc/event/31001890/ufc-fight-night-rodriguez-vs-garcia-january-16-2027/

Both now explicitly place Ferreira–Mederos and Zaynukov–Guaylupo in main.
This resolves their December 9 placement disagreement: MMA Fighting has changed
its segment. Separate editorial and broadcaster listings have no attribution to
each other or a common segment announcement. Added each verified pair, with four
new fighter UUIDs after checking existing subjects. Optional profile links omitted.
Existing card IDs, fighter IDs, feed derivation and four confirmed pairs retained.
Only collection revision bumped, from main's 2026-12-09.2 to 2026-12-14.1.

Before editing, exact-name/event-date searches for withdrawals and corrections
found no newer cancellation. Opened the underlying November 20 UTC Alexander K.
Lee report:
https://www.mmafighting.com/ufc/522430/new-ufc-dallas-fights-include-former-title-challenger-return-of-chanco
It attributes bookings to UFC's press release, without segments. It is not counted
as a third independent placement source. Sherdog's November 19 report
https://www.sherdog.com/news/news/UFC-adds-six-fights-to-2027-Dallas-card-including-Magomed-Zaynukov-203700
failed full open; its search extract credits Nolan King, so it is not full evidence.
Aggregator previews retaining older prelim assignments are leads, with no dated
correction or independent segment reporting established; not used to override the
current two reputable event listings.

## Withheld candidates and source outcomes

For every pair below, MMA Fighting explicitly says preliminary while CBS groups
it under Main Card. URLs are the two full card pages above. Withhold each pair:

- John Garza–Toshiomi Kazama.
- Steven Asplund–Gokhan Saricam.
- Gilbert Urbina–Robert Valentin.
- Sam Hughes–Karolina Kowalkiewicz.
- Ryan Spann–Louie Sutherland.
- Kennedy Nzechukwu–Elisha Ellison.
- Alden Coria–Michael Aljarouj.

Targeted official Updates/date searches, event-specific broadcaster search and
editorial/reporting searches did not yield a newer explicit segment correction.
The opened Lee report confirms bookings, without resolving placement. Other
search hits were databases/aggregators with no established independent provenance.
No cancellation inferred from omissions. These routes are complete for this run;
no concrete correction/provenance check remains pending.

Attempted event guide
https://www.paramountplus.com/sneak-peak/how-to-watch-ufc-fight-night-rodriguez-vs-garcia/
was unavailable; targeted search found no event-specific guide. Opened instead
https://www.paramountplus.com/sneak-peak/ufc-schedule-fights-events-2027/
(Jake Nisse, December 8): confirms Dallas venue/date and 8 PM ET main, no undercard
segments. Not counted separately from CBS. MMA Fighting confirms 5 PM ET prelims
and 8 PM ET main; retained January 16 22:00 UTC / January 17 01:00 UTC and venue.
Official search extracts were not treated as full-page evidence.

Scope is nearest-card publication; later cards retain their December 9 snapshot.
No merge, deployment, production writes or live sends.

## Validation

Initial build lacked tsrs, then frozen-lockfile installation succeeded.
Sequential pnpm build, pnpm test (428 passed, 3 skipped), pnpm lint and pnpm
typecheck passed. Existing suggestion diagnostics remain. Prettier and git diff
--check passed. Updated existing catalog and seed subject-count snapshots.

Explicit local PostgreSQL run using dtpt_ufc_test: four boundary tests passed;
real import failed with ECONNREFUSED at 127.0.0.1:5432. No psql/postgres/initdb
is available to create the empty local database. Real import validation is
unavailable, not passed. No remote database used; cloud deployment check excluded.
Re-fetched main before publication; unchanged at 4e8b4b11.
