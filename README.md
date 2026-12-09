# dotheyplaytoday

`dotheyplaytoday` is a sports notification app for a simple recurring question: does my team play today?

Users subscribe to teams and receive a notification when their team has a game on their local calendar day. Teams and games are current implementations of the reusable **Subject** and **Event** concepts, allowing the product to support other subjects and event sources over time.

See [Product](docs/product.md) for intended behavior and [Architecture](docs/architecture.md) for the current system overview.
Production deployment setup and operations are documented in the
[production deployment runbook](docs/runbooks/production-deploy.md).

## Tech stack

- TypeScript and Effect
- Solid 2 Start mode and Solid Router
- PlanetScale PostgreSQL and Drizzle
- Cloudflare Hyperdrive
- Alchemy and Cloudflare Workers

## Packages

- `packages/core`: domain models, contracts, persistence, scheduling, and channels.
- `packages/api`: public HTTP API.
- `packages/jobs`: scheduled notification worker and notify orchestration.
- `packages/data`: catalog, event, and development seed data.
- `packages/web`: Solid 2 frontend and SSR Worker.

## Commands

Use Node.js 24.18.0 or newer, as documented in `package.json` engines.
The stage script uses native TypeScript execution and needs no build step.

```bash
pnpm install
pnpm build
pnpm test
pnpm lint
pnpm typecheck
```

PostgreSQL infrastructure is provisioned by Alchemy. Authenticate PlanetScale
with `alchemy login` or set `PLANETSCALE_API_TOKEN_ID`,
`PLANETSCALE_API_TOKEN`, and `PLANETSCALE_ORGANIZATION`. Cloudflare provider
authentication is also required for infrastructure commands.

The exact `production` stage owns the single `dotheyplaytoday` PlanetScale
database and its protected `production` default branch. Other stages reference
that database and create isolated remote PS-DEV branches; there is no Docker or
local database path. Provision the production stage once before starting a
development stage so its database reference exists, and destroy development
stages when they are no longer needed so their branch billing stops.

Checked-in PostgreSQL migrations live in
`packages/data/migrations/postgres/`. Alchemy applies them transactionally
before creating runtime roles and running seed Actions. Production seeding is a
versioned, non-destructive catalog import.

Development stages are derived from the current Git checkout and the existing
`USER` (or `USERNAME`) convention. The primary checkout uses `dev_<user>`; a
linked Git worktree uses `dev_<user>_<worktree-name>`, where the final component
is the linked worktree directory name, not its branch. Components are
lowercased and sanitized to Alchemy's supported letters, numbers, hyphens, and
underscores. Resolution fails closed if the user or Git worktree identity
cannot be established safely.

Use these worktree-aware commands:

```bash
pnpm -s alchemy:stage  # print only this checkout's stage name
pnpm dev            # start this checkout's stage
pnpm dev:destroy    # interactively destroy this checkout's stage
pnpm dev:seed       # destroy --yes, recreate, seed, and start this checkout's stage
```

`pnpm dev:seed` affects only the calling worktree's stage. It seeds every
subject, real events starting within the current UTC day and the next one, and
the development user (`SEED_EMAIL`, defaulting to `fan@example.com`); the event
window is frozen at stage creation. Ordinary
`pnpm dev` restarts reuse that stage's seed data. In local `dev_*` stacks
started with `pnpm dev` or `pnpm dev:seed`, requesting a sign-in code for the
seeded development user issues the fixed code `123456` through normal hashed,
expiring, single-use OTP issuance without sending an email, and the sign-in
modal exposes dev-only buttons to fill the seeded email and code without
auto-submitting. Before removing a worktree, record its
stage with `pnpm -s alchemy:stage` and run `pnpm dev:destroy`. If the worktree has
already been removed, reconstruct the documented name from its former
directory and user components, then clean it up from another checkout with
`pnpm destroy --stage <stage>`; inspect the target carefully because the
generic destroy command is intentionally not worktree-scoped.

Each command exports the computed name through Alchemy's `ALCHEMY_STAGE`
environment variable. Older Alchemy versions used lowercase `stage`; the current
version ignores both that name and uppercase `STAGE`, so using either can select
the shared `dev_<user>` stage instead of the worktree's stage.

`pnpm dev` and `pnpm dev:seed` pass `--env-file .env` to Alchemy. Its CLI
resolves the path from the workspace before starting child processes, so the Web
dev server can load provider credentials from `packages/web`. These commands
require `.env` to exist. Its values take precedence over exported environment
variables, following Alchemy's CLI behavior.

The switch is immediate. Existing shared `dev_<user>` resources are not
migrated or automatically destroyed. A primary checkout continues to use that
name, while linked worktrees start with their new isolated names; clean up any
abandoned legacy stage manually when it is no longer needed.

Run the disposable Worker → Hyperdrive → PlanetScale infrastructure test after
loading the provider credentials:

```bash
pnpm build
CI=1 RUN_INFRA_TESTS=1 node --env-file=.env node_modules/vitest/vitest.mjs run packages/core/src/lib/database/__tests__/infra/postgres.test.ts
```

It requires Cloudflare and PlanetScale provider credentials, creates an
isolated non-production branch and compute resources, verifies a real API
query, and destroys only those disposable resources.

Package helpers:

```bash
pnpm @core <cmd>
pnpm @api <cmd>
pnpm @jobs <cmd>
pnpm @data <cmd>
pnpm @web <cmd>
```
