# Project status

**State:** **I0 baseline (`I0-E1`) is documented** and the local Spanish-first web app implements the full offline Adult and Child experience, 16 Montessori activities, 6 narrated original videos, architecture guard tests, versioned Git hooks, lightweight PR CI, and verified PostgreSQL `B1`–`B4` authorization migrations. No live Supabase project, Auth integration, cloud Storage bucket, or production deployment is configured yet (next milestone). See [docs/iterations.md](docs/iterations.md), [docs/spec.md](docs/spec.md), and [docs/database.md](docs/database.md).

## What exists

- Product scope (`MIR-P-001`–`MIR-P-012`), acceptance criteria, proposed architecture, Montessori pedagogy guide ([docs/montessori-pedagogy.md](docs/montessori-pedagogy.md)), development guidance, and a candidate media catalog with a 2026-12-12 source-page rights review for *Monarch butterfly 2* (`CC0 1.0 Universal`).
- Project skills (`miralu-product`, `miralu-verification`, `miralu-design`, `miralu-calm-music`, `miralu-video-storytelling`, `miralu-voice-narration`).
- **Local Spanish-first React 19 + TypeScript + Vite web app** (`src/components/`, `src/styles/`), self-hosted Nunito typography, Phosphor duotone icons, warm light/dark themes, and lazy-loaded code splitting (`~40 kB` gzip initial app chunk):
  - **Adult dashboard:**
    - *Inicio:* quick profile launch + **Diario tranquilo** (recent watched videos and played activities per profile, conversation prompts, zero scores/streaks).
    - *Catálogo:* uniform reusable `CatalogVideoCard`, adult-only search, per-profile approval/removal, 1-click full-series approval, custom category management modal (create/rename/delete), and modal edit/delete for parent-added videos.
    - *Agregar video:* YouTube and direct `.mp4`/`.webm` URLs with automatic title/channel/duration detection and 12 calm Montessori cover themes.
    - *Juegos:* toggle and preview all 16 built-in Montessori activities per profile + create/edit/delete (with confirmation) family games (Quiz, Pairs, 2 Baskets) linkable to videos.
    - *Perfiles:* create/rename/delete child profiles (preserving preferences, protecting last profile), profile colors, per-profile Montessori toggle, persisted screen-time routine (`h / min` or video count), and **Visual Routine Transition Board** presets.
    - *Dispositivos:* local `B4` mirror for single-use SHA-256-hashed pairing codes, redemption testing, and one-way device revocation.
  - **Child mode:** full-viewport storybook surface separated from adult chrome, showing only approved videos for the active profile (no search, autoplay, ads, or tracking), offline activity prompt + direct **video-to-related-game bridge** after completion, Visual Routine Transition Board at session end, 16 calm Montessori activities (including *Tarjetas en 3 pasos / Three-Period Lesson*), and an adult math gate for app-controlled exits.
  - **Original local videos:** 6 narrated Spanish videos in `src/assets/*.mp4` (animated watercolor puppet storybook *Lulo, el caracol que escuchó la lluvia* `2:45` + five `1:00` HD Montessori clips) with reproducible pipelines in `video-studio/`. Planned to move to private cloud Storage/CDN when connecting the backend.
- **Automated guards, hooks, and CI:** `src/architecture-guards.test.ts` (security, zero CDN, zero AI sparkles, layer decoupling, child-mode guards), `.githooks/` (`pre-commit`, `commit-msg`, `pre-push` via `npm run setup:hooks`), and `.github/workflows/ci.yml` for PRs targeting `main`.
- **Versioned PostgreSQL migrations (`B1`–`B4`):** RLS and column-limited browser grants for families, child profiles (`B2`), rights-cleared catalog reads and per-profile approvals (`B1`), relationship indexes (`B3`), and profile-scoped SHA-256-hashed `pairing_codes` + revocable `linked_devices` (`B4`).

## What does not exist

No real-account authentication (Supabase Auth / Google OAuth), deployed PostgreSQL/PostgREST backend, cross-device sync, private cloud Storage bucket or signed-URL playback grant endpoint, native Capacitor `.apk` build, or live deployment on `miralu.angiehernandez.dev` is configured yet. Browser storage (`localStorage`) and the adult math gate are local UI layers, not server-side authorization.

## Prioritized follow-ups

1. Deploy web frontend on **Cloudflare Pages** (`miralu.angiehernandez.dev`) and configure **Supabase** + **Google OAuth**.
2. Apply `B1`–`B4` migrations to Supabase, migrate bundled `.mp4` videos to private Storage/R2 with signed URLs, and replace local repositories with Supabase adapters.
3. Package Android `.apk` with **Capacitor** (native child kiosk/back-button lock) and add the install/download CTA on the web.

## Evidence and limitations

- **Frontend suite:** `npm test` (`21` files / `97` tests), `npm run typecheck` (`tsc --noEmit`), and `npm run build` (`vite build`, 0 warnings) verified cleanly.
- **Database suite:** `./scripts/test-db.sh` (`B1`–`B4`) verified against local `postgres:18` with a test-only `auth.uid()` shim (not live Supabase Auth).
