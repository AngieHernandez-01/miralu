# Project status

**State:** I0 started; the local Git baseline is in place. The frontend scaffold and its test harness are verified locally. No backend or operational setup is running. See the [iteration roadmap](docs/iterations.md) and [I0 task log](odd/tasks/i0-foundation.md).

## What exists

- Product scope, acceptance criteria, proposed architecture, development guidance, and a candidate media catalog.
- Two project skills and a generated skill registry.
- React, TypeScript, Vite, and Vitest scaffold with a pinned lockfile. Its single test covers the local-shell notice and absence of unavailable controls.
- Local baseline commit `4fdce32` on `codex/miralu-i0`; no remote is configured.

## What does not exist

No authentication, parent management, pairing, catalog, playback, Supabase schema, storage bucket, CI pipeline, cloud account/project, uploaded media, credentials, real-device validation, deployment, or production validation is present.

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

The three candidate pages and license metadata are listed in [docs/media-catalog.md](docs/media-catalog.md); source files were not downloaded or tested. Hosting/provider documentation and current quota caveats are linked from [docs/development.md](docs/development.md). No legal, privacy-regulatory, child-safety, device-compatibility, or production-readiness review has been completed.
