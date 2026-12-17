# FieldSphere — React monorepo

The FieldSphere UI has been organized into an **npm workspaces monorepo** without discarding its previous marketing site, dashboard, workflow demos or live employee RTK Query integration.

## Folder layout

```text
apps/web/                   React + Vite + Redux app
packages/api-client/        Sanctum RTK Query client
packages/ui/                Shared React UI primitives
docs/                       API docs and integration audit
scripts/                    Integration contract checks
```

## Run

```bash
npm install
cp apps/web/.env.example apps/web/.env
npm run dev
```

Use `npm run build`, `npm run typecheck`, and `npm run audit:integration` for checks. The live login is at `/#/public/login`; its employee workspace is `/#/live`, while `/#/workspace` remains a local demo.

**This is a monorepo migration and integration audit, not a claim that all Unolo features or backend routes work live.** Read `docs/INTEGRATION_AUDIT.md`. The Laravel backend is external and not in the repo.
