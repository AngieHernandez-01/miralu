# Project status

**State:** I0 started; the local library can approve or remove fictional catalog records for each sample profile and display that profile's approved list. The browser stores approvals locally. Parent-approval and child-profile management SQL migrations, plus offline PostgreSQL authorization suites, are implemented and verified in disposable local containers. No Supabase project, Auth integration, or deployed backend is configured. See the [iteration roadmap](docs/iterations.md), [database reference](docs/database.md), and [B1 task log](odd/tasks/parent-approval-backend.md). The B2 candidate is scoped to PostgreSQL profile-write authorization; it does not establish Supabase Auth or an onboarding UI.

## What exists

- Product scope, acceptance criteria, proposed architecture, development guidance, and a candidate media catalog.
- Two project skills and a generated skill registry.
- React, TypeScript, Vite, and Vitest scaffold with a pinned lockfile. Local UI tests (6 files, 37 tests) cover persistence, profile isolation, approval changes, profile creation/renaming, adult direct-URL video validation (requiring HTTPS direct video files, creator, license, rights confirmation, and offline activity prompt while rejecting YouTube/third-party embeds), storage errors, modal adult preview, approved-only full-viewport child playback, and activity timing. Two original silent synthetic clips support the local approval, one-player-at-a-time, and activity-after-completion flow; they are bundled fixtures, not rights-cleared production media. Child mode is separated from adult navigation chrome and opens only approved playable cards, while the adult dashboard provides Inicio, Catálogo, Agregar video, and Perfiles views.
- Versioned SQL for adult-owned families, family-scoped child profiles, rights-cleared catalog reads, and per-profile approvals, with RLS and explicit browser-role grants (`B1`). A follow-up migration (`B2`) lets an authenticated current family owner create a profile and rename it, with column-limited privileges, bounded nicknames, cross-family isolation, and no delete or family provisioning. `B3` adds non-unique indexes for family ownership and approval-account references. `B4` adds profile-scoped, short-lived (≤15 min), SHA-256-hashed `pairing_codes`, server-only atomic single-use `redeem_pairing_code(...)`, and one-way revocable `linked_devices`, with RLS and column-limited browser grants that never expose `code_hash` or `token_hash`. Offline PostgreSQL tests cover `B1`–`B4`.
- GitHub remote configured (`origin`) with `test` as the active development branch and local `main` aligned at the current verified baseline.

## What does not exist

No real-account authentication or remote management flows, pairing, private playback authorization, Supabase Auth/PostgREST integration, storage bucket, CI pipeline, cloud account/project, uploaded or licensed production media, credentials, real-device validation, deployment, or production validation is present. The two bundled clips are synthetic UI fixtures only. The local schema shim is not a production authenticator.

## Iteration roadmap

See [docs/iterations.md](docs/iterations.md). **I0 baseline (`I0-E1`) is documented** (tooling/test commands, Spanish-first under-6 audience, Android Chrome + desktop Chrome I1 target matrix, Supabase Auth + short-lived signed URLs, and 2026-12-12 source-page rights review for *Monarch butterfly 2*, `CC0 1.0 Universal`); file download, local checksum/audio-visual inspection, and I1 implementation remain next.

## First vertical slice

The local browser-only subset is implemented in Spanish for fictional profiles and two generated clips: preview and activity prompt → local approval → child playback → activity after completion → local removal. The full first vertical slice remains pending: real adult sign-in, profile creation, device pairing, inspected/uploaded rights-cleared media, server-side family/profile authorization, denial of new grants after removal, and bounded behavior for already-issued playback grants.

The local library runs before sign-in. Confirmed I0 baseline decisions: Spanish-first pilot UI for children under age 6; Android mobile Chrome and desktop Chrome as the I1 target device matrix (Smart TVs deferred past I1 while preserving keyboard/focus navigation); Supabase Auth with email/password first; short-lived signed URLs (2–5 minute target TTL) from private Supabase Storage; and *Monarch butterfly 2* (`CC0 1.0 Universal`) with source-page rights review recorded on 2026-12-12 (not yet downloaded or uploaded). Before a real-family pilot, configure and verify Supabase Auth and role isolation, connect the real backend, retain strict TDD, confirm current hosting limits/quotas, and retain a non-free-plan fallback.

## Prioritized follow-ups

1. Connect Supabase Auth (email/password), Postgres RLS (`B1`–`B4`), and private Storage signed URLs with measured TTL/revocation behavior.
2. Download, checksum-verify, inspect, and playback-test *Monarch butterfly 2* on Android Chrome and desktop Chrome before uploading to private Storage.
3. Implement the Spanish-first I1 vertical slice with automated authorization tests (`I1-E1`–`I1-E5`) and visual improvements for children under 6 (I2).
4. Add CI, operational monitoring with no child-behavior tracking, backup/recovery, and a release checklist before any pilot.

## Evidence and limitations

Database test commands: `./scripts/test-db.sh profiles-red` (expected profile INSERT denial before B2), `./scripts/test-db.sh indexes-red` (expected missing-index assertion before B3), `./scripts/test-db.sh pairing-red` (expected missing `public.pairing_codes` before B4), and `./scripts/test-db.sh` (`B1`, `B2`, `B3`, and `B4`); observed using the cached `postgres:18` image with a test-only auth shim. These verify plain PostgreSQL grants/RLS for the exercised paths and index definitions only. They do not verify Supabase Auth, PostgREST, roles/configuration in an actual Supabase project, APIs, query plans, throughput, or production readiness.

The three candidate pages and license metadata are listed in [docs/media-catalog.md](docs/media-catalog.md); source files were not downloaded or tested. Hosting/provider documentation and current quota caveats are linked from [docs/development.md](docs/development.md). No legal, privacy-regulatory, child-safety, device-compatibility, or production-readiness review has been completed.
