# Evalora

Real-time research paper evaluation and scoring for academic conferences.

Judges score their assigned papers against a configurable rubric; organisers
watch progress, rankings and results as the scores come in. Built to replace
paper scoring sheets at a live conference.

## Stack

| Concern        | Choice                                        |
| -------------- | --------------------------------------------- |
| Framework      | Next.js 16 (App Router) · React 19 · TypeScript |
| Styling        | Tailwind CSS v4 · shadcn/ui (Radix) · Lucide  |
| Forms          | React Hook Form · Zod                         |
| Data & auth    | Supabase (PostgreSQL, Auth, Realtime, Storage) |
| Deployment     | Docker (multi-stage, standalone output)       |

Next.js is the whole application layer — Server Components and Server Actions
talk to Supabase directly. There is no separate backend service.

## Status

**Phase 1 (application shell) is complete.** Every screen is built and
navigable, but no database, authentication or realtime is wired up yet.

Screens that show figures render a dashed **Interface preview** notice and read
from `lib/mock/`. Nothing fakes a session, a save or a live update. Remaining
phases: database and RLS, auth, admin CRUD, judge submission, scoring,
realtime, then locking, audit and export.

## Running locally

```bash
npm install
cp .env.example .env.local   # values are not needed until Phase 2
npm run dev                  # http://localhost:3000
```

Other scripts:

```bash
npm run lint     # ESLint
npm run build    # production build (also type-checks)
npm start        # serve the production build
```

## Docker

Docker is for production-style testing only — everyday development stays on
`npm run dev`. The image is a multi-stage build producing a standalone Next.js
server that runs as a non-root user on port 3000, and Compose runs that single
service. Supabase is hosted, so there is no database, cache or backend
container.

```bash
docker compose up --build    # http://localhost:3000
docker compose down          # stop and remove
```

`NEXT_PUBLIC_*` values are inlined into the client bundle at build time, so
Compose passes them as build arguments. It reads them from the shell
environment or from `.env` in this directory — **not** from `.env.local`,
which Compose does not interpolate. Once Supabase is wired up, either keep the
two public values in `.env` (Next.js reads it in development too) or build
with an explicit file:

```bash
docker compose --env-file .env.local up --build
```

Both `.env.local` and `.env` are loaded into the running container as run-time
environment, and both are optional, so a fresh clone builds without either.

**Server-only secrets — the Supabase service-role key above all — are supplied
at run time through the environment and must never become a build argument or
an `ENV` line in the Dockerfile.** They are also never copied into the image:
`.dockerignore` excludes every `.env*` file apart from `.env.example`.

To build the image without Compose:

```bash
docker build -t evalora   --build-arg NEXT_PUBLIC_SUPABASE_URL="https://<project-ref>.supabase.co"   --build-arg NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY="<publishable-key>"   .

docker run --rm -p 3000:3000 --env-file .env.local evalora
```

## Project structure

```
app/
  admin/            Administration: papers, judges, assignments, rubric,
                    evaluations, live monitor, results, audit, settings
  judge/(app)/      Judge shell: dashboard, papers, completed, profile
  judge/(focus)/    Evaluation form — sidebar and tab bar deliberately removed
  login/            Sign-in screen (inert until Phase 3)
components/
  brand/            Evalora mark, wordmark and lockup
  ui/               shadcn/ui primitives
  layout/           App shell: sidebar, top bar, drawer, tab bar
  common/           PageHeader, StatCard, StatusBadge, DataTable, EmptyState…
  evaluation/       EvaluationForm, CriterionScoreInput, ScoreSummary
lib/
  scoring/          Totals, distributions, ranking and tie-breaking (pure)
  validations/      Zod schemas shared by the form and, later, Server Actions
  mock/             Placeholder UI data — delete once Phase 2 lands
types/              Domain types mirroring the planned PostgreSQL schema
```

## Design system

A restrained near-neutral palette with one deep indigo accent, defined as
tokens in `app/globals.css`. Components consume the tokens; colours are not
hard-coded in components.

Evaluation status has its own scale (`pending` / `draft` / `submitted` /
`locked`) and is always rendered as an icon plus a word — colour is never the
only signal.

## Security posture

The interface never enforces access. Hiding a control is a usability decision;
authorisation is server-side checks plus Row Level Security, and score bounds
are enforced by Zod, by re-validation in the Server Action, and by CHECK
constraints in PostgreSQL. `lib/validations` is the shared definition of those
rules, never the only guard.
