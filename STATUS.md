# Project status

**State:** **I0 baseline (`I0-E1`) is documented** and the local Spanish-first web app has expanded into a full offline preview of both Adult and Child workflows, plus verified PostgreSQL `B1`–`B4` authorization migrations. No Supabase project, Auth integration, cloud Storage bucket, or deployed backend is configured yet (deferred to the final integration stage). See [docs/iterations.md](docs/iterations.md), [docs/spec.md](docs/spec.md), and [docs/database.md](docs/database.md).

## What exists

- Product scope (`MIR-P-001`–`MIR-P-012`), acceptance criteria, proposed architecture, Montessori pedagogy guide ([docs/montessori-pedagogy.md](docs/montessori-pedagogy.md)), development guidance, and a candidate media catalog with a 2026-12-12 source-page rights review for *Monarch butterfly 2* (`CC0 1.0 Universal`).
- Project skills (`miralu-product`, `miralu-verification`, `miralu-design`, `miralu-calm-music`, `miralu-video-storytelling`, `miralu-voice-narration`).
- **Local Spanish-first React 19 + TypeScript + Vite web app** with modular components and stylesheets (`src/components/`, `src/styles/`), self-hosted Nunito typography, Phosphor duotone icons, and warm light/dark themes:
  - **Adult dashboard**: Inicio, Catálogo (categories/series/chapters, per-profile approval/removal, on-demand preview with offline activity prompt and co-viewing guide), Agregar video (simplified URL curation for YouTube and direct HTTPS links), Perfiles (create/rename profiles matching `B2` rules, profile colors, per-profile Montessori toggles, and calm screen-time routine with custom hours/minutes clock), and **Dispositivos** (local `B4` mirror: short-lived single-use hashed pairing codes, local redemption testing, and one-way device revocation).
  - **Child mode**: full-viewport storybook surface separated from adult chrome, showing only approved videos for the active profile (one player at a time, no autoplay/search/ads/tracking, offline activity prompt after natural completion), calm Montessori curriculum hub (11 non-gamified activities: Pink Tower, Sandpaper Tracing, Practical Life, Shape Inset, Color Sorting, Wooden Puzzles, Counting Seeds, Phonics, Patterns, Memory, and Calm Studio Canvas), and an adult math gate for app-controlled exits.
  - **Original local videos**: 5 narrated 60-second Spanish Montessori videos (`src/assets/*.mp4`, ~7.2 MB total) with reproducible HTML-to-MP4 + audio pipelines in `video-studio/`. These are currently bundled in the repo for offline preview and are planned to move to private Supabase Storage with short-lived signed URLs when connecting the cloud backend.
- **Versioned PostgreSQL migrations (`B1`–`B4`)** with RLS and column-limited browser grants: adult-owned families, family-scoped child profiles (`B2`), rights-cleared catalog reads and per-profile approvals (`B1`), relationship indexes (`B3`), and profile-scoped short-lived SHA-256-hashed `pairing_codes`, server-only atomic single-use `redeem_pairing_code(...)`, and one-way revocable `linked_devices` (`B4`).
- GitHub remote configured (`origin`) with `main` as the untouched baseline branch and `test` as the active development branch.

## What does not exist

No real-account authentication (Supabase Auth), deployed PostgreSQL/PostgREST backend, cross-device sync, private cloud Storage bucket or signed-URL playback grant endpoint, CI pipeline, real-device Android Chrome validation, or production deployment is present yet. Browser storage (`localStorage`) and the adult math gate are local UI layers, not server-side authorization. Clicks inside third-party YouTube `<iframe>` embeds cannot be intercepted by Miralú.

## Iteration roadmap

See [docs/iterations.md](docs/iterations.md). **I0 (`I0-E1`) is documented**; **I1** local UI and database authorization slices (`B1`–`B4`) are implemented in isolation, while cloud backend integration (Supabase Auth, Postgres, private Storage signed URLs, and end-to-end `I1-E1`–`I1-E5` verification) remains the next major milestone.

## Prioritized follow-ups

1. Connect **Supabase** (Auth with email/password, apply `B1`–`B4` migrations, and provision private Storage).
2. Migrate the 5 bundled 60s `.mp4` videos (~7.2 MB) and inspected *Monarch butterfly 2* asset to private Supabase Storage served via short-lived signed URLs (2–5 minute target TTL, measuring seeking and residual revocation window).
3. Replace local browser repositories (`approval`, `profile`, `catalog`, `pairing`) with Supabase adapters and verify `I1-E1`–`I1-E5` end-to-end, plus manual testing on Android Chrome and desktop Chrome.
4. Add CI, operational monitoring with no child-behavior tracking, backup/recovery, and a release checklist before any pilot.

## Evidence and limitations

- **Frontend suite**: `npm test` (`vitest run`), `npm run typecheck` (`tsc --noEmit`), and `npm run build` (`vite build`) verify local repositories, controllers, Montessori curriculum, session routines, parental gate, pairing/revocation logic, and static UI rendering.
- **Database suite**: `./scripts/test-db.sh` (`B1`–`B4`, plus `profiles-red`, `indexes-red`, and `pairing-red`) observed using cached `postgres:18` with a test-only auth shim. These verify plain PostgreSQL grants/RLS and index definitions only—not Supabase Auth, PostgREST, or production readiness.
- Media candidates in [docs/media-catalog.md](docs/media-catalog.md) have not been downloaded or playback-tested on physical devices yet. No legal, privacy-regulatory, child-safety, or production-readiness review has been completed.
