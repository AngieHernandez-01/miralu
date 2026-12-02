# Development and release guide

## Local frontend

The scaffold was verified with Node 22.23.5 and npm 12.2.2. After network access to the official npm registry is authorized for the environment, use the pinned lockfile. For a populated local cache, the offline install is the reproducible check.

| Command | What it does |
|---|---|
| `npm ci --ignore-scripts --no-audit` | Install the pinned dependencies without lifecycle scripts |
| `npm ci --offline --ignore-scripts --no-audit` | Verify installation using only the local cache |
| `npm run dev` | Start the local Vite frontend; this does not start Supabase |
| `npm test` | Run Vitest once |
| `npm run typecheck` | Check TypeScript without emitting output |
| `npm run build` | Produce static assets in `dist/` |

## Implementation workflow

Use strict TDD for behavior changes. Confirm the target devices before the first end-to-end product slice, and keep it small.

1. Write a failing test for one acceptance criterion in [spec.md](spec.md).
2. Implement the minimal behavior and run the focused test.
3. Refactor only with tests passing; then run the full relevant suite, type checks, and build once configured.
4. Test denial cases at the API and database policy boundary, not only in the UI.
5. Manually test video seeking, captions, orientation/resizing, reduced motion, and device linking on the agreed device matrix. Verify each approved video’s short offline activity prompt is previewable by the adult, appears at playback end, and never triggers another video autoplay.

Do not report verification before those commands and environments exist. Record exact commands, target versions, observed outcomes, and known gaps when setup is later authorized.

## Candidate hosting and cost caveats

Candidate links: [Cloudflare React on Workers](https://developers.cloudflare.com/workers/framework-guides/web-apps/react/), [Workers Static Assets billing and limitations](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/), [Supabase pricing](https://supabase.com/pricing), [Postgres RLS](https://supabase.com/docs/guides/database/postgres/row-level-security), [Storage bucket fundamentals](https://supabase.com/docs/guides/storage/buckets/fundamentals), [Auth SMTP](https://supabase.com/docs/guides/auth/auth-smtp).

Provider free plans are prototypes, not a durability promise: confirm current caps, inactivity/pause behavior, egress, storage, per-file limits, and auth delivery before choosing a pilot. Current reviewed context noted a Supabase Free allowance of 1 GB storage and 50 MB per file, with low-activity pausing and egress caveats; re-check the live pricing/docs before relying on it. Adult test sign-in may use Google to avoid depending on built-in SMTP, but this remains a setup choice, not a provisioned account or service.

## Change conventions and RDD

When this project has a Git repository, use Conventional Commits and do not add AI attribution or `Co-Authored-By` lines. If receipt-driven development (RDD) is available, preserve the user-owned mode and per-candidate consent; this guide does not enable it or replace those choices.

## CI, secrets, and release (future)

When code and runner are authorized, CI should install from a lockfile, run tests/type checks/lint/build, and block deployment on failures. Pin reviewed actions/tool versions where applicable. Keep secrets in provider secret stores; commit no credentials, service-role keys, signing secrets, pairing codes, or local environment files. No CI or release workflow exists yet.

Before a pilot, require successful authorization tests, private-bucket check, revocation/TTL behavior evidence, rights/attribution review for every file, accessibility review, tested backup/restore, and documented rollback. Deploy only after explicit authorization and a human-reviewed target/project selection.

## Privacy and child safety

Collect the minimum needed for adult account, family, profile, device, and approved-media operation. Avoid child identifiers in logs, telemetry, analytics, URLs, and error messages. No ads, behavioral tracking, or viewing analytics. Use TLS, least privilege, short-lived pairing/playback grants, rate limits, and secret rotation. Define retention and deletion before collecting real family data. This document is not legal advice or a claim of regulatory compliance.

## Pilot cohort checklist

- [ ] Adult account and recovery path work without child email.
- [ ] Pairing links the intended child profile and cannot be replayed.
- [ ] Parent preview/approval/removal and preview of the associated offline activity prompt work on phone and desktop.
- [ ] Child mode displays only the linked profile's approved files.
- [ ] At video end, its short offline activity prompt appears without the next video autoplaying.
- [ ] Direct media access, cross-family, wrong-child, expired/replayed code, and revoked-device requests are denied.
- [ ] In-flight playback residual access and grant TTL are measured and explained.
- [ ] Each media file is playable on target devices and has documented rights/attribution.
- [ ] Accessibility and reduced-motion checks are complete.
- [ ] Hosting quotas, egress, backups, recovery, deletion, and support owner are understood.
