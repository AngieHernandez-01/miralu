# Miralú — project guide

Miralú is a planned parent-curated video library for young children. This project is documentation-only: no application, infrastructure, media files, tests, or deployment exists yet.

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

## Product in one sentence

An adult curates licensed videos and previews a brief offline activity prompt for each child profile; after a video, the child can follow that prompt without autoplay, discovery feeds, external navigation, ads, or tracking.

## Important boundary

The child-mode guarantee applies to Miralú's own interface and playback path, not to other applications or the whole device. Media candidates are references only; none has been downloaded, verified for deployment, or legally cleared by this documentation.
