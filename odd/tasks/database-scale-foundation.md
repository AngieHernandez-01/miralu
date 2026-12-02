# Database scalability baseline and contract

Make Miralú's PostgreSQL foundation easier to extend and prevent unnecessary scans on two existing relationship lookups. This is a local SQL change, not a performance guarantee or a production rollout.

Status: verified and committed locally on `codex/miralu-db-foundation` from `4a128da`. No downloads, network, remote operations, product scope changes, or prototype edits.

- [x] B3 — Delegated direct: new SQL migration, SQL checks, runner, and database reference. Add non-unique B-tree indexes for `families.owner_id` (owner authorization and account FK) and `child_approvals.approved_by` (account FK). Preserve B1/B2 grants, row-level policies, and migration contents. Verify exact, valid, non-partial index definitions; document current relationships, integrity and deletion behavior, authorization, rollout and scaling limits. No speculative pagination index, role, schema redesign, or extra child data.

Estimated 150–250 authored changed lines. Delivery strategy: ask on risk; no PR requested.

## Verification

Strict TDD via [AGENTS.md](../../AGENTS.md): new SQL acceptance assertions must fail before B3 and pass after the additive migration. Keep original B1 and B2 suites at their migration boundaries. Use the existing `./scripts/test-db.sh` workflow on cached PostgreSQL 18 via the local socket, with only synthetic fixtures, no image pulls, no network, no mounts or published ports. Record the exact RED and GREEN commands. Index checks confirm availability, not a production plan or throughput; real Supabase Auth/PostgREST and load tests remain pending.

## Observed evidence

- Work unit: `67c65c3` (118 authored changed lines). B1 and B2 migrations, fixtures and authorization tests are unchanged.
- RED: `./scripts/test-db.sh indexes-red` observed the exact missing-index assertion before B3, after B1/B2 passed.
- GREEN: `./scripts/test-db.sh` passed B1/B2, created both B3 indexes, and verified their catalog metadata. Both commands ran on cached PostgreSQL 18 over the explicit local Docker socket with Docker endpoint/TLS overrides unset; independent verification agreed. Shell syntax and staged whitespace checks passed.
- Native assessment returned high due to the shell boundary. RDD was globally off; no receipt-driven review ran.
- Rollback after migration: remove only the two new indexes in a forward migration; see the [database reference](../../docs/database.md).

Next: exercise the real Supabase integration and measure representative queries with `EXPLAIN (ANALYZE, BUFFERS)` when traffic shape and a test environment are established. No plans, throughput, pagination or load capacity have been validated.
