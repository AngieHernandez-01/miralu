# I0 — Local development foundation

Start the documented foundation for Miralú before building parent or child workflows. Keep all activity local; no remote repository, cloud project, publishing, image/package downloads, real family data, or media acquisition is in scope for this work unit.

Status: started; I0.2 is blocked before RED and iteration exit gate I0-E1 is still pending. See [the delivery roadmap](../../docs/iterations.md).

| Task | Route and scope | Acceptance evidence |
|---|---|---|
| I0.1 | Inline, local Git/documentation baseline and task tracking | Baseline commit keeps pre-existing project documentation separate from application code; no remote |
| I0.2 | Delegated writer, multi-file React + TypeScript + Vite scaffold and test harness | Reproducible offline lockfile and install, observed failing test before scaffold behavior, passing test, type check and build |
| I0.3 | Deferred, local Supabase backend using Docker | Supabase starts from a verified local configuration; migrations and policy checks run against synthetic data only |
| I0.4 | Pending, complete foundation decisions and evidence | Confirm target devices and permissions/grant tradeoffs; record a per-item rights review before acquiring or clearing a pilot clip |

## Verification

Strict TDD is enabled by the active project instructions. Proposed runner: Vitest, with `npm test` as a one-shot command; do not treat it as configured until verified. Expected checks for I0.2: offline npm installation from a lockfile, `npm test`, `npm run typecheck`, and `npm run build`. Portability and actual browser/device checks are separate.

Observed before implementation: Node v22.23.5 and npm 12.2.2 are available. Docker server 29.9.3 answered a read-only local check with scoped permission; default sandbox socket access was denied. Supabase CLI was not found on PATH or in the observed npm cache. No container was started.

Delivery: local Conventional Commits only, no attribution or remote operations. Target roughly 180–250 authored feature lines excluding the prior documentation baseline and generated lockfile; review boundaries and checks are recorded per work unit.

## Progress

- [x] I0.1 — Documentation baseline committed as `4fdce32`; `git diff --cached --check` passed before commit. Local-only; RDD is off.
- [ ] I0.2 — Offline lockfile resolution is blocked: `npm install --package-lock-only --offline --ignore-scripts --no-audit --no-fund --logs-max=0` returned `ENOTCACHED` for `@types/react` in staging. The parent reproduced it. No scaffold files or lockfile were installed into the project; RED, GREEN, typecheck, and build are not run. Obtain authorization to retrieve missing public npm dependencies before continuing.
- [ ] I0.3 — Docker server version check passed with scoped permission; Supabase CLI is absent and no images were downloaded or containers started. Local backend remains unconfigured.
- [ ] I0.4 — Close the remaining I0-E1 evidence.
