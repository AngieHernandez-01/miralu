# Parent approval database foundation

Start the product's actual Postgres authorization layer, not another browser prototype. The paused playback prototype remains untouched in its original worktree. This unit covers the database portions of MIR-P-001, MIR-P-002, MIR-P-004, and MIR-P-008. It does not ship sign-in, child sessions, device pairing, or playback grants.

Status: B1 complete locally; Supabase integration and I1 remain pending. Scope: local implementation and isolated tests only. No new dependencies, image pulls, media files, cloud resources, or remote operations.

- [x] B1 — Delegated direct (multi-file SQL migration, integration verification and docs): define adult-owned families, child profiles, the curated media catalog, and per-profile approvals. Enable row-level security and explicit grants. Only the verified adult who owns the family may add/remove approval; only a rights-cleared catalog item with required metadata is eligible for new approval. An unrelated or anonymous actor cannot see or alter family approvals, and an authenticated user without a family never acquires adult authority.

Branch `codex/miralu-approval-backend` based on `4dbeb65`; keep the original prototype worktree separate. Defer pull requests and deployments. Advisory forecast: 260–360 authored changed lines.

## Verification

Strict TDD per [AGENTS.md](../../AGENTS.md). Direct integration checks run with `psql -v ON_ERROR_STOP=1` on the cached `postgres:18` image in an isolated disposable Docker container (`--pull=never --network=none`, no published ports, host mounts, or real data). Observe RED for the missing approval table/policy before migration, then GREEN under anonymous, authorized adult, unrelated adult, and authenticated non-owner roles. Use a test-only Supabase auth shim (`auth.users`, `auth.uid()` and role names); it is never a migration or production authenticator. Record the result and exact command. Full Supabase Auth, PostgREST, Storage, device and playback tests stay pending.

See [product scope](../../docs/spec.md), [architecture](../../docs/architecture.md), and [status](../../STATUS.md).

## Evidence

- Commit `b9dcc1b`. RED (missing approval relation) and GREEN were observed; the corrected migration also passes inherited-grant, unrelated-table, profile-write, historical approver, family-isolation, rights and revoke cases. `./scripts/test-db.sh` passed in the worktree and independently; native assessment was high for a new executable Docker test harness, with RDD off. Supabase Auth/PostgREST/Storage, device identities, playback, and deployment were not tested. Rollback: revert the migration, offline tests/runner, docs and this task evidence; no external data or service was changed.
