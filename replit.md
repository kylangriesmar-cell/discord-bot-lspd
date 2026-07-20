# LSPD Intranet — Zenon RP

Bot Discord pour l'intranet LSPD du serveur GTA V RP Zenon RP : gestion des agents, recrutement, formations, patrouilles et dispatch.

## Run & Operate

- **Workflow "Bot Discord LSPD"** — démarre le bot (workflow Replit)
- `pnpm --filter @workspace/discord-bot run deploy` — enregistrer les commandes slash sur Discord (à relancer après ajout de commande)
- `pnpm --filter @workspace/db run push` — appliquer les changements de schéma DB
- Required secrets: `DISCORD_TOKEN`, `DISCORD_CLIENT_ID`, `DISCORD_GUILD_ID`
- Optional env: `DISCORD_DISPATCH_CHANNEL_ID` — salon Discord pour les messages /dispatch

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `artifacts/discord-bot/src/commands/` — les 29 commandes slash groupées par catégorie
- `artifacts/discord-bot/src/utils/` — helpers (embeds, grades, db)
- `lib/db/src/schema/` — schéma PostgreSQL (agents, presences, candidatures, formations, patrouilles)

## Architecture decisions

_Populate as you build — non-obvious choices a reader couldn't infer from the code (3-5 bullets)._

## Product

_Describe the high-level user-facing capabilities of this app once they exist._

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

_Populate as you build — sharp edges, "always run X before Y" rules._

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
