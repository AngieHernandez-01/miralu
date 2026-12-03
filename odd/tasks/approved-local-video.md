# One approved local video and after-video activity

Exercise a complete local viewing loop for parts of MIR-P-004, MIR-P-005, MIR-P-006, and MIR-P-011. Keep the UI reusable and use a single original silent animation with synthetic profiles. This is a local viewing check, not access control for the bundled clip or permission to pilot with real families.

Status: planned on local `test` from `90f788d`. Work only in the existing Miralú checkout. No downloads, uploads, additional dependencies or checkouts, login, sync, network media, real identifiers, prior stash application, or deployment.

- [ ] V1 — Delegated direct: associate one reproducible, small original clip with the local catalog; the adult can preview it and its activity before approval. The child can start only the approved clip for the selected profile. Display its offline activity after playback ends, with no automatic play or next video. Changing view or profile resets playback, and removing approval makes the item and player disappear on return. Keep other fictional records non-playable.

Forecast: roughly 150–260 authored changed lines and one small generated media asset. Deliver a local work-unit commit on `test`; no PR, merge, or push.

## Verification

Strict TDD via [AGENTS.md](../../AGENTS.md): observe focused RED before code, then `npm test`, `npm run typecheck`, `npm run build`, and review the candidate. Inspect the fixture locally with `ffprobe`; verify real adult/child playback, the activity on natural completion, profile isolation, and removal in a loopback browser if available. No claim of production authorization, real-device compatibility, or rights clearance for third-party media.
