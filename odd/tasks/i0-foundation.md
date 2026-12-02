# I0 — Local development foundation

Start the documented foundation for Miralú before building parent or child workflows. Keep project work local. The maintainer authorized anonymous retrieval of the public frontend dependencies from `https://registry.npmjs.org/` for I0.2. No other network destination, credentials, npm lifecycle scripts, remote repository, cloud project, publishing, image pulls, real family data, or media acquisition is in scope.

Status: I0.1 and I0.2 complete; iteration exit gate I0-E1 is still pending. The local Supabase backend is not configured. See [the delivery roadmap](../../docs/iterations.md).

| Task | Route and scope | Acceptance evidence |
|---|---|---|
| I0.1 | Inline, local Git/documentation baseline and task tracking | Baseline commit keeps pre-existing project documentation separate from application code; no remote |
| I0.2 | Delegated writer, multi-file React + TypeScript + Vite scaffold and test harness | Reproducible offline lockfile and install, observed failing test before scaffold behavior, passing test, type check and build |
| I0.3 | Deferred, local Supabase backend using Docker | Supabase starts from a verified local configuration; migrations and policy checks run against synthetic data only |
| I0.4 | Pending, complete foundation decisions and evidence | Confirm target devices and permissions/grant tradeoffs; record a per-item rights review before acquiring or clearing a pilot clip |

## Verification

Strict TDD is enabled by the active project instructions. Verified runner: Vitest 5.0.3, with `npm test` as a one-shot command. Expected checks for I0.2: offline npm installation from a lockfile, `npm test`, `npm run typecheck`, and `npm run build`. Portability and actual browser/device checks are separate.

Observed before implementation: Node v22.23.5 and npm 12.2.2 are available. Docker server 29.9.3 answered a read-only local check with scoped permission; default sandbox socket access was denied. Supabase CLI was not found on PATH or in the observed npm cache. No container was started.

Delivery: local Conventional Commits only, no attribution or remote operations. Target roughly 180–250 authored feature lines excluding the prior documentation baseline and generated lockfile; review boundaries and checks are recorded per work unit.

## Progress

- [x] I0.1 — Documentation baseline committed as `4fdce32`; `git diff --cached --check` passed before commit. Local-only; RDD is off.
- [x] I0.2 — Local React, TypeScript, and Vite scaffold committed as `34a94df`. After the approved npm download, `npm ci --offline --ignore-scripts --no-audit --no-fund` installed 42 packages. RED: the null shell failed the expected local-only text assertion. GREEN: `npm test` passed 1/1; `npm run typecheck`, `npm run build`, and `git diff --cached --check` passed. An independent offline rebuild of the staged candidate passed, including static asset references. No browser, device, or backend checks; native risk assessment was unavailable (temporary Git index could not be written in the default sandbox), and RDD is off.
- [ ] I0.3 — Docker server version check passed with scoped permission; Supabase CLI is absent and no images were downloaded or containers started. Local backend remains unconfigured.
- [ ] I0.4 — Close the remaining I0-E1 evidence.
