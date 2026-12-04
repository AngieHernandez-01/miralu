# Child library cards and a single player

Improve the existing fictional-profile flow for parts of MIR-P-004/005/006/009/011. Keep a calm child library and make the active approval profile and states clear to adults. The modes remain local UI only, not authorization.

Status: verified and committed on local `test` from `ff0dc87`. Use the original single checkout only. No new accounts, links, uploads, analytics, dependencies, worktrees, real data, backend, or deployment.

- [x] V2 — Delegated direct: children see large cards for approved playable clips only. Opening a card shows exactly one paused player, explicit play and a clear back action. Natural completion displays that clip's activity without starting another item. Back unmounts the player and returns focus to its card; mode/profile changes and removal cannot leave a stale player. Adults see which fictional profile is active and each item's approval status. Keep Paper Garden unchanged; create a distinct short silent Color Shapes fixture with local FFmpeg and document its recipe.

Forecast: ~260–330 authored changed lines and a small generated fixture. Local work-unit commit on `test`; no PR, main, or remote.

## Verification

Strict TDD via [AGENTS.md](../../AGENTS.md). Observe focused RED and GREEN; run `npm test`, `npm run typecheck`, `npm run build`, diff checks and local ffprobe. Browser check at mobile-sized viewport with two profiles and two clips: approved cards only, one player without autoplay, activity after end, back/focus, profile-specific status, and removal. Label viewport emulation as such; no real-device or production permission claims.

## Evidence

- Work-unit commit: `0059429`. Focused RED before the new child cards, adult status and second asset; GREEN: 19/19 Vitest, typecheck, build, and staged diff checks. Native assessment: medium; RDD globally off.
- Browser at a simulated 390 × 844 viewport: two approved cards measured 73 px tall; zero media elements in the list. Opening a card showed one paused player and focused its title. Both clips ended naturally at five seconds and showed their own prompts without starting another video. Back removed the player and focused the original card. A second profile did not inherit the first profile's approvals. Removing Paper Garden left only the other card and no player.
- Browser RED found the grid CSS overrode `hidden`; GREEN confirmed the scoped CSS hides the cards during playback while keeping focus restoration. Independent review confirmed the local boundary; corrected stale fixture count and README/status wording before commit.
- The new Color Shapes fixture is 5,875 bytes (H.264, 320×180, 24 fps, 5 seconds, no audio); Paper Garden is byte-identical to the base. Preview shut down and viewport restored. No real-device, authorization, or production check.
- Rollback: revert this UI unit and the new synthetic fixture together; V1 storage/playback and SQL remain independent.
