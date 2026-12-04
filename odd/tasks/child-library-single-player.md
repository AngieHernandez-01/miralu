# Child library cards and a single player

Improve the existing fictional-profile flow for parts of MIR-P-004/005/006/009/011. Keep a calm child library and make the active approval profile and states clear to adults. The modes remain local UI only, not authorization.

Status: planned on local `test` from `ff0dc87`. Use the original single checkout only. No new accounts, links, uploads, analytics, dependencies, worktrees, real data, backend, or deployment.

- [ ] V2 — Delegated direct: children see large cards for approved playable clips only. Opening a card shows exactly one paused player, explicit play and a clear back action. Natural completion displays that clip's activity without starting another item. Back unmounts the player and returns focus to its card; mode/profile changes and removal cannot leave a stale player. Adults see which fictional profile is active and each item's approval status. Keep Paper Garden unchanged; create a distinct short silent Color Shapes fixture with local FFmpeg and document its recipe.

Forecast: ~260–330 authored changed lines and a small generated fixture. Local work-unit commit on `test`; no PR, main, or remote.

## Verification

Strict TDD via [AGENTS.md](../../AGENTS.md). Observe focused RED and GREEN; run `npm test`, `npm run typecheck`, `npm run build`, diff checks and local ffprobe. Browser check at mobile-sized viewport with two profiles and two clips: approved cards only, one player without autoplay, activity after end, back/focus, profile-specific status, and removal. Label viewport emulation as such; no real-device or production permission claims.
