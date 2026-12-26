# Product

## Purpose

`dotheyplaytoday` lets users subscribe to supported sports subjects and receive a notification when a matching event occurs on their local calendar date.

**Subject** and **Event** are intentionally reusable domain terms. Sports teams and games are the current production implementation, but the model can support other event-driven subjects without redefining the core behavior.

On the signed-out landing page, both “Sign up” and “Get game-day updates” jump to the roster form. The decorative mascot balances a basketball once and looks toward the headline. With reduced motion enabled, it starts in that final pose.

Registration uses `POST /api/user`. Users can select up to four picks shared across teams, UFC fighters, and UFC card coverage. New registration saves the user, timezone, teams, and schedule together. Submitting signup again preserves all existing preferences and returns `DuplicateSignup` (HTTP 409), while requesting another magic link.

## Dashboard

The `/home` heading reads “Welcome back.”

Signed-in users see their selected teams on `/home` as a fixed set of roster
tiles, one per allowed pick, under a sentence naming the send time. Edit, or the
first empty tile, edits in place: the tiles stay put, the send time in the
sentence becomes a select, and the shared league/team picker opens below. Teams can be removed from their tile or toggled
in the picker, with one to four picks required to save; a full roster fades the
remaining teams. The send time applies to all selected teams. Cancel discards
the draft; Save persists the picks and time together. Retained teams keep their
delivery history. Email and timezone are not shown.

In view mode, the schedule below the roster pages through twelve local
Monday-to-Sunday weeks one at a time, grouped by day and
ordered by game start, with quiet group headings and light row separators. It
opens on this week, showing today onward. A bold heading names the week, “This
week”, “Next week”, or a later week's dates as in “Dec 28 – Jan 3”, beside
previous and next keys that stop at the first and twelfth weeks. Later weeks
load in the background; one still loading shows placeholder rows, and one that
fails reads “We couldn't load this week.” with Try again. Every day heading pairs a bold day name,
“Today”, “Tomorrow”, or the weekday, with its lighter date, as in
“Tomorrow Oct 5”. Each row
puts a neutral, medium-weight local start time beside the teams and home/away
matchup, and ends with a light grey league tag. Matching participant sets at the same start time appear once, including
when both teams are subscribed; the first subscription supplies the row’s order.
Both subscribed sides show their emoji and bold nickname within that one row.
Rematches and doubleheaders at different start times have separate rows.
Cancelled games are excluded. An empty week reads “No events listed.” Editing replaces the list with the
picker while keeping the heading, send-time sentence, and roster anchored.
Roster tiles switch immediately on Edit, Cancel, and Save; the schedule then
reopens on this week.

Hovering a roster tile with a mouse previews that team's games: the tile
takes the picker's selected fill, and every other row, and any day heading
without one of its games, fades and loses its color. Clicking or tapping a tile
filters the schedule to that team instead: the other rows and days collapse so
its games slide up together, reading “No Saints events listed.” if
it has none that week. The filter holds across weeks until the same tile is
pressed again, which is how touch screens get it, and outranks hovering another tile. It's recorded in the
URL as `?team=mlb-mil` (league and abbreviation). A link for a team that isn't
picked shows the full schedule, and Edit clears the filter.

Supported sports subjects include NBA, NFL, MLB, NHL, NCAA Division I men's basketball (2026-27 snapshot data; 12 conferences), and college football (2026 snapshot; 112 teams in eight conferences). Only provider-confirmed game starts become notification-capable events.

Conferences organize team browsing; they are not separate subscriptions. UFC offers fighter and event-coverage subscriptions. Broader support for combat sports such as boxing and Muay Thai is tracked in [#185](https://github.com/jackbisceglia/dotheyplaytoday/issues/185).

## Notifications

- Only subscriptions whose user has `emailVerified: true` enter notification processing. Pending users are excluded at the database query, including forced and dry runs.
- A schedule is a fixed local wall-clock time interpreted in the user's IANA timezone.
- Event start times are required UTC instants for all sports, including UFC. An event matches when its instant falls on the current calendar date in the user's timezone.
- Normal notification reads exclude cancelled events.
- Notifications are scoped to one subscription and therefore one subject.
- Multiple matching events for the same subscribed subject on the same day are combined into one notification.
- The subscription is marked sent only after its notifier sends successfully.
- A forced run bypasses the due-time and already-sent-today checks, but it still requires an eligible user and matching events on the user's local date.
- A dry run renders and sends through the console notifier and does not mark the subscription sent.
- Production scheduling is performed by the Cloudflare Worker cron. Development triggers and command-line entry points are operational tools, not the production scheduler.

## Weekly digest

- Verified users following sports teams, UFC fighters, or UFC card coverage
  receive one weekly email by default,
  alongside their existing game-day reminders. Separate weekly preferences are
  deferred; changing the daily send time does not change weekly delivery.
- Delivery is one Monday 11:00 AM Eastern (`America/New_York`) batch for all
  eligible recipients, following daylight saving time and independent of daily
  reminder preferences. This temporary delivery time stays in effect until a
  separate change restores 9:00 AM; it does not revert automatically. The emails
  remain personalized by picks and recipient timezone.
- Coverage is the batch's Monday–Sunday calendar week, including Monday games
  before delivery. All recipients cover the same dates. Queries include each
  recipient's local Monday midnight and exclude the next Monday midnight,
  using calendar arithmetic across daylight saving changes.
- Weekly eligibility includes `sports_team` subjects (including NCAA men's
  basketball), `mma_fighter` subjects, and `mma_tracking` subjects (All or
  Numbered UFC events). Existing feed links select each fighter’s cards and
  coverage matches: Numbered includes numbered cards, while All also includes
  Fight Nights. Each card is listed once per matching pick, under that fighter
  or coverage heading, with its full title and local
  main-card date and start time, labeled “Main Card”. No fight lineup is listed.
  Card selection uses the existing earliest-broadcast event start to determine
  its local week; the displayed main-card start can fall on the following day.
  A shared card appears under each matching fighter/coverage pick, just as a
  shared game appears under each followed team; it is not merged across sections.
  Both coverage options use “UFC Events” as their email section heading;
  fighter sections use the fighter's name.
- The By team email keeps each followed team as a section heading. Games appear
  as bullets with the followed team first, using `vs` for home games and `@`
  for away games, then the opponent. The date and local start time appear
  underneath, separated by a comma. A fixture between two followed teams appears
  in both sections from each team's perspective. Games stay chronological and
  cancelled games are excluded.
- Quiet weeks still produce an email, including for UFC-only subscribers. Every
  section without matching events uses “No events this week.”
- The subject is “Your Weekly Update”. The body starts with the branded image
  tile “Your teams. This week.”, followed directly by the schedules.
  There is no separate date range, game count, summary, timezone label, or schedule
  footnote; start times still use the recipient's timezone. “Manage teams” and “Unsubscribe”
  share one compact footer. Unsubscribe retains its existing unsubscribe-from-all behavior.
  There is no weekly-only unsubscribe until separate preferences exist.
- Weekly sends do not write daily subscription history or introduce a delivery
  table. Each recipient uses `weekly-digest:<user-id>:<Monday-date>` as the
  provider idempotency key. Transient transport failures use the email
  adapter's existing bounded retries, and one unanswered send cannot hold up
  the remaining recipients. There are no saved message snapshots or
  durable per-recipient completion records.
- Development supports `pnpm @jobs start:notify --weekly` with `--dry-run`,
  `--user <email>`, and `--now <ISO-UTC-instant>`. Manual weekly runs execute
  immediately; `--force` is unnecessary. Dry runs render without sending or
  writing delivery state. Repeating a week retains its provider key and does
  not guarantee a fresh delivery.

## Registration and confirmation rollout

- New users start unverified and receive a “Confirm your updates” magic link. The success message is “Check your email to start your updates.”
- Repeat signup sends confirmation copy for an unverified user or sign-in copy for a verified user. Neither path changes saved preferences, including when concurrent requests submit the same normalized email.
- Duplicate signup shows: “You already have an account. We’ve emailed you a link to sign in. Your existing teams and schedule haven’t changed.”
- Magic links expire after 15 minutes and can be redeemed once. Redemption verifies email ownership and creates a session. Saved subscriptions become eligible under ordinary scheduling rules; confirmation does not send an immediate notification or reset last-sent state.
- Link issuance follows the signup transaction; email delivery runs in the API Worker's background execution lifetime. Issuance or delivery failures leave saved preferences intact, and the user can request a replacement link.
- Migration 0005 grants notification eligibility to exactly ten owner-trusted existing subscribers identified in the [production rollout audit](./runbooks/production-deploy.md#notification-eligibility-and-grandfathering-rollout). This deliberate delivery decision is not evidence of mailbox ownership and creates no sessions; these users still redeem a magic link or email code to sign in.
- Pending registration, the recipient filter, and the fixed-cohort migration must reach production together.

## Authentication

- Authentication is passwordless and available only to notification users who already exist under their normalized email address.
- Signup requests a magic link. Signing in from the Web sign-in modal requests a six-digit email code; the magic-link API remains available.
- Requesting a magic link or a sign-in code returns the same success response for known, unknown, and unconfirmed addresses; unknown addresses do not receive email and cannot create users.
- Existing unconfirmed users receive “Confirm your updates” email with the requested code or link. Confirmed users receive sign-in email with the requested code or link. Redeeming either confirms email ownership if needed and signs in.
- Sign-in codes expire after 10 minutes and can be redeemed once. Three incorrect attempts invalidate a code. Requesting a new code replaces the previous one.
- A valid magic link verifies the existing user and creates a persistent server-side session; a valid email code verifies ownership and creates the same session. Authentication cookies remain host-only to the API origin.
- Successful registration and sign-in links return to Web `/home`. Links requested while unverified include `confirmation=1`; already-verified users return without it. Failed or expired links return to `/` without the confirmation marker. Successful code sign-in also returns to `/home`, with `confirmation=1` only when the address was unconfirmed before redemption. Code requests and failed redemptions never expose confirmation status; the confirmation message appears only after proof of ownership.

## Feedback

- The `/feedback` page accepts a required request of up to 2,000 characters.
- Feedback is categorized internally as `new_subject` or `general`. The user-facing new-subject option covers requests for a league, team, or sport and is selected by default; general feedback also covers support requests.
- Successful submissions are stored immediately. At 00:00 and 12:00 UTC, a
  worker emails the preceding 12 hours of submissions to the configured
  administrator as one digest.

## Vocabulary

| Term                | Meaning                                                                                                  |
| ------------------- | -------------------------------------------------------------------------------------------------------- |
| User                | A notification recipient identified by email, timezone, and unsubscribe identity.                        |
| Subject             | Something a user can follow; a supported sports team, UFC fighter, or UFC coverage choice.               |
| Event               | A time-bound occurrence that may cause a notification; a game or UFC card.                               |
| Subject Event       | The association that says an event is relevant to a subject.                                             |
| Participant         | An entity taking part in an event, used to describe the event independently of subscriptions.            |
| Subscription        | A user's choice to follow one subject on a schedule, including its last successful send state.           |
| Schedule            | The rule determining when a subscription becomes due; currently a fixed local time.                      |
| Notification        | The subject-scoped message assembled from a user, subscription, subject, and that day's matching events. |
| Notifier            | The notification-specific boundary that renders and sends a `Notification`.                              |
| Email               | The provider-neutral transport boundary that sends a complete outbound email.                            |
| Transactional Email | An application workflow that owns its input, rendering, and delivery through `Email`.                    |

## UFC

Fighters are independent subjects. Card coverage is a single Off / Numbered /
All UFC events choice; All includes numbered events and Fight Nights, excluding
Contender Series and standalone Ultimate Fighter events/exhibitions. Each fighter
and each enabled coverage choice uses one pick. Coverage changes preserve fighters.

The UFC picker offers compact PPVs (numbered events) and All tiles, in that
order. Tap the selected tile again to turn coverage off. With an empty fighter
search, the list shows the men's P4P top 15 in rank order. Typing searches all
supported fighters, including women and unranked fighters, alphabetically.
Search transliterates names and queries to ASCII and ignores case, spaces, and
punctuation; an empty search key shows the P4P top 15. Long results scroll
inside the list, and the page keeps its length while filtering so the search box
stays put.
Each fighter's nullable `p4p` field records the men's ranking; missing values in
older records decode as null.

Cards match coverage or participating fighters. The dashboard merges
matches by card ID. Each card's row labels it with its event name (“UFC 333”,
or “Fight Night”) beneath the main-event matchup, bolding only followed
fighters. Tapping the row expands its lineup by surname in billing order: the
main card, then the prelims, each beside its local start time. Time, emoji,
and league badge sit on the matchup line, including expanded cards.
Emails retain subject-scoped sports behavior: following both opponents and card
coverage can send three emails, while multiple same-day cards for one subject
share one email. Every UFC email uses the generic “UFC is on today.”
headline tile. Each card leads with its full title (“UFC Fight Night: Buckley vs
Malott”) and its main-card start (“8:00 PM EDT, main card”); coverage emails stop
there. A fighter's email adds only that fighter's bout as a smaller, regular-weight bullet beneath
the card, followed fighter first, naming its segment (“Main card”, or “Prelims”
with the earlier prelims start), even when they headline.
The rest of the card is never listed. Successful subscriptions are sent at most once per local date
under ordinary scheduling. Rescheduling to a later local date can send again.
Post-send correction alerts are outside this version.

Every card has a required event start instant, chosen as the earliest confirmed
broadcast start. This is the sole anchor for local dates, schedules, and ordinary
reminders, exactly as for sports games. The MMA variant adds a timings object
with required prelims and main timestamps. Early prelims belong to prelims, whose
start is the earliest confirmed preliminary broadcast. Cards without both
confirmed broadcast times remain outside the published catalog.
Emails and schedules use those fields for enrichment, never individual fight
start estimates. Do not invent missing segment times. Do not import a new card
until its event and main-card starts are confirmed. Incomplete source updates
retain previously confirmed timings; a confirmed postponement with no replacement
time must explicitly deactivate the card until a new start is confirmed.
Cancelled cards don't qualify. A card's fights and participant rows describe its current
lineup; withdrawals remove a fight or update its participants. New fights enter
the catalog only after UFC confirms their prelims/main placement. Keep existing
confirmed placement when an incomplete source update omits it. The checked-in
card and participant snapshot is authoritative. When reviewing incomplete source data, retain known fights and
metadata unless a change is confirmed. Catalog publication is a separate rollout
step; coverage choices apply to catalogued UFC events.

See the [UFC catalog runbook](./runbooks/update-ufc-catalog.md) for timing,
reconciliation, source authority, and rollout details.

## NCAA men's basketball

The `NCAAM` picker uses the same team cards as the pro leagues, narrowed by a
pill-styled dropdown with no visible label. It offers Top 25 first, then a
Conferences group listing each conference that has teams, sorted by name. Top
25 is the default and shows ranked teams in rank order with each card's rank in
its corner; ranked teams outside our coverage leave real gaps rather than
renumbering. Before any team has a rank, the Top 25 option is absent and the
first conference is selected. Choosing another league resets the dropdown.
There is no school search.

The dropdown always shares the league-pill line, at its end. Where the team
grid has fixed columns it fills the last one; the pills scroll sideways in the
remaining room, fading at the right edge until scrolled to their end.

A team's optional `apRank` records its latest AP Top 25 position; an absent key
means unranked. Conferences only filter the picker; teams remain the only
NCAAM subjects.

## College football

The `NCAAF` picker, conference grouping, optional AP Top 25, four-pick limit,
dashboard, daily reminders, and weekly emails follow the CBB sports path.
The initial snapshot has no AP ranks, so conferences are shown first.

Coverage uses football membership in CBB's supported conferences: ACC, American,
Big Ten, Big 12, MAC, Mountain West, Pac-12, and SEC. It includes football-only
members, not every school with a supported basketball team. Independents
(including Notre Dame and UConn), C-USA, Sun Belt, and FCS are outside coverage.
The November 17 catalog contains 745 confirmed-time games, not a live schedule;
14 regular-season fixtures still lack confirmed starts or opponents. Postseason
and provisional Pac-12 final-week matchups require confirmed pairings and starts
before inclusion.
See [scope, sources, identity mapping, and refresh limitations](./catalogs/college-football.md).

## Call of Duty League

The CDL teams use the standard team picker, dashboard schedule, daily alerts, and weekly digest. See [Kickoff Classic coverage](catalogs/cdl-kickoff.md).
