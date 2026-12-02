# Project status

**State:** I0 started; the local frontend scaffold and its harness are verified. A first parent-approval SQL migration and offline PostgreSQL authorization suite are implemented and verified in a disposable local container. No Supabase project, Auth integration, or deployed backend is configured. See the [iteration roadmap](docs/iterations.md) and [B1 task log](odd/tasks/parent-approval-backend.md).

## What exists

- Product scope, acceptance criteria, proposed architecture, development guidance, and a candidate media catalog.
- Two project skills and a generated skill registry.
- React, TypeScript, Vite, and Vitest scaffold with a pinned lockfile. Its single test covers the local-shell notice and absence of unavailable controls.
- Versioned SQL for adult-owned families, family-scoped child profiles, rights-cleared catalog reads, and per-profile approvals, with RLS and explicit browser-role grants. The isolated PostgreSQL test covers owner, non-owner, anonymous, catalog eligibility, approver identity, duplicate and per-child scope, and revocation after eligibility changes.
- Local baseline commit `4fdce32` on `codex/miralu-i0`; no remote is configured.

## What does not exist

No user-facing authentication or management flows, pairing, playback, Supabase Auth/PostgREST integration, storage bucket, CI pipeline, cloud account/project, uploaded media, credentials, real-device validation, deployment, or production validation is present. The local schema shim is not a production authenticator.

## Iteration roadmap

See [docs/iterations.md](docs/iterations.md). I0 is in progress; its exit gate is pending. Later iterations are unstarted.

## First vertical slice

Build one adult-to-child end-to-end proof: adult signs in, creates/selects one child profile, links a second device with a short-lived single-use pairing code scoped to that profile, previews the video and its associated offline activity prompt, approves one rights-checked video, child plays it and sees the prompt when playback ends without another video autoplaying, adult removes approval, and a new playback authorization is denied. Demonstrate family/profile isolation and state exactly how revocation affects already-issued playback grants. This is a proposed first slice, not an implementation commitment or completed test.

Before the first product slice, configure the local Supabase environment and retain strict TDD. Select exact target devices/browsers, media authorization approach, and current hosting limits; confirm available accounts/quotas and retain a non-free-plan fallback.

## Prioritized follow-ups

1. Confirm pilot audience, age range (4–5 is only an initial assumption), supported devices, and adult account flow.
2. Validate licensing/attribution and compatibility of each media candidate; do not treat catalog entries as cleared assets.
3. Choose and document the media grant mechanism and bounded revocation semantics before exposing playback.
4. Implement the vertical slice with automated authorization tests and a real-device playback check.
5. Add CI, operational monitoring with no child-behavior tracking, backup/recovery, and a release checklist before any pilot.

## Evidence and limitations

Database test command: `./scripts/test-db.sh`; observed pass on the cached `postgres:18` image with a test-only auth shim. This verifies plain PostgreSQL grants/RLS for the exercised paths only. It does not verify Supabase Auth, PostgREST, roles/configuration in an actual Supabase project, APIs, or production readiness.

The three candidate pages and license metadata are listed in [docs/media-catalog.md](docs/media-catalog.md); source files were not downloaded or tested. Hosting/provider documentation and current quota caveats are linked from [docs/development.md](docs/development.md). No legal, privacy-regulatory, child-safety, device-compatibility, or production-readiness review has been completed.
