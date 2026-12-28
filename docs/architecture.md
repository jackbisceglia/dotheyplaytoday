# Architecture

## Packages and dependencies

- `packages/core` owns domain models, shared HTTP contracts, persistence services, scheduling rules, notifier implementations, and provider-neutral transport boundaries.
- `packages/api` implements the public HTTP API using `core` contracts and services.
- `packages/jobs` implements notification orchestration and scheduled Workers
  using `core` services and notifiers. Internal operational jobs live under
  `src/ops`, grouped by concern.
- `packages/data` owns catalog, event, and development seed data and writes through `core` domain services, including NCAA Division I men's basketball snapshots.
- `packages/web` is the Solid 2 Start-mode frontend and consumes shared `core` contracts.

The feedback write path is intentionally small: its API handler validates the
shared contract and inserts directly through the `Database` service. The
operations Worker's feedback workflow reads directly for its preceding 12-hour
UTC window; there is no feedback domain service because neither path has
reusable domain behavior.

Dependencies point inward toward `core`. The API, jobs, data, and web packages do not provide domain abstractions for `core` or depend on one another for their primary behavior.

Every subject exposes `details.league.id`. Sports-team details are one tagged struct with required `league` membership. Its league field is a discriminated union keyed by `id`, so conference constraints are enforced by the schema and its inferred TypeScript type. MMA fighter and tracking subjects use `league: { id: "ufc" }` without conferences. `SubjectDetails` uses the ordinary project `TaggedUnion` helper with one sports-team member; no suspended schema, custom grouping, or mixed-subject league accessor is needed. Event details retain their existing `leagueId` fields. Generalizing MMA to CombatSports is deferred to [#185](https://github.com/jackbisceglia/dotheyplaytoday/issues/185).

NCAAM and NCAAF league membership contain `apRank`, an integer from 1 to 25 or null for unranked/unavailable. Decoding a missing rank defaults to null, matching the MMA P4P rank convention. No AP poll data is populated or refreshed automatically.

The NCAAM catalog contains 158 teams across 12 conferences and 1,895 stored events (1,893 active) after the [November 30 schedule maintenance](./catalogs/ncaam-maintenance-2026-11-30.md), based on the ESPN snapshot initially fetched on 2026-10-13. The import excluded 1,442 unconfirmed starts before writing the checked-in schedule. The snapshot does not refresh automatically; provider terms/SLA, schedule completeness, and postponement/reschedule semantics remain unverified. Conference rosters were checked against the [NCAA directory](https://web3.ncaa.org/directory/memberList?division=I&sportCode=MBB&type=12) and official conference member pages. Noncatalog opponents remain participant titles without subject/feed edges.

College football follows the same catalog and runtime architecture as NCAAM:
`ncaaf` adds eight football conferences, 112 distinct sports-team subjects, and
707 ESPN-confirmed 2026 games, registered in `SeedCollections` at catalog version
`2026-11-14.1`. The shared college picker recognizes both leagues; their conference
labels remain scoped to each league in the college catalog helper. Existing sports feed edges,
subscription selection, dashboard, daily/weekly rendering, and development seed
window need no football-specific service or migration. Generated headline assets
are checked for all sports subjects. See the [football catalog](./catalogs/college-football.md)
for membership differences, provenance, time checks, release ordering, and refresh limitations.

The `cdl` league has no conference membership and uses the existing sports-team and
two-participant event schemas. The catalog follows the official schedule and
uses the league's match IDs to derive stable event IDs. Sports matchup separators are shared across the dashboard and emails. CDL
matchups display `vs` for either side. See [Kickoff Classic coverage and refresh instructions](./catalogs/cdl-kickoff.md).

SQL migration `0006_subject_league_membership.sql` adds nested membership to existing subjects before new workers activate, including a hand-authored conference backfill for all 124 professional team IDs. It retains legacy fields so old workers can read rows during deployment, and fails atomically for invalid/unmapped membership. Public schemas and writes remain nested-only; no application compatibility decoder is needed. The first release keeps `CatalogSeedVersion` at `2026-10-14.1`. After that deploy and retirement of old workers, migration `0007_remove_legacy_subject_membership.sql` removes the flat subject fields, including on noncatalog rows; catalog revision `2026-10-15.1` triggers the NCAA catalog refresh. Event `leagueId` fields are unchanged. Follow the [two-stage rollout](./runbooks/subject-league-rollout.md); do not combine or force the second-stage cleanup/seed into the first deployment.

## Runtime and infrastructure

- TypeScript and Effect v4 beta.
- Solid 2 Start mode and Solid Router 2 on a Cloudflare Worker. Alchemy adopts
  Solid's `client` environment as static assets and its generated `ssr`
  Fetchable as the Worker entry.
- PlanetScale PostgreSQL and Drizzle, connected to Workers through Cloudflare Hyperdrive V1.
- Alchemy-provisioned PlanetScale database/branches/roles, Hyperdrive, public
  API Worker, notification Worker, operations Worker, and Web Worker. Each
  deployable owns its resource declaration in its package; `alchemy.run.ts`
  orchestrates them.
- Alchemy attaches the exact `production` stage to `dotheyplay.today`,
  `api.dotheyplay.today`, and `jobs.dotheyplay.today`. Other non-development
  stages prepend their normalized stage; `dev_*` stages keep development-only
  URLs and do not claim custom domains.
- The production stack manages HTTPS redirection and a conservative HSTS
  policy as Cloudflare zone settings. It adopts the existing Cloudflare zone,
  retains it on stack destruction, and exposes it to other stages through an
  Alchemy resource reference. Existing DNS records remain unmanaged until they
  are individually declared and adopted. No other stage manages the zone-wide
  settings.
- The API, notification, and operations Workers construct the existing
  `Database` Effect service from a Hyperdrive binding. Alchemy's PostgreSQL
  bridge scopes an `@effect/sql-pg` pool to each Worker event and exposes
  Drizzle's ordinary interactive transaction API; no connected pool is created
  at module scope or shared across invocations.
- Transactional workflows use Drizzle's Effect-native `database.transaction(...)`. Drizzle delegates to its underlying `PgClient.withTransaction(...)`, so domain-service queries inherit the transaction connection from Effect context and nested service transactions use savepoints without threading a transaction object through service APIs.
- Deployed Workers use Hyperdrive against the PlanetScale role's direct PostgreSQL origin. `alchemy dev` bypasses Hyperdrive and uses PlanetScale's pooled origin. Both require TLS; deployed Hyperdrive starts with an origin connection limit of five and has query caching disabled.
- Alchemy seed Actions connect directly to the stage role URL rather than a Worker binding. `pnpm dev:seed` recreates only the calling checkout's development stage and seeds all subjects, real events starting within the current UTC day and the next one, and the development user once; the event window is frozen at stage creation, and ordinary development restarts reuse that state. The exact `production` stage runs a versioned, non-destructive catalog-only import that does not modify users or subscriptions.
- Cloudflare Worker cron for scheduled notifications.
- A shared operations Worker hosts internal scheduled concerns. Its feedback
  workflow runs twice daily and sends recent feedback to the configured
  administrator. It selects the half-open 00:00–12:00 or 12:00–24:00 UTC
  submission window and uses that window as the provider idempotency key.
- Resend email delivery and console dry runs. Scheduled notifications depend on
  the `Notifier` service, with interchangeable email and console layers. The
  provider-neutral `Email` service sends complete outbound emails, and its
  Resend layer factory binds the required sender. Resend also owns SDK calls,
  API-key configuration, retry policy, and provider error mapping.
  Email-provider modules expose a resolved-options layer constructor and a
  Config-backed adapter with the same shape.
- Daily reminders isolate recipients: a failed, defective, or unanswered call is
  logged and the run continues, while interruption still stops it. Database reads
  retry twice within the run. A timed-out send is not retried or marked sent
  because the provider may have accepted it. Recipients that are not due appear
  only as a count in the final `notify: done` log.
- Scheduled runs load only due recipients.
  `Subscriptions.listDueNotificationRecipients()` counts subscriptions per stored
  timezone and schedule, decides each pair with `SubscriptionTiming.isDue`, and
  selects rows by exact match on the due pairs. If fewer rows return than were
  counted, it logs an error and loads everyone instead. The run still checks every
  loaded row. An unreadable row is logged and skipped without affecting other
  recipients. Forced and single-user runs load everyone and still fail on an
  unreadable row. Within a run, each subject's events are read once per local day;
  failed reads are not reused.
- Typed Effect config at runtime boundaries.

### Authentication boundary

Better Auth is mounted in the API Worker at `/api/auth/*` through an
`HttpApi` group with GET and POST wildcard handlers. The handler adapts Effect's server request to
Better Auth's Web `Request`/`Response` boundary, sharing the API's credentialed
CORS middleware and Worker entry point. Better Auth owns endpoint validation and responses; the shared `HttpApi` group
only declares the wildcard transport routes.
The stack supplies the resolved API and Web URLs through `bindApiUrl` and
`bindWebUrl` helpers, keeping URL bindings outside resource construction.
Magic-link and email-OTP authentication are enabled, Better Auth's own signup is
disabled in both plugins, tokens and codes are hashed at rest, and sessions are
persisted in `auth_sessions`. Cookies remain
host-only to the API origin and secure on HTTPS. API and Web origins are trusted.

The existing `users` table is Better Auth's user model. Its normalized email
and existing ID remain the identity key; no parallel application-user table is
created. Auth adds `name`, `email_verified`, `created_at`, and
`updated_at` columns; Better Auth's optional profile-image field is not stored.
The built-in `/update-user` endpoint is disabled until account editing is
implemented, so it cannot write unsupported profile fields.
`User` remains the single table-backed domain schema, and its insert schema
keeps database-managed defaults optional. The unused name is nullable and
optional on insert. Migration 0004 initially marks existing rows unverified.
Its `created_at` default assigns preexisting rows the migration timestamp, not
their original signup dates; grandfathering must not infer signup dates from it.
Migration 0005 grants notification eligibility only to a fixed, owner-trusted
cohort; this is not proof of mailbox ownership and creates no sessions. New
rows retain the false default. Existing users still redeem a magic link or email code to sign
in. The magic-link before hook normalizes the address and looks up the user once
through Better Auth's internal adapter. It carries the user with a normalized
email in request context; the sender silently skips unknown recipients. Better
Auth also has signup disabled, so an unknown address cannot create a row missing
timezone or unsubscribe identity. Both known and unknown requests receive
Better Auth's ordinary success response.

`Auth.make` reads runtime configuration, opens a scoped Promise-native
`pg.Pool` through Hyperdrive, and constructs Better Auth with its Drizzle adapter.
Auth uses standard Promise-native Drizzle over that pool, reusing the existing
user, session, account, and verification table definitions. Drizzle owns the SQL
column names; auth no longer repeats column mappings. Adapter transactions are
enabled. Application persistence remains on Effect + Drizzle. Better Auth awaits
its database work before returning; its optional background-task handler is not
enabled. The API builds its router once during Worker runtime initialization.
Alchemy supplies the live execution context and scope to each fetch. On the
first auth operation in an execution, the Auth adapter uses Alchemy’s
`makeExecutionMemo` to resolve Hyperdrive credentials and construct the SDK.
The adapter reuses the SDK within that execution. Its one-connection pool
closes with the execution scope. Connecting and each query time out after five
seconds, so a database that stops answering fails the auth operation instead of
hanging the request.

Magic-link email uses the existing transactional Email/Resend workflow. After
eligibility is checked, delivery is registered directly with the Worker's
`waitUntil`; it needs no further database access and does not delay the response.
There is no separate auth task queue. Protected reads use
`auth.use(client => client.api.getSession({ headers }))`; the adapter maps SDK
rejections to `AuthRequestError`.
Both reads validate the session user ID through `UserId.makeEffect` and delegate
persistence and decoding to `Users.get` and `Subscriptions.listForUser`.
Responses, including errors, set `Cache-Control: no-store`.

Email OTP is restricted to the sign-in endpoint, which also confirms existing
unverified users through Better Auth's supported redemption flow. A before hook
on `/email-otp/send-verification-otp` normalizes the address, rejects every OTP
type except `sign-in`, and looks up the user once. The sender uses that
server-owned user snapshot to choose confirmation or sign-in code copy and
registers delivery through `waitUntil`. Unknown addresses return the same
success response before a code is stored; neither plugin can create accounts.
There is no verification gate or magic-link fallback for code requests.
The plugin's other routes (email verification, OTP check, password reset, and
email change) are listed in `disabledPaths`. Codes are six digits, expire
after 10 minutes, and are consumed atomically. Three incorrect attempts
invalidate a code. A resend rotates the code, and redemption checks only the
newest one.

The code redemption before hook normalizes the email and records whether the
existing user is unconfirmed. Only after successful redemption does the after
hook add `confirmation: true` to the response for that user. Requests and failed
redemptions do not reveal verification status. Web sets the confirmation query
marker in the sign-in success callback, before Better Auth notifies session
listeners; Landing then carries it to `/home` for the existing confirmation
message. Signup continues to request magic links.

In development stages (`dev_*`), `ApiWorker` uses `SeedConfig` (`SEED_EMAIL`,
defaulting to `fan@example.com`, read during Worker init so Alchemy binds it
when present). When the API Worker's compiled `Stage` is a `dev_*` stage, Better
Auth's `emailOTP` `generateOTP` hook returns `123456` for that exact user's
`sign-in` OTP requests and skips outbound email delivery for that issuance while
preserving hashing, 10-minute expiry, three-attempt lockout, single-use
redemption, confirmation state, and ordinary random-code email delivery for
every other user. Outside `dev_*` stages, the server explicitly rejects
`stage === "production"` and any non-`dev_*` `Stage` even if `SEED_EMAIL` is
present in environment variables.

Auth rate limiting uses Better Auth's in-memory store, shared across auth
instances within a Worker isolate. It allows five magic-link or sign-in-code requests and ten
verification or code sign-in attempts per client IP per minute, using Cloudflare's
`cf-connecting-ip` header. These are per-isolate limits, not a global quota;
multiple isolates and isolate restarts do not share counters. A distributed
limit would require shared storage or an edge rate-limiting rule.

`Subscriptions.listNotificationRecipients()` and
`Subscriptions.listDueNotificationRecipients()` restrict their database queries
to verified users. Forced and normal notification runs load recipients through
those queries, so pending users never enter event lookup, scheduling, delivery,
or last-sent processing. Force only bypasses due-time and
already-sent guards after recipient selection. Persisted confirmation makes
saved subscriptions eligible for subsequent runs under ordinary scheduling
rules; no notification hook, immediate send, or last-sent reset is involved.
Grandfathering and the companion pending-registration implementation form one
deployment unit with this filter; see the [rollout audit](./runbooks/production-deploy.md#notification-eligibility-and-grandfathering-rollout).

Registration uses the API write limiter before persistence or link issuance;
direct Better Auth server API calls bypass its HTTP rate-limit middleware.
The user handler owns the transaction that calls `Users.create` and saves the
selected subscriptions and schedule. New users have `emailVerified: false` and
`name: null`. The unique normalized-email constraint arbitrates concurrent
inserts. `Users.create` unwraps Drizzle's Effect Cause and maps only the email
constraint violation to `UserAlreadyExists`. After rollback, the handler
requests a magic link and returns `DuplicateSignup` (409), preserving the
existing user's settings. Successful creation requests a link after commit.
Issuance failures are logged without undoing preferences or changing either
response, so a later request can issue a replacement.

The notification Worker provisions the email notifier, which renders a
`Notification` and delegates separate delivery metadata and rendered content to
`Email`. Separate transactional confirmation and sign-in link/code views bypass
`Notifier` and provide the same concrete Resend email layer internally. Better
Auth's magic-link callback reuses the recipient from request context to select
the view by `emailVerified`, without another lookup or email normalization. It
forwards the generated URL unchanged. A shared Better Auth before hook selects
the Web `/home` route through `callbackURL`, adding `confirmation=1` only for users
unverified at issuance. It sets `errorCallbackURL` to the Web root without the
marker. The hook covers both registration's server API calls and standalone HTTP
sign-in, retaining validation of caller-supplied URLs. The recipient context is
server-owned and scoped to each issuance, so concurrent requests remain isolated
and callback selection and email copy use the same verification snapshot. The
sender validates the server-owned recipient email and verification state from
the endpoint context before choosing the view. Tokens are hashed, expire after 15
minutes, and are single-use. Issuance is
awaited while the auth pool is open; `WorkerExecutionContext.waitUntil` owns
email delivery, which needs no further database access. Delivery failures are
logged without changing the registration response. The old team-picks signup
email is no longer sent.

Email headlines are pre-rendered PNG banners rather than live text. No Gmail
client loads web fonts, and forced dark modes recolor text but leave images
alone, so the brand's display type only survives as an image. Each banner is
the site's raised primary button in kelly, with the headline in Archivo, the
raised mascot in the top-right corner, and, for subject emails, the subject's
emoji multiplied into the green like a selected Home tile. Each email owns its
headline copy as lines and passes `EmailView` a `Headline` from `core`'s
`email/headline.ts`: a tiled headline built with `makeTiledHeadline`, or a
live-text `TextHeadline` like the feedback digest's, whose last word is set in
kelly. `buildHeadlineImagePath` names each image after its copy, so the email
and the renderer agree on the file; team banners add a league and
abbreviation variant, because team names repeat across leagues with different
emoji. `pnpm @web assets:generate` collects every tiled headline, including one
per catalog team and the generic UFC banner, and renders them into the web
app's `public/email/headlines/`, which is committed and served with the site.
They are 8-bit palette PNGs to keep emails light; the renderer keeps true color
for any banner whose palette version falls below 45 dB PSNR.
Rerun it after building core and data whenever headline copy, the catalog,
team emoji, or the artwork changes. Body copy uses each platform's system UI
font on the client's own background.

Daily team and UFC reminders can be taken over by a theme. `core`'s
`notifier/themes/registry.ts` lists them, and `themeOn` picks the first whose `on`
matches the recipient's local send date and whose optional `appliesTo` accepts
the subject, so a season opener can cover one league. A theme may override the
subject line and headline through `copy`; whatever it leaves out stays as usual.
`christmas`, December 25, and `winter`, the rest of December 1 through
January 1, only change the artwork: the subject's emoji on a bauble hung
from a lit pine branch, and a light strand with snow. Themed banners live in `email/headlines/<theme>/`, one for each
subject the theme covers, so a theme ends without a deploy. Their artwork is
in `web/scripts/holiday.ts`, matched by theme id in `email-headlines.ts`.

The web app registers its own themes in `web/src/lib/themes.ts`, each with a `check()`: `winter`
for December and `christmas` for December 25. `Document` renders the active
ones into `data-themes` on `<html>`, and `global.css` hangs a light strand along
the top of every page, snows on the landing hero, and on Christmas swaps the
hero ball for an ornament.

The operations Worker owns feedback's administrator config, digest rendering,
and a static Resend email layer with its operations-specific sender; `core`
retains the generic email rendering and provider boundaries used by that
workflow.

Web receives both an `API` service binding and the API Worker's complete
resolved URL. The shared typed API client loads a binding-backed HTTP transport
in the SSR environment and uses the public URL transport in the browser;
application calls are independent of that transport choice. API CORS and the
notification Worker consume the Web Worker's resolved URL through late
bindings, avoiding a props-level resource cycle without reconstructing deployed
URLs. See [Alchemy service URL wiring](./alchemy-service-urls.md).

Link previews are served from a committed `public/og.png`, rendered offline by
`pnpm @web assets:generate` (`packages/web/scripts/og.ts`) through satori and resvg. Keeping
it a build artifact rather than a request-time route keeps native rendering
dependencies out of the deploy and gives crawlers a cacheable static asset.
Crawlers fetch `og:image` from their own servers rather than resolving it
against the page, so the tag is absolutized against the incoming request URL.

Web uses all-SSR rendering. The attempted mixed-render design was rejected
because Solid Start mode has no SSR route-prerender hook; producing a static
home document would require post-build output mutation coupled to Alchemy's
asset-finalization order. Cloudflare still serves hashed client assets before
unmatched requests enter the generated Solid Fetchable. Development disables
runtime dependency discovery only in the SSR Vite environment because
Alchemy's workerd runner cannot safely reload an SSR program during an
in-flight request; native ESM dependencies are transformed without
prebundling.

Local production deploys load `.env.production` through
`--env-file .env.production`. Pushes to `main` run the same exact `production`
stage through GitHub Actions, with the production GitHub environment injecting
provider and application configuration directly into the Alchemy process.
Production deploys are serialized, run repository checks before apply, and
verify the Web and API health endpoints after apply. Only pushes to `main` can
start the workflow; production has no manual dispatch path.

The `production` stage owns the retained PlanetScale database and production
branch. Other stages reference that database and own disposable development
branches on PlanetScale's PS-DEV size. Destroy non-production stages when they
are no longer needed so their branch billing stops. Alchemy applies checked-in
migrations before creating runtime roles, Workers, and seed Actions.

One small repository script resolves a deterministic, fail-closed development
stage. A positively identified primary Git checkout uses `dev_<user>`. A linked
Git worktree uses `dev_<user>_<worktree-name>`, deriving the last component
from the worktree directory rather than its branch. The resolver follows
Alchemy's stage alphabet, sanitizes components, verifies Git's common directory
and worktree metadata, and never accepts a non-`dev_` result. All
worktree-aware commands therefore use the same stage: `pnpm -s alchemy:stage`
prints the current name, `pnpm dev` starts it, `pnpm dev:destroy` interactively
destroys it, and `pnpm dev:seed` destroys it with `--yes` before recreating and
starting it. The resolver is an Effect whose Git process, path, and
configuration capabilities come from Effect Platform. Package lifecycle
commands export its result through Alchemy's `ALCHEMY_STAGE` environment
variable; the lookup is case-sensitive and ignores uppercase `STAGE`.
`alchemy.run.ts` remains an ordinary stack definition. Generic deployment
commands are unchanged and do not invoke the development-stage resolver.

Repository tooling targets Node.js 24.18.0 or newer, as documented in
`package.json` engines. The stage script runs directly through Node's native
TypeScript support. Only the stage subprocess uses pnpm's silent flag;
ordinary pnpm commands retain their normal diagnostics.

An abandoned stage can be removed after its linked worktree is gone by
reconstructing the documented stage from the former user and directory name,
then running `pnpm destroy --stage <stage>` from another checkout. The generic
destroy command remains available for this explicit cleanup path. Existing
shared `dev_<user>` state is neither migrated nor automatically destroyed by
the worktree-scoped scheme.

There is no automated D1 data transfer. Seeds rebuild catalog and development
data; the current production owner account must be recreated manually.

### Dashboard data and editing

The dashboard's user and subscription data is a `getPreferences` router query.
Its schedule is a separate `getEvents` router query backed by authenticated
`GET /api/user/events`. The endpoint takes identity from the session and
timezone from the stored user, returns each subscription with its events and
participants, and sets `Cache-Control: no-store`. Core `Events.listForUser`
uses `Users.get` for the timezone, then reads subscriptions, subjects,
active events and participants in one query. Drizzle follows the
`subject_events` join table from each subscription's subject ID to its
events. A shared event appears in every matching subscription, and a
subscription with no matching events retains an empty event list.
The default range runs from today's local midnight through the exclusive
midnight fourteen calendar days later. The endpoint instead reads a block of
`EventsBlockWeeks` (four) local weeks via `SubscriptionTiming.localWeeksUtcRange`:
the current Monday-to-Sunday week onward, or with `?week=YYYY-MM-DD` the weeks
starting on that local date, either way no earlier than today. Naming the date
keeps a block where the client counted it after the user's week rolls over. `SubscriptionTiming.localUtcRange` accepts
a day count and preserves local midnight boundaries across DST;
`localDayUtcRange` is its one-day wrapper. The UI flattens subscription events
into rows, deduplicates normalized participant sets within the same league and
start time, and sorts by start time then event ID, using the timezone already
loaded by `getPreferences` for dates and times. `scheduleWeeks` lists the twelve
local weeks the dashboard pages through, and `getEvents(week)` reads them four
at a time, by the first week's date or `undefined` for the current block. The
page holds for the current block, which `/home` preloads; `Schedule`
keeps reading every block paged into so far plus the one after, so the router
keeps them cached and paging back never refetches. Each later block sits
in its own `Loading` and `Errored` boundaries, so one still loading or failed
never holds the page or the heading.
The `/home` route preloads both private queries on the client only, because
the API cookie lives in the browser, so they load alongside the authenticated
shell's session check.
The dashboard has an `Errored` boundary but deliberately no `Loading`: its
pending read holds the transition, so the authenticated shell keeps its splash
(or blank screen) until the whole page can render with its data, under the same
200ms/400ms thresholds as the session check. The router keeps an entry only
while something reads it, or for a few seconds after, so private data doesn't
outlive the signed-in page. The form derives its saved roster and delivery
times from that data and initializes a separate draft when editing begins. Successful writes
revalidate preferences and events; cancelled or failed writes never replace it.
The pinned schedule filter is a `team` search param, replaced rather than
pushed and matched against the saved roster; changing it reuses the cached
queries. `Schedule` animates a pin change as a FLIP: other rows and days leave
the flow at once, and only transforms and opacity animate the rest into place,
since layout transitions stutter in WebKit.

Signup and the dashboard editor share the `getSubjects` router query and the
presentational `ui/TeamPicker`. The `/home` route preloads the public catalog,
and the dashboard reads it from mount, not the picker that only mounts
while editing, so the entry stays cached and the editor opens without a second
fetch. Selection feedback lives beside the shared picker rather than under
signup.

## Weekly digest

The notification Worker keeps its quarter-hour daily reminder cron and adds a
separate Monday batch at 11:00 AM Eastern. Cloudflare cron fires at both 15:00
and 16:00 UTC Mondays (`0 15,16 * * MON`); an Eastern-time guard admits exactly
one candidate across daylight saving changes. Use the named weekday because
[Cloudflare numbers Sunday as 1](https://developers.cloudflare.com/workers/configuration/cron-triggers/#supported-cron-expressions),
unlike Unix cron. Alchemy passes the cron expression through unchanged.
The guard and week selection use Cloudflare’s scheduled timestamp, so late
execution retains the same batch.
`jobs/src/weekly-digest` filters verified recipients through the team and MMA
eligibility helpers in `weekly-digest/scope.ts` before grouping by user. The
helpers use tagged-union guards and require matching subject/detail variants:
`sports_team` (including NCAA), `mma_fighter`, and `mma_tracking` are supported.
It sends one personalized email per user, without consulting daily send times
or last-sent timestamps. It uses the existing `Events.listBySubject` active-event
query with a half-open local-week UTC range and never writes a subscription's
`lastSentAt`.

Core's `weekly-digest` model carries subject/event `groups`. Its email
composition owns the headline, quiet-week copy, and footer, using
existing headline and link primitives. `weekly-digest/sports.ts` adapts a
group into a display title and date/label/time rows. It validates subject and
joined event/participant variants once at that adapter boundary, then uses
narrow sports types for chronological ordering, local times, home/away roles,
and full matchup labels with the followed team first (`vs` at home, `@` away).
Participant titles carry no subject identity, so the adapter uses the shared
`events/variants/sport.ts` subject-side helper, also used by daily emails, to
match the normalized subject display title. It returns
`SportsScheduleRenderError` when the side or roles cannot be resolved.

The shared email module’s `ScheduleSection` only lays out a title, rows, and
caller-supplied `emptyText`, with matching HTML/plain-text output and escaping.
Each row is a bullet label with its comma-separated date and time beneath it,
reusing the existing email bullet layout. The sports adapter supplies both team names;
section headings still group the subscriber’s teams.
It has no team/game fields, event tags, eligibility rules, or weekly copy.
Historical email blocks retain their existing behavior.

`weekly-digest/mma.ts` adapts UFC fighter and coverage picks into the same
display rows. The adapter validates subject and joined MMA event variants once, then lists
full card titles ordered by their local main-card starts. It uses the existing
fighter and All/Numbered feed links; selection remains anchored to the event's earliest
broadcast start within the local week, while the displayed date/time belongs
to the main card and may fall on the next day. Invalid variants fail the whole
recipient digest with `MmaScheduleRenderError`, logged like team render errors.
There is no fight lineup: fighter and coverage picks both show the full card
and main start under their own section heading. A shared card appears under
each matching pick, consistent with team sections; cross-section deduplication
is intentionally absent. Existing mutual exclusion of All/Numbered coverage
prevents two coverage picks.
Composition exhaustively matches the subject detail tag to the team or MMA
presenter and supplies the same
“No events this week.” empty text to both. The headline and footer use “teams”, including for UFC subscriptions.
No registry or sports behavior is added to the shared layout.

Weekly sending requires no new database schema or saved email snapshots.
Each send uses `weekly-digest:<user-id>:<Monday-date>` as its provider
idempotency key. The email adapter retries transient failures within a send;
recipient-specific render and provider failures are logged while the batch
continues. There is no durable record of individual batch completion. Repeated
or concurrent runs rebuild content under the same key; changed schedules or
roster edits may
produce a provider idempotency conflict. [Provider deduplication](https://resend.com/docs/dashboard/emails/idempotency-keys)
lasts 24 hours, so the key alone does not guarantee once-per-week delivery. Within one send,
bounded adapter retries reuse the same rendered payload.

`POST /test/weekly-digest` is a development-only trigger using the existing
notify options and CLI's `--weekly` flag. A dry run logs the rendered email,
uses no email provider, and writes no delivery state. Production exposes no
manual trigger. The Worker and generated weekly headline asset deploy together.

## Testing and validation

API contract tests live in `packages/core/src/contracts/__tests__`, named for
their owning contract modules. The assembled HTTP API and its transaction
fixture live in `packages/api/src/__tests__`; auth and rate-limiter tests stay
beside those services. Browser typed-client tests live in
`packages/web/src/lib/__tests__`. HTTP write tests mock persistence and verify
orchestration, not database rollback.

- Schema-only and domain-only tests continue to run locally.
- The removed SQLite suites are represented by the behavior-focused [PostgreSQL persistence test plan](./test-plan/postgres.md). Reintroduce and prune those cases against disposable Alchemy-managed branches.
- The opt-in PostgreSQL infrastructure test deploys a disposable database and Worker stack, queries PlanetScale through Worker → Hyperdrive, and destroys the stack. It requires both provider credentials.
- Provider and network boundaries may use fakes.
- Test files share one module graph per Vitest worker, because re-importing Effect
  and Alchemy for every file dominated suite CPU. Files that mock modules, stub
  globals, or patch prototypes run in the `isolated` project listed in
  `vitest.config.ts`; add a file there when it starts doing so.
- Behavior changes require focused tests covering the changed path.
- Repository-wide completion checks are `pnpm lint` and `pnpm typecheck`.

Transaction rollback integration tests must run only against disposable
Alchemy-managed PlanetScale branches. They remain opt-in because local database
substitutes are not representative of the production transaction path.

Catalog imports decode the checked-in data and validate feed references before
opening one transaction. By default, seeding skips events whose `startsAt` is
before yesterday at 00:00 UTC, using one cutoff for the import. Events exactly
at the cutoff are included. Filtering happens before database calls and also
removes feed references to skipped events from the import; existing historical
events, participants, and feed rows remain untouched. Correction imports can
explicitly use `seedCatalog({ strategy: "all" })` for the checked-in catalog, or
`seedCatalog({ collections, strategy: "all" })` for supplied data. The default
strategy is `"future"`. This cutoff applies only to seeding; shared
`Events.upsert` remains unrestricted. Event source IDs are resolved into feed edges while
that transaction executes batched multi-row writes (chunked at 500 rows) on its
reserved PostgreSQL connection. This preserves full-catalog rollback while
avoiding per-row WAN round trips and concurrent operations on one transaction
connection. Seed Actions use the direct stage
role rather than a Worker or Hyperdrive connection, and catalog revisions should
remain bounded so the transaction does not become an unbounded deployment
operation.

Each registered collection in `SeedCollections` declares a required manual
`revision` formatted as `YYYY-MM-DD.N` (strict whole string with a valid
calendar date and positive integer suffix), replacing the former shared
`CatalogSeedVersion` constant. `CatalogDeployRevision` derives the
`SeedProduction` Action's `version` input via
`SeedCollections.map(({ id, revision }) => \`${id}::${revision}\`).sort().join("\n")`,
preserving `SeedCollections` order in place and remaining invariant to registry
reordering. Collection `revision` metadata is validated at schema/derivation
boundaries, omitted as optional on test fixtures, and never written to database
rows. Migrating `SeedProduction` from the former scalar `CatalogSeedVersion` to
this multiline manifest changes its Alchemy `inputHash` on the first production
deploy after rollout, triggering one idempotent whole-catalog reimport. Because
`SeedProduction` remains a single transactional whole-catalog importer, bumping
any collection's `revision` opts into re-importing the entire checked-in catalog
(including any unbumped checked-in edits in other collections).

### Lint policy

Each package's `oxlint.config.ts` imports and extends the root config with
`extends: [base]`. `pnpm lint` checks every package in one Oxlint process, so the
type-aware program is loaded once, and still applies each package's own config.
It runs four threads to bound peak memory. The root
config enables `options.typeAware` using `oxlint-tsgolint`, so package scripts
and direct `oxlint` runs need no flag. Build dependent packages before linting,
as production CI already does. `pnpm typecheck` and the four non-web package
builds run `tsrs` 0.20.1 (TypeScript 7.1 beta). The install prepare hook uses
`@effect/tsgo` 0.63.0 to patch both `tsrs` and TypeScript 7.0.2, preserving
Effect diagnostics for CLI checks and tools/editors that resolve `tsc`.
Vite still builds Solid client/SSR output.

Oxlint's native checker supplies lint diagnostics, not Effect language-service
diagnostics. The web config omits the obsolete `baseUrl` option while preserving
its relative `~/*` mapping.

The root config explicitly preserves the previous ESLint recommended and
TypeScript strict/stylistic type-checked rule policy, including unused `_`
exemptions and `type` declarations. `no-unnecessary-condition` and
`prefer-optional-chain` are explicitly enabled despite their nursery status in
the migration tool. Strict-mode-only `no-dupe-args` and `no-octal` have no Oxlint
equivalent. Prettier remains the formatter.

Anti-slop is vendored under `tooling/oxlint/anti-slop`, with revision
and licenses recorded there. Enabled rules reject chained assertions, unexplained
assertions, known-value widening, unsafe assertion round trips, broad object
parameters and unknown return/type-alias contracts, reflective property access
and calls, conditional empty-object spreads, and repeated eager array passes or
accumulator copying. `as const` does not require a safety comment.

The conditional-spread rule is locally tailored to require `exactOptional` for
optional field construction. It preserves property omission and expression-based
construction. `exactOptional` omits only `undefined`; truthy-only conditions must
still be represented explicitly, such as passing `enabled ? value : undefined`
to the helper. The rule provides no automatic rewrite because an
arbitrary condition may have different omission semantics. Local changes are
recorded in the vendored provenance file.

The adoption deliberately leaves these upstream policies disabled:

- Unknown input parameters, runtime `typeof`, and broad dictionaries require
  separate decisions about error/I/O boundaries and diagnostic metadata.
- Module mocking requires reviewing existing auth and Resend test seams.
- Shape naming requires reviewing exported configuration aliases.
- Spacing remains a formatting choice; adopting it would create an unrelated
  repository-wide whitespace diff.
- Effect-specific rules remain opt-in: tagged literals are legitimate encoded
  seed data, and constructor naming also matches plain functions such as
  `makeTiledHeadline`.

Two existing event-service tests retain narrowly suppressed chained assertions
for deliberately partial database fixtures. All remaining non-const assertions
must state their specific invariant in a nearby rule-qualified comment:
`lint(anti-slop/require-safety-comment-for-type-assertion): reason`. Moving those
tests to a full driver seam is a separate testing refactor.

## Follow-up work

Separate follow-ups are:

1. Implement the remaining PostgreSQL persistence test plan against disposable Alchemy-managed branches.
2. Evaluate Alchemy `Drizzle.Schema` and generated migrations after the explicit migration flow is stable.
3. Evaluate native PostgreSQL `UUID` and `TIMESTAMPTZ` columns independently of this migration.
4. Add account email/timezone editing. Cookie sharing
   across subdomains is intentionally still disabled; browser calls target the
   API origin with credentials.

## Public API

- `GET /api/user`: authenticated user's email and timezone.
- `POST /api/user`: save a new unverified user and subscriptions, then request a confirmation link; duplicate signup requests another link and returns 409 without changing preferences.
- `GET /api/user/subscription`: authenticated user's subscriptions with subjects.
- `POST /api/user/subscription`: replace the session user's one to four teams and fixed send time atomically; retained subscriptions preserve IDs and last-sent state.
- `POST /api/user/unsubscribe`: delete the authenticated user when no token is supplied, or the token owner for an unauthenticated email link.
- `GET /api/subjects` returns the full public catalog.
- Better Auth `/api/auth/*`, feedback, and ping retain their existing routes.

Global API middleware sets `Cache-Control: no-store`. The subjects list
handler opts into [Workers Cache](https://developers.cloudflare.com/workers/cache/)
with `public, max-age=0, s-maxage=3600` only for 200 responses to the exact
`GET /api/subjects` URL. Browser and SSR service binding
requests retain separate `Vary: Origin` variants when their origins differ.
Production binds the successful seed's revision to the API Worker. Each
revision bump, including schedule-only changes, starts a new Worker version
with a cold cache after seeding. If the database changes without a new API
version, existing entries can remain fresh for up to one hour.

Contracts follow OpenCode's instance HttpApi structure: each domain exports a
`*Api`, and `contracts/api.ts` composes them with chained `addHttpApi` calls.
The shared contracts remain in `core`; matching implementation files live in
`api/src/handlers` and export `*GroupLayer` layers built with `HttpApiBuilder.group`.
The API root provides each group layer directly, including `UserGroupLayer`
and `SubscriptionGroupLayer`.
Registration and unsubscribe contracts live with the user group in
`contracts/user.ts`. `UserApi` composes both groups and applies `/user` once;
the subscription group declares only `/subscription`. The generated
client exposes `user.get()`, `user.create()`, `user.unsubscribe()`, and
`subscription.list()` / `subscription.update()`. Read responses compose existing domain schemas;
there is no Account model. Identity comes exclusively from the session.

Browser API requests include credentials. API cookies remain host-only, so Web
SSR cannot assume it has the session cookie. After a browser verifies a session,
Web stores a non-authoritative local auth hint. A synchronous document script
uses that hint to replace-navigate root visits to `/home` before the SSR landing
page paints; the authenticated route still verifies the real session and clears
stale hints. In-app visits never paint the landing page for a signed-in session
either: the landing route renders nothing once the session is authenticated,
and the header wordmark links signed-in visitors to `/home`. The root route exposes code sign-in through a query-driven modal, and
`/home` provides confirmation, sign-out, and unsubscribe entry points. The dashboard loads private preferences in the browser and shares its team
picker with signup. Its edit draft supports save/cancel, team removal, and send
time changes; account email/timezone editing remains separate work. Existing
emailed links land on Web `/unsubscribe/:token`, whose typed caller uses the
new endpoint; no legacy API alias is needed.

## Infrastructure dependencies

The infrastructure uses Alchemy beta.88, Effect 4.2.1, and Drizzle
`1.0.0-rc.5`. The Alchemy Drizzle bridge declares an exact peer on the
final Drizzle release candidate. Effect's platform and SQL packages share
the same Effect version. The workspace pins `ws` to keep a single Alchemy
peer resolution across the providers and their transitive dependencies.

The Cloudflare and PlanetScale providers ship as `@alchemy.run` packages.
The PostgreSQL bridge uses `@alchemy.run/drizzle/Postgres`, standalone Vite
uses `@alchemy.run/cloudflare-runtime`, and the API uses `Platform` from
`alchemy/Http` for its fileless HTTP services.

### UFC variants and catalog reconciliation

`SubjectDetails` includes `mma_fighter` and `mma_tracking`; the existing subject
selection API, subscriptions table, shared four-pick policy, and notification
orchestrator serve both sports and UFC. The subscription service rejects two
coverage subjects in one selection. Tracking details use `scope: numbered | all`.
Fighter details carry a nullable
men's P4P integer rank (1–15); decoding defaults an absent key to null for existing
JSON rows. The shared UFC picker uses ranks 1–15 for its empty search state and
searches the full supported roster otherwise. Each fighter appearance is a
`mma_card`
variant row in the existing participants table, linked to its card by eventId.
Participant details contain display title, fightId, and required placement (prelims or main).
Subject-event feed associations determine subscription matches, as with sports.
Only publish fight participants after UFC confirms their segment assignment.
Within a card, opponents share a fightId; renderers group those rows for display.
Event and participant row schemas require each row tag to match its details tag
on reads and writes, including joined event decoding.
There is no fights table or event-level fights array. The importer validates
one or two fighters per group and consistent placement. Fight IDs are grouping
keys within the card; subscription matching uses the existing SQL subject_events
relationships, independently of these display groups.
Sports participants retain their home/away roles. Both variants use the existing
Events.setParticipants replacement and event query relation. Participant row IDs
are regenerated on replacement; event and fighter subject IDs remain stable.
There is no per-fight scheduling. Every event retains its
required startsAt instant and the existing NOT NULL database constraint. UFC
uses the earliest confirmed broadcast start; the variant's timings struct adds
required prelims/main timestamps for rendering; both must be
confirmed before importing a card. Early prelims fold into prelims; startsAt must
match timings.prelims.
The existing range queries, local-date handling, and notification scheduler are
unchanged. No database migration is needed.

UFC follows the sports catalog layout: `mma/ufc/{subjects,events,index}.ts` exports
a collection registered in `SeedCollections`. The shared catalog importer,
development subset, summaries, and historical cutoff apply to both families.
The importer uses existing Subjects/Events services in one transaction, with
MMA-specific identity validation and reconciliation of MMA feed edges for each
imported card. Sports feed writes retain their existing additive behavior. Checked-in card snapshots replace the event JSON
through the ordinary event upsert and participant rows through setParticipants. Omitted cards remain untouched; source review
preserves known information when upstream listings are incomplete. Delivery
remains per subscription, including last-send state and provider idempotency keys.
Dashboard cards deduplicate by event ID and collect all matching subjects.
Schedule rows share that subject list for focus and match reasons, with separate
sports-game and MMA-card variants for display. Subject presentation matches on
the details tag; sports-specific catalog helpers remain sports-only.

See [UFC catalog updates](./runbooks/update-ufc-catalog.md) for source authority,
broadcast timing, rollout ordering, and the local PostgreSQL integration test.
