# Local product library before sign-in

Build the adult approval and child library flow without real accounts. Use fictional profiles and catalogue records and a replaceable local approval repository. The applicable parts of MIR-P-004/005/006 are local UI behavior only; MIR-P-001/002, pairing, private playback and cross-device sync remain unverified or unimplemented.

Status: L1 and L2 are verified and committed on the local `test` branch in this worktree. Preserve the earlier prototype and in-progress database assurance worktree. No login, live database, media files, embeds, external navigation, analytics, package downloads, or publishing.

- [x] L1 — Delegated direct: local approval repository with a typed boundary, isolated persistence per synthetic profile, idempotent approve/remove, and invalid data or storage errors handled without showing extra approvals. Package versions unchanged. Verify RED and GREEN with existing Vitest.
- [x] L2 — Delegated direct: accessible adult profile selector and approve/remove loop, and separate read-only child library with only the selected profile's approved records. Explicit local-only notice and empty state; no pretend playback, privileged access, search, recommendations, or external links. Verify behavior, markup and existing type/build checks.

Forecast: roughly 330–390 authored changed lines. Delivery strategy: keep incremental commits on local `test`, with no changes to `main` and no GitHub or remote actions. Local work-unit commits only, with evidence. Scope is deliberately distinct from the prior approval preview.

## Verification

Strict TDD via [AGENTS.md](../../AGENTS.md); runner: `npm test`. Use `npm run typecheck` and `npm run build`. Base `npm ci --offline` cannot obtain cached `tinyexec@1.4.0`; dependencies may be reused read-only from the previous trusted local install with byte-identical lockfile and matching package versions, without copying prototype application code. Browser behavior is not proof of backend authorization; only synthetic data may be used.

## Evidence

- L1 commit `0cceb1f`: observed RED for missing repository and malformed persisted ID; GREEN 8/8 Vitest, typecheck, build, and staged diff check. Independent review found the persisted whitespace inconsistency; fixed and re-tested. Reused only exact locked local dependencies. RDD off; native risk medium. Rollback removes the two L1 source files and does not affect SQL.

- L2 RED: missing controller, then focused failure for indistinguishable catalog action names; GREEN: 13/13 Vitest, typecheck, build, and diff checks. A desktop in-app browser verified approve, approved-only display, isolation from the second profile, persistence across reload, and removal. No mobile device, playback, account, sync, or backend authorization check was run. Preview server stopped after verification.
- L2 review slices: `c13ca88` controller with behavior tests (183 authored lines, 10/10 Vitest) and `074859f` UI/entry point/styles and visible-scope docs (354 authored lines, 13/13 Vitest). Both slices passed typecheck and build. Keep prior B4/B5 and the original prototype isolated. Rollback removes the L2 app/controller/style changes and leaves the local approval store and SQL unchanged.
