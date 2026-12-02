---
name: miralu-verification
description: "Trigger: Miralú authorization, pairing, playback, privacy, verification. Check server-side permissions and report evidence without overstating guarantees."
license: Apache-2.0
metadata:
  author: "Miralú project"
  version: "1.0"
---

## Activation Contract

Use when designing or checking authorization, family/profile isolation, device pairing/revocation, media delivery, privacy, or evidence for Miralú changes.

## Hard Rules

- Read [architecture](../../../docs/architecture.md) and the relevant [acceptance criteria](../../../docs/spec.md) before making security claims.
- Treat browsers and child devices as untrusted. Enforce family, profile, device, approval, and playback rules at the server and database boundaries; UI hiding is not access control.
- Never expose privileged database/storage credentials, signing secrets, pairing codes, or private media objects in client code, logs, URLs, or error responses.
- Pairing codes must be profile-scoped, short-lived, single-use, stored/handled as secrets, and safe against concurrent replay.
- A revoked device must receive no new authorization. Do not promise that revocation recalls a signed URL, terminates every active stream, or deletes bytes already obtained; state the measured residual window.
- Do not collect viewing analytics or unnecessary child data. Avoid child identifiers in telemetry and logs.

## Decision Gates

| Evidence | Report |
|---|---|
| Test or inspect actual server/database enforcement | Permission verified only for the tested path and environment. |
| Only UI behavior was observed | UI behavior observed; authorization remains unverified. |
| Provider, test, or environment unavailable | Unverified, with the exact limitation; never infer success. |

## Execution Steps

1. Map the request to requirement IDs and identify the actor, family, child profile, device, media approval, and operation.
2. Test allowed and denied cases, including unauthenticated, cross-family, wrong-child, unapproved media, expired/replayed pairing, revoked device, and fresh playback after approval removal.
3. Check private storage behavior and the chosen grant TTL, including range requests/seeking and residual access after revocation.
4. Record exact commands/environment, observed result, and untested cases. Do not send real child data or secrets to diagnostics.

## Output Contract

Separate verified observations, failures, untested paths, and assumptions. Name the requirement IDs and authorization layer tested. State playback residual-access limitations plainly.

## References

- [Architecture and trust boundary](../../../docs/architecture.md)
- [Acceptance criteria](../../../docs/spec.md)
- [Privacy and development workflow](../../../docs/development.md)
