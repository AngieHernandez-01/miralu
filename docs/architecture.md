# Planned architecture

This is a proposal, not an existing system. The initial candidate is a static mobile-first React + TypeScript + Vite web client hosted with Cloudflare Workers Static Assets, plus Supabase Auth, Postgres with Row Level Security, and private Storage. Browser playback uses `<video>`. Re-evaluate the fit against target devices, file sizes, quotas, and authorization semantics before implementation.

## Modules and responsibilities

| Module | Responsibility | Trust level |
|---|---|---|
| Adult web client | Adult sign-in, profile/device management, catalog preview, approval controls | Untrusted browser; publishable client key only |
| Child web client | Render linked profile's approved library and request playback | Untrusted browser; no privileged catalog or family-wide access |
| Auth boundary | Establish adult identity and server-verified claims | Trusted only after provider token verification |
| Authorization/API layer | Validate family/profile/device membership, pairing, approval, and playback grants | Trusted server boundary; owns privileged operations |
| Postgres + RLS | Persist family, profile, device, catalog, approval, and audit-minimal state | Defense in depth; every exposed table has explicit RLS policies |
| Private object storage | Store approved media files without public bucket access | Private; serve only through server-authorized grants |

## Data roles

- `family`: adult-owned tenant boundary.
- `adult_membership`: a future membership relation. In the first database slice, `families.owner_id` is the sole adult authority and references one `auth.users` identity; it does not establish device or child-session identity. A future membership migration must replace—not assume—this ownership mapping before adding multiple adults.
- `child_profile`: child display/preferences scoped to family; do not collect unnecessary personal data.
- `linked_device`: revocable device identity bound to a child profile.
- `pairing_code`: hashed, single-use, expiring secret scoped to one profile; never log the raw value.
- `media_item`: catalog metadata, source and license/attribution record, storage object reference, and review status.
- `child_approval`: per-profile approval state and adult actor.

Use opaque identifiers; avoid child's full name, birth date, or precise location unless a justified need is approved. Keep security/audit records minimal and time-bounded. Do not add viewing analytics or child behavior telemetry.

## First database authorization slice

`supabase/migrations/20261202000000_create_parent_approval_boundary.sql` creates the owner, profile, catalog, and per-profile approval tables. All four have RLS enabled. The migration revokes inherited browser-role grants only on these four tables, leaving the `public` schema and unrelated objects unchanged. `authenticated` receives SELECT access to them plus column-limited approval INSERT and approval DELETE; `anon` gets no access to these new tables. Families are provisioned outside browser access and catalog curation is not granted to browser roles. The following `20261202000100_child_profile_management.sql` migration grants the current owner of an existing family profile INSERT (only `family_id` and `display_name`) and UPDATE (only `display_name`); it does not provision families or allow profile deletion. Nicknames must be 1–40 characters without edge whitespace or control characters. Reads and writes are constrained by current family ownership. New approvals require a cleared item and record `auth.uid()` as the approver. Approval deletion intentionally remains possible if an item's rights status later changes.

`adult_membership` is deferred: `families.owner_id` is the current single-adult mapping. This SQL does not implement login, family provisioning, service/API enforcement, child/device identities, playback authorization, storage, or a deployed Supabase project. The offline SQL shim verifies ordinary PostgreSQL roles, grants, constraints, and RLS only; Supabase Auth/PostgREST integration remains pending.

## Authorization and playback boundary

RLS must constrain all family/profile rows to verified adult membership or the explicitly linked child device. Browser hiding is not authorization. The server validates identity, family, profile, device status, and approval before issuing any playback access; bucket stays private. Never expose Supabase service-role credentials to client code.

I1 adopts **Supabase Auth (email/password first)** for adult identity—aligning with `auth.uid()` in the existing SQL migrations—and **short-lived signed URLs** from private Supabase Storage (initial target TTL: 2–5 minutes) rather than an authenticated range proxy. Verify seeking, caching, mobile background behavior, and revocation on Android Chrome and desktop Chrome during I1. Treat signed URLs as bearer credentials: short TTL, no logs/referrer leakage, and documented residual access until expiration. Revocation prevents future grants; it cannot recall bytes already downloaded or necessarily terminate an active stream. Do not claim otherwise.

## External media boundary

The approved design stores licensed files in private storage. Standard YouTube embeds cannot satisfy the product's no-related-content and in-app-only experience: YouTube documents that `rel=0` limits related videos to the same channel rather than removing them ([player parameters](https://developers.google.com/youtube/player_parameters#rel)); its [developer policies](https://developers.google.com/youtube/terms/developer-policies-guide) also govern player integration. Do not import, scrape, or download YouTube media. Player for Education is not part of this pilot; licensing and access are unverified ([YouTube Help](https://support.google.com/youtube/answer/18481571?hl=es-419)). See [media catalog](media-catalog.md) for candidate files and rights checks.

## Failure posture

Deny access if identity, profile/device binding, approval, or storage authorization cannot be verified. Pairing must be atomic and single-use under concurrent requests. Errors returned to child clients should not disclose family or account existence. Keep privileged writes behind trusted server-side checks.
