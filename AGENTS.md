# Contributor and agent guide

## Project state and scope

This project contains planning documentation and a local frontend scaffold. Do not imply that a mobile app, working parent/child flows, backend, cloud project, database, media pipeline, CI, or production environment has been configured. Keep implementation changes within the approved product scope in [docs/spec.md](docs/spec.md).

## Working rules

- Keep the product parent-controlled: child mode exposes only the selected profile's approved library and never offers search, related-video recommendations, external links, autoplay, advertisements, or tracking.
- Treat profile, family, device, pairing, and media authorization boundaries as security-sensitive. Enforce authorization on the server and database, not only in UI code.
- Never expose service-role keys, private storage credentials, or privileged writes to the browser. Use least privilege and test cross-family and wrong-profile access explicitly.
- Preserve media source, creator, license, and required attribution per item. Do not download or import YouTube videos or assume that a public URL grants reuse rights.
- Default documentation and technical artifacts to English unless the user explicitly requests another language. Spanish-first localization is only proposed for the pilot and is not enabled without confirmation; no child-facing UI copy exists yet. If later enabled, keep it calm, simple, and accessible.
- Apply strict TDD for future implementation: establish the failing acceptance test first, implement the smallest behavior, then refactor while preserving passing evidence. Use `npm test` for the current Vitest suite. Establish additional test runners only when needed and record their observed commands.
- Document assumptions and evidence. Do not claim a requirement is verified merely because it is written down.

## Project skills

Load the relevant project skill before domain work:

- [miralu-product](.agents/skills/miralu-product/SKILL.md) — product scope, curation, and child-mode UX.
- [miralu-verification](.agents/skills/miralu-verification/SKILL.md) — authorization boundaries and evidence-based verification.

The generated [skill registry](.atl/skill-registry.md) is an index, not a substitute for reading the skill. Project-local skill entries take precedence over global matches.

## Change conventions

Use the local `test` branch for product development and incremental commits. Leave `main` untouched. Creating a GitHub repository, configuring a remote, pushing, or opening a pull request requires separate explicit authorization.

When a Git repository exists, use Conventional Commits and never add AI attribution or `Co-Authored-By` lines. If receipt-driven development (RDD) is available, respect its user-owned mode and candidate consent; this documentation does not enable or override those choices.

## Change boundaries

Documentation does not authorize code, infrastructure, package installation, account provisioning, media acquisition, deployment, remote actions, or changes to external services. Obtain explicit authorization for those operations. Use small, reviewable changes and update the relevant spec/status when accepted product behavior changes.
