# Child profile creation and nickname changes

Extend the product database with only the profile writes needed for MIR-P-001 and MIR-P-002. Family provisioning remains trusted administration; no account, device, or playback integration is part of this unit.

Status: B2 verified and committed locally; real Supabase integration remains pending. No network, downloads, external data, prototype work, or deployment.

- [x] B2 — Delegated direct (SQL policy, integration tests, runner, documentation). An authenticated owner of an existing family can create a child profile in that family and change its display nickname, while nobody outside that family can do either. Limit INSERT to family ID and nickname, and UPDATE to nickname; database-generated identifiers/timestamps and family ownership cannot be forged or changed. Reject blank, padded, and overlong nicknames. No child profile deletion, family provisioning, or additional personal data.

Branch `codex/miralu-child-profiles` from `d922ec7`; keep the older demo worktree unchanged. Foresee roughly 180–270 authored changed lines. No PR requested.

## Verification

Strict TDD via [AGENTS.md](../../AGENTS.md). Use the existing offline `./scripts/test-db.sh` runner on cached postgres:18 with a synthetic auth shim. A focused RED mode runs the new profile test before B2; the full run proves B1 at its migration boundary and B2 afterward. Verify owner insert/rename, per-family denied writes and no access for anonymous or missing/non-owner identity, nickname constraint failures, immutable family/identity fields, and deletion denied. No real Supabase Auth/PostgREST integration or device evidence.

See [architecture](../../docs/architecture.md) and [project status](../../STATUS.md).

## Evidence

- Work-unit commit: `131b055`; 238 authored changed lines. The B1 migration and authorization suite remain unchanged.
- RED: `./scripts/test-db.sh profiles-red` reproduced the expected profile INSERT permission denial before B2.
- GREEN: `./scripts/test-db.sh` passed B1 at its migration boundary and B2 after migration. Independent verification passed after adding denial checks for renames without ownership or identity and an invalid-nickname UPDATE check. Tests ran against cached PostgreSQL 18 with synthetic data, no networking, and a test-only auth shim.
- `sh -n scripts/test-db.sh` and `git diff --cached --check` passed. Native risk assessment returned high due to the shell runner; RDD was off globally and no receipt-driven review was run.

Next: Verify the migration with actual Supabase Auth/PostgREST and connect the adult profile screen. Family provisioning, child/device identity, playback, and production deployment remain out of scope.
