---
name: miralu-design
description: 'Trigger: Miralú visual design, styling, child-mode UI, cards, icons, typography, accessibility. Build warm, charming, Montessori-inspired interfaces for children under 6 without overstimulation.'
---
## Activation Contract

Use for visual design, CSS tokens, layout, iconography, covers, and UI polish in Miralú (both adult and child views).

## Hard Rules

- **Warm, calm, low-stimulation palette:** Use natural paper/linen surfaces (`#F7F3EB`, `#FFFDF9`), deep forest/sage (`#2F5D50`), soft sage (`#E8F0EC`), warm honey (`#FBF3E1` / `#E5B567`), soft terracotta (`#D67A5C` / `#FCEEE8`), and muted sky (`#EBF2F6`). Never use neon colors, pure `#000000` glare, dark purple/glowing clichés, or harsh high-saturation palettes.
- **Pre-reader friendly child cards (under age 6):** Every video card in child mode MUST present a clear, calm visual cover (custom illustration or video thumbnail) alongside a large tactile target (`min-height >= 56px`), so young children who do not read yet can recognize each video immediately.
- **Zero overstimulation:** Never add looping animations, bouncing badges, confetti, streaks, points, autoplay, or noisy overlays. Keep hover/press transitions subtle (`<= 180ms`) and honor `@media (prefers-reduced-motion: reduce)`.
- **Clear separation between Adult and Child views:** Adult mode feels like a calm, organized family control tool; child mode feels like a warm, cozy picture-book shelf with minimal text and zero clutter.
- **Zero external font or asset tracking:** Self-host fonts (`@fontsource/nunito`) and bundle icons (`@phosphor-icons/react`, preferring `duotone` weight for warmth) locally. Never load external CDNs or Google Fonts in child or adult views (`MIR-P-006`).
- **Accessibility first (`MIR-P-009`):** Maintain WCAG AA/AAA text contrast, visible keyboard focus rings, concise visible button labels backed by full `aria-label` names (matching visible label prefix), and decorative icons/covers marked `aria-hidden="true"`.

## References

- [Product specification](../../../docs/spec.md)
- [Miralú product skill](../miralu-product/SKILL.md)
