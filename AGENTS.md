# Contributor and agent guide

## Project state and scope

This project contains planning documentation and a local React/TypeScript frontend (adult curation, child mode, Montessori activities, and local repositories). Do not imply that a mobile app, backend, cloud project, live database, media CDN, or production deployment has been configured unless verified. Keep implementation changes within the approved product scope in [docs/spec.md](docs/spec.md).

## Working rules

- Keep the product parent-controlled: child mode exposes only the selected profile's approved library and never offers search, related-video recommendations, unguarded external links, autoplay, advertisements, or tracking.
- Treat profile, family, device, pairing, and media authorization boundaries as security-sensitive. Enforce authorization on the server and database, not only in UI code.
- Preserve media source, creator, license, and required attribution per item. Do not download or import YouTube videos or assume that a public URL grants reuse rights.
- Default technical documentation to English unless the user explicitly requests another language. Keep Spanish user-facing UI copy calm, simple, and accessible.
- Apply strict TDD for implementation: establish the failing acceptance test first, implement the smallest behavior, then refactor while preserving passing evidence.
- Document assumptions and evidence. Do not claim a requirement is verified merely because it is written down.

## Automated guards and commands

Deterministic rules are enforced by code rather than prose:

- **Guard tests (`src/architecture-guards.test.ts`):** verify zero client secrets/`service_role`, zero external font/script CDNs, zero `Sparkle`/`✨` icons, zero stray `console.log`, pure domain modules decoupled from React, and search/link-free `ChildLibrary`.
- **Versioned Git hooks (`.githooks/`):** run `npm run setup:hooks` once per clone to enforce branch protection (`main`), secret-file blocking, Conventional Commits without `Co-Authored-By`, and `typecheck` + `test` before push.
- **CI (`.github/workflows/ci.yml`):** runs `typecheck`, `test`, and `build` on Pull Requests targeting `main`.
- **Key commands:** `npm test`, `npm run typecheck`, `npm run build`, `npm run setup:hooks`.

## Project skills

Load the relevant project skill before domain work:

- [miralu-product](.agents/skills/miralu-product/SKILL.md) — product scope, curation, and child-mode UX.
- [miralu-verification](.agents/skills/miralu-verification/SKILL.md) — authorization boundaries and evidence-based verification.
- [miralu-design](.agents/skills/miralu-design/SKILL.md) — calm Montessori visual design, typography, and accessibility.

The generated [skill registry](.atl/skill-registry.md) is an index, not a substitute for reading the skill. Project-local skill entries take precedence over global matches.

## Change conventions and boundaries

- Use the local `test` branch for product development and incremental commits; leave `main` untouched.
- Obtain explicit authorization before installing packages, provisioning cloud/auth accounts, configuring remotes, pushing, opening PRs, or deploying.
- Use small, reviewable changes and update the relevant spec/status when accepted product behavior changes.
