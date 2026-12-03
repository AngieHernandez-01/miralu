# Project status

**State:** I0 started; the local library can approve or remove fictional catalog records for each sample profile and display that profile's approved list. The browser stores approvals locally. Parent-approval and child-profile management SQL migrations, plus offline PostgreSQL authorization suites, are implemented and verified in disposable local containers. No Supabase project, Auth integration, or deployed backend is configured. See the [iteration roadmap](docs/iterations.md), [database reference](docs/database.md), and [B1 task log](odd/tasks/parent-approval-backend.md). The B2 candidate is scoped to PostgreSQL profile-write authorization; it does not establish Supabase Auth or an onboarding UI.

## What exists

- Product scope, acceptance criteria, proposed architecture, development guidance, and a candidate media catalog.
- Two project skills and a generated skill registry.
- React, TypeScript, Vite, and Vitest scaffold with a pinned lockfile. Tests cover local persistence, profile isolation, approval changes, storage errors, and the read-only child list.
- Versioned SQL for adult-owned families, family-scoped child profiles, rights-cleared catalog reads, and per-profile approvals, with RLS and explicit browser-role grants. A follow-up migration lets an authenticated current family owner create a profile and rename it, with column-limited privileges, bounded nicknames, cross-family isolation, and no delete or family provisioning. B3 adds non-unique indexes for family ownership and approval-account references. Offline PostgreSQL tests cover the B1/B2 authorization boundaries and B3 index definitions.
- Local baseline commit `4fdce32` on `codex/miralu-i0`; no remote is configured.

## What does not exist

No real-account authentication or remote management flows, pairing, playback, Supabase Auth/PostgREST integration, storage bucket, CI pipeline, cloud account/project, uploaded media, credentials, real-device validation, deployment, or production validation is present. The local schema shim is not a production authenticator.

## Iteration roadmap

See [docs/iterations.md](docs/iterations.md). I0 is in progress; its exit gate is pending. Later iterations are unstarted.

## First vertical slice

Build one adult-to-child end-to-end proof: adult signs in, creates/selects one child profile, links a second device with a short-lived single-use pairing code scoped to that profile, previews the video and its associated offline activity prompt, approves one rights-checked video, child plays it and sees the prompt when playback ends without another video autoplaying, adult removes approval, and a new playback authorization is denied. Demonstrate family/profile isolation and state exactly how revocation affects already-issued playback grants. This is a proposed first slice, not an implementation commitment or completed test.

The local library runs before sign-in. Before a real-family pilot, configure and verify Supabase Auth and role isolation, connect the real backend, and retain strict TDD. Select exact target devices/browsers, media authorization approach, and current hosting limits; confirm available accounts/quotas and retain a non-free-plan fallback.

## Prioritized follow-ups

1. Confirm pilot audience, age range (4–5 is only an initial assumption), supported devices, and adult account flow.
2. Validate licensing/attribution and compatibility of each media candidate; do not treat catalog entries as cleared assets.
3. Choose and document the media grant mechanism and bounded revocation semantics before exposing playback.
4. Implement the vertical slice with automated authorization tests and a real-device playback check.
5. Add CI, operational monitoring with no child-behavior tracking, backup/recovery, and a release checklist before any pilot.

## Evidence and limitations

Database test commands: `./scripts/test-db.sh profiles-red` (expected profile INSERT denial before B2), `./scripts/test-db.sh indexes-red` (expected missing-index assertion before B3), and `./scripts/test-db.sh` (B1, B2 and B3); observed using the cached `postgres:18` image with a test-only auth shim. These verify plain PostgreSQL grants/RLS for the exercised paths and index definitions only. They do not verify Supabase Auth, PostgREST, roles/configuration in an actual Supabase project, APIs, query plans, throughput, or production readiness.

The three candidate pages and license metadata are listed in [docs/media-catalog.md](docs/media-catalog.md); source files were not downloaded or tested. Hosting/provider documentation and current quota caveats are linked from [docs/development.md](docs/development.md). No legal, privacy-regulatory, child-safety, device-compatibility, or production-readiness review has been completed.
