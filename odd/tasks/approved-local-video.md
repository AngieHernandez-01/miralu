# One approved local video and after-video activity

Exercise a complete local viewing loop for parts of MIR-P-004, MIR-P-005, MIR-P-006, and MIR-P-011. Keep the UI reusable and use a single original silent animation with synthetic profiles. This is a local viewing check, not access control for the bundled clip or permission to pilot with real families.

Status: verified and committed on local `test` from `90f788d`. Work only in the existing Miralú checkout. No downloads, uploads, additional dependencies or checkouts, login, sync, network media, real identifiers, prior stash application, or deployment.

- [x] V1 — Delegated direct: associate one reproducible, small original clip with the local catalog; the adult can preview it and its activity before approval. The child can start only the approved clip for the selected profile. Display its offline activity after playback ends, with no automatic play or next video. Changing view or profile resets playback, and removing approval makes the item and player disappear on return. Keep other fictional records non-playable.

Forecast: roughly 150–260 authored changed lines and one small generated media asset. Deliver a local work-unit commit on `test`; no PR, merge, or push.

## Verification

Strict TDD via [AGENTS.md](../../AGENTS.md): observe focused RED before code, then `npm test`, `npm run typecheck`, `npm run build`, and review the candidate. Inspect the fixture locally with `ffprobe`; verify real adult/child playback, the activity on natural completion, profile isolation, and removal in a loopback browser if available. No claim of production authorization, real-device compatibility, or rights clearance for third-party media.

## Evidence

- Work-unit commit: `00e72f6`. RED observed for missing playback UI, duplicate adult activity text, and stale completion. GREEN: `npm test` passed 17/17, typecheck, build and staged whitespace passed. Native assessment was medium; RDD remains off.
- Browser at loopback: no child player before approval; adult preview and prompt present; approved child video starts by explicit action and naturally ends with the offline prompt and no next video. Another profile does not get the clip, and removal makes the player disappear. Returning to the child view resets the prompt. Independent review found adult preview persisted when switching profiles; browser RED showed it still playing, GREEN showed it paused at 0 after the key fix.
- FFprobe found H.264, 320×180, 24 fps, no audio, 5 seconds, 6,254 bytes; decoded frames differ. See the [fixture recipe](../../docs/local-video-fixture.md). The preview server was shut down. No mobile, real storage, policy, or backend test.
- Rollback: remove the V1 UI, fixture, and playback state changes together while keeping the existing approval store. No schema or dependency changes.
