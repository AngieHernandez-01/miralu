# Local product library before sign-in

Build the adult approval and child library flow without real accounts. Use fictional profiles and catalogue records and a replaceable local approval repository. The applicable parts of MIR-P-004/005/006 are local UI behavior only; MIR-P-001/002, pairing, private playback and cross-device sync remain unverified or unimplemented.

Status: planned in the separate `codex/miralu-product-library` worktree from `ff84ad1`. Preserve the earlier prototype and in-progress database assurance worktree. No login, live database, media files, embeds, external navigation, analytics, package downloads, or publishing.

- [ ] L1 — Delegated direct: local approval repository with a typed boundary, isolated persistence per synthetic profile, idempotent approve/remove, and invalid data or storage errors handled without showing extra approvals. Package versions unchanged. Verify RED and GREEN with existing Vitest.
- [ ] L2 — Delegated direct: accessible adult profile selector and approve/remove loop, and separate read-only child library with only the selected profile's approved records. Explicit local-only notice and empty state; no pretend playback, privileged access, search, recommendations, or external links. Verify behavior, markup and existing type/build checks.

Forecast: roughly 330–390 authored changed lines. Delivery strategy: ask on risk; no PR, merge or remote push. Local work-unit commits only, with evidence. Scope is deliberately distinct from the prior approval preview.

## Verification

Strict TDD via [AGENTS.md](../../AGENTS.md); runner: `npm test`. Use `npm run typecheck` and `npm run build`. Base `npm ci --offline` cannot obtain cached `tinyexec@1.4.0`; dependencies may be reused read-only from the previous trusted local install with byte-identical lockfile and matching package versions, without copying prototype application code. Browser behavior is not proof of backend authorization; only synthetic data may be used.
