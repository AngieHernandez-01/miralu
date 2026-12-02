# Planned delivery iterations

See [project status](../STATUS.md) for current progress. The [product specification](spec.md) defines behavior; the [development guide](development.md) defines verification and release practices. Use strict TDD for behavior changes: observe a failing test, make it pass, then refactor. Record observed evidence for automated, manual, and release gates before marking an iteration complete. No games, native apps, tracking, external playback, or whole-device safety claims.

## I0 — Foundation and evidence

**Deliverable:** A reviewed implementation baseline: choose local tooling and test runner, define the supported target-device matrix, document family/profile/device permission rules and playback-grant tradeoffs, and select one clip with a recorded rights review. No tooling installation, media acquisition, or account provisioning is implied by this roadmap; obtain separate authorization where required.

**Exit gate — I0-E1:** Record maintainer-approved tooling/test commands, target devices, permission model, and evidence for one rights-cleared clip (creator, source, license, attribution, intended use). If rights or acquisition authority is missing, mark I0 blocked; do not treat a catalog candidate as cleared.

## I1 — Core parent-to-child vertical slice

**Deliverable:** One adult, one family, one child, two devices, and one approved clip: sign in, create/select profile, preview clip and associated prompt, approve, pair, play, remove approval, and deny a fresh playback grant. At playback end, present the brief offline prompt; never autoplay the next video. Do not mark I1 done until the prompt preview and completion behavior are tested.

**Exit gates — all required in I1:**
- **I1-E1 (MIR-P-001, 004–005):** Happy path works and server-side authorization denies unauthenticated mutations and unapproved/direct media requests.
- **I1-E2 (MIR-P-002):** Cross-family and wrong-child reads/writes are denied; UI hiding alone is not proof.
- **I1-E3 (MIR-P-003):** Expired, replayed, and wrong-profile pairing codes are denied, including concurrent-use safety where applicable.
- **I1-E4 (MIR-P-007):** Revoked devices cannot obtain new authorization or new playback grants; document/test the residual lifetime of already-issued grants.
- **I1-E5 (MIR-P-011, 006):** Adult previews the associated prompt; child sees it at clip end; no next video, external link, or tracking request occurs.

## I2 — Usability, accessibility, and device hardening

**Deliverable:** Improve the approved I1 flows for the confirmed device matrix, accessibility needs, seeking/captions, responsive layouts, and reduced motion. Expand the catalog to at most three clips in total, each with a documented rights review; preserve no tracking and the child-mode restrictions.

**Exit gate — I2-E1 (MIR-P-006, 008–009):** Evidence covers manual playback on each agreed target device, accessibility review, no search/recommendations/external links/autoplay/ads/tracking, and a source/license/attribution record for each included asset. Record unsupported devices and unresolved rights as gaps, not passes.

## I3 — Conditional small pilot

**Deliverable:** A narrowly scoped pilot proposal and operational readiness evidence for a small, explicitly approved cohort. Confirm privacy/data minimization, retention/deletion, access controls, backup/restore, incident/support owner, monitoring without child-behavior tracking, and current provider quotas/cost ceilings before using real family data.

**Exit gate — I3-E1:** A human reviews privacy and operational checks, current cost limits and fallback, known playback/revocation limits, and pilot acceptance evidence. Any deployment or external account/environment action requires separate explicit authorization; this iteration plan does not authorize deployment. If a prerequisite is missing, defer the pilot.
