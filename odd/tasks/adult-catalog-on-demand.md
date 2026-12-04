# Adult catalog with previews on demand

Improve mobile approval management for the existing fictional library (parts of MIR-P-004/009/011). Make approval state easy to scan while keeping preview and its offline activity available before approval.

Status: verified and committed on local `test` from `5ba4b97` in the sole checkout. No accounts, dependency or asset changes, real data, external media, extra worktrees, backend, or deployment.

- [x] V3 — Delegated direct: show a compact adult catalog with a truthful per-profile approval summary and per-item status. Render no player by default and at most one paused preview after a deliberate action, with the item's associated activity. Opening, switching, or closing previews never changes approvals. Changing profile or mode stops and clears previews without losing keyboard focus on the profile selector. Keep the child flow and storage boundary unchanged; on a read error do not display a false zero or permit writes.

Forecast: roughly 145–245 authored changed lines. Keep this as one independently verifiable work unit committed to local `test`; no PR or remote.

## Verification

Strict TDD via [AGENTS.md](../../AGENTS.md). Observe focused RED and GREEN; run the existing `npm test`, `npm run typecheck`, and `npm run build` without installing dependencies. In a mobile-width loopback browser, verify zero default adult players, one player when requested, switching/closing and profile reset, approvals per profile, visible focus and no horizontal overflow. Check the child view remains approval-scoped. Browser emulation is not a real device or production permission proof.

## Evidence

- Work-unit commit: `c44b671`. Focused RED for autoplay-free collapsed markup, missing count, and duplicate read-error alerts. GREEN: 20/20 Vitest, typecheck, build and staged diff checks. Native risk medium; RDD globally off.
- Simulated 390 × 844 loopback browser: zero default players and no horizontal overflow; one paused preview and matching activity when opened; switching changed only preview, not approvals; closing returned focus to the same control. Selecting another profile while the clip played removed the preview, retained selector focus, and showed the other profile's separate count. Child still showed only the approved card, and returning to adult mode did not reopen a preview.
- Independent review and browser RED found the close button's accessible name omitted its visible label. Both now share the same action prefix; keyboard open/close and accessible name verified after final build. Preview stopped and viewport restored; no physical-device or backend check.
- Rollback: revert adult preview/count UI and related tests/docs together; child flow, fixtures, approval storage, and SQL are unchanged.
