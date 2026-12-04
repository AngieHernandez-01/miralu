# Miralú — project guide

Miralú is a planned parent-curated video library for young children. The local library supports fictional-profile approvals and a separate child library with one player at a time. Adults can preview two locally generated silent clips, Paper Garden and Color Shapes, and their activity prompts before approval. The selected fictional profile can open approved clips and see each prompt after playback. Sign-in, backend authorization, cross-device sync, real licensed media, and deployment remain unconfigured.

## Start here

| Need | Read |
|---|---|
| Product behavior and acceptance criteria | [Product specification](docs/spec.md) |
| Proposed system boundaries and data responsibilities | [Architecture](docs/architecture.md) |
| Development, verification, privacy, and release workflow | [Development guide](docs/development.md) |
| Media candidates and attribution checklist | [Media catalog](docs/media-catalog.md) |
| Current documented state and next decisions | [Status](STATUS.md) |
| Planned delivery stages and exit gates | [Iteration roadmap](docs/iterations.md) |
| Contributor and agent boundaries | [AGENTS.md](AGENTS.md) |
| Project skill index | [.atl/skill-registry.md](.atl/skill-registry.md) |

## Run the local frontend

With Node and the pinned npm dependencies installed, run `npm run dev` from the project root. Choose a fictional profile, scan its approval count and per-item status, then open a preview on demand before approving. Only one adult preview is mounted at a time. In child mode, open one approved video card, use native controls, and return with Back; the activity appears after natural completion, with no autoplay or next video. The browser stores approvals locally; profile and mode controls are not access gates. Both sample clips are synthetic local fixtures. Their provenance and regeneration recipes are in [local video fixtures](docs/local-video-fixture.md). Use the install and verification commands in the [development guide](docs/development.md).

## Verify the database authorization slice

Run `./scripts/test-db.sh` to apply the versioned SQL migration and integration fixture in a disposable, networkless PostgreSQL 18 container. It requires the image to be cached; the script refuses to pull it. The test uses synthetic identities and a test-only `auth.uid()` shim, not Supabase Auth. See [database authorization scope and limitations](docs/architecture.md#first-database-authorization-slice); actual Supabase deployment and integration remain pending.

## Product in one sentence

An adult curates licensed videos and previews a brief offline activity prompt for each child profile; after a video, the child can follow that prompt without autoplay, discovery feeds, external navigation, ads, or tracking.

## Important boundary

The child-mode guarantee applies to Miralú's own interface and playback path, not to other applications or the whole device. Media candidates are references only; none has been downloaded, verified for deployment, or legally cleared by this documentation.
