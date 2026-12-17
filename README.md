# Miralú — project guide

Miralú is a parent-curated, low-stimulation video library and Montessori activity web app for children under age 6 (Spanish-first UI). In the current local build, adults can manage child profiles, curate videos (5 original narrated 60-second Spanish Montessori clips plus simplified URL addition), preview offline activity prompts, configure calm screen-time routines, and test local device pairing/revocation. Child mode presents a separate full-viewport storybook surface with only the selected profile's approved videos and calm non-gamified Montessori activities, protected by an adult math gate for app-controlled exits. Real sign-in (Supabase Auth), cloud backend sync, private Storage signed URLs, and deployment remain unconfigured.

## Start here

| Need | Read |
|---|---|
| Product behavior and acceptance criteria | [Product specification](docs/spec.md) |
| Proposed system boundaries and data responsibilities | [Architecture](docs/architecture.md) |
| Montessori pedagogy and low-stimulation guidelines | [Montessori pedagogy](docs/montessori-pedagogy.md) |
| Development, verification, privacy, and release workflow | [Development guide](docs/development.md) |
| Media candidates and attribution checklist | [Media catalog](docs/media-catalog.md) |
| Current documented state and next decisions | [Status](STATUS.md) |
| Planned delivery stages and exit gates | [Iteration roadmap](docs/iterations.md) |
| Contributor and agent boundaries | [AGENTS.md](AGENTS.md) |

## Run the local frontend

With Node and the pinned npm dependencies installed (`npm ci --ignore-scripts --no-audit`), run `npm run dev` from the project root:

- **Espacio adulto**: manage profiles (`Perfiles`), curate and preview videos with their offline activity prompts (`Catálogo` / `Agregar video`), set calm screen-time routines, and generate/redeem/revoke local pairing codes (`Dispositivos`).
- **Modo niño**: displays only the active profile's approved videos (one player at a time, no autoplay or recommendations, offline activity prompt after completion) and optional calm Montessori activities.
- All state is currently persisted locally in `localStorage`. The 5 narrated 60-second `.mp4` videos in `src/assets/` (~7.2 MB total; pipelines in `video-studio/`) are bundled locally for offline preview and are planned to move to private Supabase Storage with signed URLs when the cloud backend is connected.

## Verify the database authorization slice (`B1`–`B4`)

Run `./scripts/test-db.sh` to apply the versioned SQL migrations (`B1`–`B4`) and integration tests in a disposable, networkless PostgreSQL 18 container (`postgres:18` must be cached locally). The test uses synthetic identities and a test-only `auth.uid()` shim, not Supabase Auth. See [architecture](docs/architecture.md#first-database-authorization-slice); actual Supabase deployment and integration remain pending.

## Important boundary

The child-mode guarantee applies to Miralú's own interface and playback path, not to other applications or the whole device. Browser cross-origin rules prevent intercepting clicks inside third-party YouTube `<iframe>` embeds; only private-storage curated videos guarantee zero third-party links or suggestions.
