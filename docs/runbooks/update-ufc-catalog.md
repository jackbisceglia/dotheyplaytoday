# Update the UFC catalog

UFC uses the versioned catalog action, alongside the existing team collections.
Edit `packages/data/src/mma/ufc/events.ts` and `subjects.ts`, validate, and bump
`revision` (`YYYY-MM-DD.N` with a positive suffix) in
`packages/data/src/mma/ufc/index.ts`. Like each sports league,
UFC exports a collection from `index.ts` registered in `SeedCollections`.
`SeedProduction` derives its `version` input from all registered collections'
sorted `<id>::<revision>` pairs and runs the shared transactional whole-catalog
`seedCatalog` import whenever any collection's `revision` changes (whole-catalog
opt-in caveat: bumping `mma.ufc` re-imports every checked-in collection, and
unbumped checked-in edits in another collection are still imported on the next
triggered seed). Its default
`future` strategy skips events before yesterday at 00:00 UTC; use `strategy: "all"`
for explicit historical corrections. Skipped cards and their existing feeds remain untouched. Development includes all supported fighters/coverage subjects and
only cards in the existing two-day seed window.

## Product rules

- Each fighter is an independent subject. UFC coverage is one subject selection:
  Off (no subject), Numbered, or All. All includes numbered cards and Fight Nights;
  Contender Series, standalone Ultimate Fighter events, and exhibitions are excluded.
- Each team, fighter, or enabled coverage choice uses one of the four shared picks.
  Numbered and All cannot be selected together. Coverage changes preserve fighters.
- Delivery follows the existing team rules: one email per due subject per local
  day, containing every matching card. Following both opponents and coverage can
  yield three emails. Separate cards remain separate entries in those emails.
  Dashboard cards merge by stable card ID and show every match reason.
- Successful sends update that subscription's last-send state. Rescheduling to a
  later local date can produce an ordinary email on that date, just like sports.
  Same-day updates do not trigger another ordinary email for an already-sent
  subject. No separate post-send correction alerts are implemented.
- Unverified users remain ineligible, including forced runs. Dry runs don't mark
  sent; failed sends don't mark sent. Provider retries use the existing key
  (subscription ID plus scheduled send instant). This retains existing provider
  idempotency limits, including the provider's retention window; it is not a new
  permanent exactly-once delivery ledger. Force retains existing sports semantics.

## Authoritative sources and identity

Prefer [UFC's event listings](https://www.ufc.com/events), official event pages,
event-update announcements, and [athlete profiles](https://www.ufc.com/athletes/all).
Keep the official UFC URL as the import record's source identity. Record the
actual evidence URLs, publication/retrieval dates, and facts they establish in
the PR; an official identity URL is not a claim that its page was accessible.

When official material is inaccessible or omits a fact, two reputable,
independent sources may establish that fact. Both must explicitly agree on the
same event, fighters, segment, or broadcast time being changed. Syndicated copies
or articles repeating the same underlying report count as one source. Candidates
include established MMA reporting, event databases, and broadcaster listings;
being on that list alone does not make a claim verified. Prefer full source
content over search snippets and check that it is current. Accessible official
updates take precedence over older secondary reports; unresolved contradictions
must be reported, not decided by majority vote.

Verify each field independently. Bout announcement does not establish placement;
require explicit main-card/prelim labels, never infer placement from list order.
A timing conflict does not block independently corroborated lineup changes on an
existing card: retain its last confirmed times and flag the conflict in the PR.
Do not carry forward times explicitly invalidated by a confirmed postponement;
use the cancellation/time policy below. New cards still require verified venue
and both broadcast times. Unknown placement remains unsupported.

After a source access failure, try up to three materially different public source
routes for the missing fact. Respect access restrictions; do not bypass CAPTCHAs,
logins or rate limits. Continue checking other fields and cards. Open a scoped,
ready-for-review PR for changes meeting this evidence policy even when other
facts remain unresolved. Human review and merge remain the release boundary.
Never infer cancellation from a missing search result, failed scrape, or shortened
listing. Report verified changes, verified no changes within stated coverage,
partial verification, or blocked, with specific withheld facts and source outcomes.

Git history and the collection's `revision` track updates; there is no separate
per-card revision or stale-snapshot check.

### Historical snapshots (not current maintenance gates)

The following dated notes describe past imports, not permanent withholding rules
or the current catalog horizon. Reassess withheld bouts using the evidence policy
above on each run.

The October 9, 2026 snapshot covers the rolling month through November 9:

| Card | Official source | Prelims (UTC) | Main (UTC) |
| --- | --- | --- | --- |
| Allen vs Duncan | [October 10](https://www.ufc.com/event/ufc-fight-night-october-10-2026) | Oct 10 21:00 | Oct 11 00:00 |
| Buckley vs Malott | [October 17](https://www.ufc.com/event/ufc-fight-night-october-17-2026) | Oct 17 21:00 | Oct 18 00:00 |
| UFC 333: Volkanovski vs Evloev | [October 24](https://www.ufc.com/event/ufc-333) | Oct 24 14:00 | Oct 24 18:00 |
| Moicano vs Nolan | [October 31](https://www.ufc.com/event/ufc-fight-night-october-31-2026) | Oct 31 21:00 | Nov 1 00:00 |
| Bonfim vs Brady | [November 7](https://www.ufc.com/event/ufc-fight-night-november-7-2026) | Nov 7 22:00 | Nov 8 01:00 |

The [September 29 UFC announcement](https://www.ufc.com/news/tickets-sale-october-10-october-31-and-november-7-ufc-fight-night-events-meta-apex)
confirms the APEX lineups and 5 PM / 8 PM Eastern broadcasts. November 7 uses
EST, after the November 1 DST transition; October's APEX cards use EDT.
UFC 333's 10 AM EDT early prelims become its prelims start. For Edmonton,
[UFC's Canadian announcement](https://www.ufc.com/news/pivotal-welterweight-bout-between-joaquin-buckley-and-mike-malott-headlines-ufc-return)
lists early prelims at 5 PM Eastern, also folded into prelims. The current
UFC 333 event page lists Pico–Keita; it supersedes the older opponent announcement.

There are 36 fights with confirmed placement and 72 participating fighters.
The 260 fighter subjects remain independently followable, including fighters
whose announced bouts are withheld pending placement. Existing IDs
remain unchanged, including Allen–Duncan's reserved card ID ending in 000002.
The historical UFC 332 card leaves the active checked-in window; omitting it
does not delete its stored event or associations. Keep its original UUID ending
in 000001 reserved if a historical correction is needed.

At that snapshot, October 31 and November 7 had published headliners but no
confirmed segment assignments for their other announced bouts. Those 22 fights
were withheld under the policy then in force. Their fighter subjects were retained;
without a published participant row, those follows do not match these cards.
Lucia Szabova has an announced bout but no verified athlete profile URL; omit
that optional display link until UFC publishes one. José Souza's official
profile uses the slug [jose-henrique](https://www.ufc.com/athlete/jose-henrique).
This is a reviewed snapshot, not a guarantee that every future announcement is
already included. Adding supported fighters does not require an upcoming fight.

The October 12 fighter audit includes all 176 unique fighters in UFC's October 6
champion, divisional top-15, and men's/women's P4P lists. Existing lineup subjects
are retained, bringing the catalog to 260 fighters and two coverage subjects.
Israel Adesanya is included even without a booked fight. The ranked division
snapshot in `packages/data/src/mma/ufc/index.test.ts` checks complete coverage and
rejects duplicate names after accent/punctuation normalization. Refresh it with
the next ranking update. This scope covers ranked fighters and imported lineups,
not the entire active UFC roster. Add other supported active fighters as needed;
include an optional profile URL only when verified against an official athlete
page. Missing profile links do not prevent following a fighter.

Maintain men's P4P ranks in fighter details using [UFC rankings](https://www.ufc.com/rankings).
The current top-15 snapshot is from October 6, 2026. Set `p4p` to the integer
rank (1–15), or `null` for unranked fighters and all women's fighters. Clear old
ranks when updating the list; add missing ranked fighters even without a booked
fight, using an empty feed list until an imported card includes them. The picker
shows ranks 1–15 when search is empty. Bump `revision` in
`packages/data/src/mma/ufc/index.ts` after rank changes,
as for other catalog updates.

### Ongoing identity and update rules

1. Allocate a UUID once for each new fighter and card. Keep a card's
   `sourceId` (`mma_card:ufc:<allocated UUID>`) and `id` forever. Do not derive IDs
   from a title, headliner, URL, venue, scheduled date, or opponent names. Search
   the checked-in catalog before allocating; fighter profile slugs can change.
2. Rename fighters or cards in place. Fighter participant titles must match their
   subject display names; update both together when correcting a name, keeping
   the subject ID. Fighter feed IDs are derived from these titles; participant
   JSON does not repeat subject IDs. When an opponent changes,
   replace the corresponding participant row. Opponents share a `details.fightId`
   within the card and the same required `details.placement` (prelims or main).
   Never publish new fight participants without confirmed segment placement;
   hold the fight out until the evidence policy above establishes it. Early-prelim
   fights use prelims.
   A partial source that omits an existing confirmed placement does not erase it.
   A known fighter with an unknown opponent has one participant in that group.
   Do not invent an opponent subject. Fight IDs are display grouping keys, not
   subscription identities; use ordered keys such as `fight-1`, `fight-2` to
   control display order. Renderers sort these keys numerically within text.
3. Treat the checked-in card JSON as the authoritative current snapshot of our
   catalogued lineup. Reseeding replaces event details and participant rows
   atomically; remove withdrawn participants or update their details. Don't
   delete fighter subjects when they withdraw.
   This is a manual catalog, not a raw scraper payload: a missing fight on an
   incomplete source page is not evidence of withdrawal. Carry forward known
   fights until a removal or replacement is confirmed.
4. Retain confirmed metadata when a source omits fields. Venue and both
   timing instants are required. Hold new cards with missing times out of the
   catalog. Review the diff and bump `revision` in
   `packages/data/src/mma/ufc/index.ts` for updates;
   reseeding the same snapshot is repeatable. Replaying an older catalog will
   restore its old values, exactly as for sports, so use the current checkout.
5. Mark a cancelled card `availability: "cancelled"`; do not delete it. For a
   postponement without a confirmed replacement time, mark it cancelled while
   retaining the last confirmed start and timings. It remains absent from dated
   schedules/reminders until reactivated with confirmed times and the same ID.
6. Imports use the core Subjects service to clear MMA feed edges, then rebuild
   them through the same `Subjects.addToFeed` path as sports. This applies to each
   included card only, inside the same
   transaction as the card update. They never remove omitted cards, unrelated
   league edges, users, or subscriptions. Numbered cards match both coverage
   subjects. Only fighters in the current participant list match fighter follows.

## Time policy

Store confirmed prelim and main-card broadcast instants in UTC. If early prelims
exist, use that earliest preliminary start for prelims.
Resolve the source's local time using the named IANA zone and the date (including
DST); don't apply a fixed UTC offset year-round. Verify unusual DST ambiguity
against the source's published offset. Never estimate individual fight times.

Every imported card must supply a confirmed event-level startsAt instant, chosen
as the earliest confirmed broadcast start. It is the single scheduling anchor,
using the same local-day and DST behavior as sports games. The MMA details.timings
object supplies required prelims/main timestamps for email and schedule
enrichment. Both must be confirmed, non-null instants ordered prelims <= main.
The event startsAt must equal timings.prelims.
Never fabricate an instant. The venue is a required title/location struct.

Hold new cards without confirmed event/main-card times out of the import. Missing
timings in a partial source update do not erase the last confirmed values: carry
those values forward in the reviewed import. If the source confirms a postponement
without a replacement time, explicitly mark the card cancelled/inactive while
retaining its last confirmed instants. Reactivate the same ID with its revised
startsAt and timings once confirmed. Absence from a partial source alone never
cancels a card.

## Validation and rollout

For catalog-only changes, run `pnpm check:catalog` once: backend builds, data
tests, workspace lint and workspace typecheck. No test outside `packages/data`
reads the catalog, and the production workflow runs the full suite before
deploying. If the change touches code outside `packages/data`, run `pnpm build`,
`pnpm test`, `pnpm lint`, and `pnpm typecheck` instead. For the real
PostgreSQL import/selection test, create an empty local database named
`dtpt_ufc_test` and run:

```sh
UFC_TEST_DATABASE_URL=postgresql://USER@127.0.0.1:5432/dtpt_ufc_test \
  pnpm exec vitest run packages/data/src/seed/mma.test.ts
```

The test rejects remote hosts/other database names and rolls back its migrations
and writes. The cloud infrastructure test requires deployment and is a separate,
explicit operational step.

No new database migration or subscription backfill is required for production,
where these variants have not been published. Recreate any disposable development
seed using the former three-segment timings, mma_coverage tag, coverage/kind fields, or nested event lineup before
testing the current mma_tracking/scope/category and participant schemas. The event
and participant tables retain their current columns, including required startsAt
on events. Release all API/jobs/web
readers with support for the new variants before enabling catalog revision
2026-10-09.4. The importer is PR 2 and UI is PR 3: keep catalog publication gated
until the complete stack is ready. The standard Alchemy action seeds during
deployment, so coordinate that action with the reader rollout. Rolling readers
back after publishing UFC data requires removing/archiving that data and its
subscriptions first.

Before a production rollout, refresh the catalog and expand the
supported fighter/card horizon as needed. This version uses reviewed, checked-in
updates; it does not poll UFC or guarantee a complete roster/schedule.
