---
name: miralu-product
description: "Trigger: Miralú product, curation, child mode, profile approvals. Keep parent-curated video behavior and child UX within approved scope."
license: Apache-2.0
metadata:
  author: "Miralú project"
  version: "1.0"
---

## Activation Contract

Use for product decisions, child-facing flows, catalog curation, profile approvals, or UX changes in Miralú.

## Hard Rules

- Treat [the product specification](../../../docs/spec.md) as the current scope source; distinguish accepted requirements from assumptions and open decisions.
- Keep adults in control of catalog selection, preview, approval, and removal per child profile. Do not imply that an unreviewed video is approved.
- Child mode shows only the linked profile's approved licensed files. Do not add search, recommendations, external links, autoplay, ads, tracking, analytics, games, or other deferred features without explicit scope approval.
- Describe the safety guarantee as limited to Miralú's in-app experience, never as whole-device filtering or control.
- Each approved video MUST have a brief associated offline activity prompt. The adult can preview it with the video; at playback end, present it without autoplaying another video. A minimal example: “Draw the caterpillar and butterfly before and after.” Do not invent a complex activity editor.
- Default documentation and technical artifacts to English unless explicitly requested otherwise. Spanish-first localization is only proposed and is not enabled without confirmation; no child-facing UI copy exists yet. If confirmed later, use calm, simple, accessible Spanish. Treat age 4–5 as a working assumption, not a settled requirement.
- Prefer calm, predictable flows, large accessible controls, restrained colors, captions when needed, and reduced motion.

## Decision Gates

| If | Then |
|---|---|
| A request changes product scope or audience | Surface the decision and tradeoff to the maintainer before changing the spec. |
| A video source or license is unclear | Keep it out of the approved library; record the missing rights evidence. |
| A flow affects child navigation or discovery | Verify it cannot expose unapproved content or leave the in-app surface. |

## Execution Steps

1. Identify the affected requirement IDs and current evidence.
2. Preserve adult authority and profile-specific approval boundaries.
3. Specify observable acceptance behavior, including denial cases and accessibility where relevant.
4. Update product docs only when authorized; mark assumptions and unresolved decisions explicitly.

## Output Contract

Return the affected requirement IDs, the behavior decision, assumptions/open questions, and any documentation changed. Do not claim implemented or tested behavior from a written proposal.

## References

- [Product specification](../../../docs/spec.md)
- [Media catalog](../../../docs/media-catalog.md)
