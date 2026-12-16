# Product specification

## Purpose and scope

Miralú is a parent-curated video library for young children. The adult chooses approved, licensed files; the child receives a deliberately small, safe playback surface. Confirmed pilot audience: Spanish-first UI for children under age 6.

### In scope

- Adult authentication and family-owned child profiles.
- Device linking through a short-lived, single-use code bound to one child profile; adults can revoke linked devices.
- Adult video catalog, preview, and per-child approval/removal from phone or desktop, including preview of each item’s associated offline activity prompt.
- Adult-guided video addition using a simplified URL flow supporting YouTube links (embedded via `youtube-nocookie.com`) and direct HTTPS video files (`.mp4`/`.webm`/`.ogg`), each paired with an offline activity prompt. App-controlled exits from child mode (returning to the adult panel or opening an external YouTube link) require an adult math verification gate. Note: browser cross-origin rules prevent Miralú from intercepting clicks inside a YouTube `<iframe>`; only private-storage curated videos guarantee zero third-party links or suggestions.
- Separate, responsive Web App (installable PWA) experience: an organized Adult dashboard and a full-viewport Child mobile/tablet view containing only approved licensed files for the linked profile.
- Calm, non-gamified Montessori interactive activities in child mode (such as shape matching, color sorting, and free drawing) following isolation of difficulty and gentle control of error, with zero points, timers, streaks, ads, or failure buzzers.
- Accessible, calm UI, large controls, restrained colors, captions where needed, and reduced-motion support.

### Out of scope for the initial pilot

Gamified/competitive games (points, streaks, timers, leaderboards, loot/rewards), analytics, social features, multiple adult roles, native apps, recommendations, child search, third-party streaming, general web filtering, and whole-device safety guarantees.

## Requirements and acceptance criteria

| ID | Requirement | Acceptance evidence |
|---|---|---|
| MIR-P-001 | Only an authenticated adult can manage families, profiles, devices, and approvals. | Unauthenticated and child-context mutation attempts are denied by server-side authorization tests. |
| MIR-P-002 | A child profile belongs to exactly one family; every profile and device read/write is scoped to that family and child. | Cross-family and wrong-child requests return no data and cannot mutate state. |
| MIR-P-003 | Pairing uses a high-entropy, short-lived, single-use code bound to one selected child profile. | Expired, replayed, malformed, and wrong-profile code tests are denied; code is not exposed in logs. |
| MIR-P-004 | The adult can list the catalog, preview a candidate, and approve or remove it per child from desktop or phone. | Approval state persists per child; removed items disappear from that child's library. |
| MIR-P-005 | The child interface lists and plays only approved catalog items for its linked profile. | Direct requests for unapproved items and another child's items are denied, not merely hidden. |
| MIR-P-006 | Child mode contains no search, related videos, external links, autoplay, ads, or tracking. | UI/e2e checks and network inspection show only approved in-app navigation and playback requests. |
| MIR-P-007 | Adult revocation blocks new device authorization and new playback grants. | After revocation, a fresh request is denied; already-issued bearer grants may remain usable until expiry. The chosen TTL and residual window are documented. |
| MIR-P-008 | Media metadata preserves source, creator, license, and required attribution. | Each candidate/asset has an attributable record and a rights review before upload. |
| MIR-P-009 | UI supports keyboard/screen-reader semantics, sufficient contrast, large touch targets, captions when needed, and reduced motion. | Accessibility review covers adult and child modes on supported target devices. |
| MIR-P-010 | Child playback is limited to the Miralú interface; the product does not claim to control the rest of the device. | Product copy and tests do not present in-app restrictions as device-wide filtering. |
| MIR-P-011 | Each approved video MUST have a short associated offline activity prompt. When playback ends, show that prompt and do not autoplay another video; the adult can preview the prompt alongside the video before approval. | Adult preview displays the associated prompt; child playback completion presents it and starts no next video. A minimal example is “Draw the caterpillar and butterfly before and after.” |
| MIR-P-012 | Montessori interactive activities in child mode enforce isolation of difficulty and gentle control of error without points, timers, streaks, ads, or external links. | Automated state/UI tests verify self-correction, completion state, keyboard/touch access, and absence of timers, scores, or external links. |

## Initial proof

One adult, one family, one child profile, two devices, and one rights-checked video must demonstrate: preview the associated prompt → approve → link → play → see the offline activity prompt at the end with no next-video autoplay → remove approval → deny a fresh playback grant. Also test expired/replayed pairing, cross-family access, wrong-child access, and revoked-device requests. Record whether a stream already in progress can continue until grant expiry; never promise immediate revocation of an issued URL or bytes already downloaded by a client.

## Confirmed I0 baseline decisions

- **Pilot language and audience:** Spanish-first UI for children under age 6.
- **I1 target device/browser matrix:** Android mobile Chrome and desktop Chrome. Smart TVs are deferred past I1 (preserving keyboard/focus navigation where practical).
- **Adult authentication (I1):** Supabase Auth with email/password first (Google OAuth optional later).
- **Media playback grant mechanism (I1):** Short-lived signed URLs from private Supabase Storage (initial target TTL: 2–5 minutes), with documented residual-access window until expiry (`MIR-P-007`).
- **Primary I0 media candidate for rights review:** *Monarch butterfly 2* (`CC0`, Wikimedia Commons), with *Monarch butterfly emerging from chrysalis* (`CC BY 3.0`) as secondary candidate. Neither file has been downloaded or cleared yet.
- **Form factor and visual direction:** Responsive installable Web App (PWA) for desktop, phone, and tablet with separate Adult dashboard and full-viewport Child storybook surfaces. Visual aesthetic follows a warm, polished editorial/illustrated storybook direction (Headspace / Pok Pok calm craft — expressive and welcoming without overstimulation).
- **Adult-added video URLs and parental math gate:** Adults can paste YouTube links or direct HTTPS video URLs in a simplified flow with quick offline activity presets. App-controlled exits from child mode (exiting to the adult panel or opening YouTube externally) require solving a multiplication challenge. Known limitation: clicks inside YouTube's own `<iframe>` remain controlled by YouTube and cannot be intercepted by the browser.

## Open decisions

- Final signed-URL TTL after testing seeking and background playback on Android Chrome and desktop Chrome.
- Adult account-recovery UX for email/password sign-in.
- Catalog governance, rights-review owner, and completion of the source-page rights check to close `I0-E1`.
- Accessibility and caption coverage required for launch, and whether Smart TV browser/casting enters I2 or I3.
