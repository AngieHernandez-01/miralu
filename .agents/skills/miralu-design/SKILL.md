---
name: miralu-design
description: 'Trigger: Miralú visual design, styling, child-mode UI, cards, icons, typography, accessibility. Build warm, charming, Montessori-inspired interfaces for children under 6 without overstimulation.'
---
## Activation Contract

Use for visual design, CSS tokens, layout, iconography, covers, and UI polish in Miralú (both adult and child views).

## Hard Rules

- **Warm, editorial storybook craft (low-stimulation, never dull):** Combine calm Montessori tones (`#FAF6EE` warm cream, `#FFFDF9` paper, `#244F44` deep botanical forest, `#E5EFEA` soft sage, `#F6D28B` warm sun honey, `#DF7A57` soft terracotta, `#D9E8F0` muted sky) with genuine visual depth, layered warmth, rich custom illustrations, clear typographic hierarchy, and tactile rounded cards (`20–28px` radius). Never use neon colors, pure `#000000` glare, or harsh high-saturation palettes, and never settle for a flat, clinical wireframe look.
- **Pre-reader friendly child cards (under age 6):** Every video card in child mode MUST present a rich, joyful, calm visual cover (custom illustration or video thumbnail) alongside a large tactile target (`min-height >= 56px`), so young children who do not read yet can recognize each video immediately.
- **Zero overstimulation:** Never add looping animations, bouncing badges, confetti, streaks, points, autoplay, or noisy overlays. Keep hover/press transitions subtle (`<= 180ms`) and honor `@media (prefers-reduced-motion: reduce)`.
- **True separation between Adult and Child spaces:** Adult mode uses a clear, professional app shell (desktop sidebar / mobile bottom navigation: Inicio, Catálogo, Agregar video, Perfiles) with modal previews and guided workflows. Child mode is a completely separate full-viewport picture-book space with zero admin chrome, zero mode-switcher bars, and a discreet parental-exit gate.
- **Zero external font or asset tracking:** Self-host fonts (`@fontsource/nunito`) and bundle icons (`@phosphor-icons/react`, preferring `duotone` weight for warmth) locally. Never load external CDNs or Google Fonts in child or adult views (`MIR-P-006`).
- **No AI/Gemini-style 4-pointed sparkle icons:** Never use `Sparkle`, `Sparkles`, or `✨` anywhere in UI chrome, badges, headings, or celebrations. Prefer warm, natural Montessori icons (`Sun`, `Leaf`, `CheckCircle`, `Heart`) that match Miralú's organic identity.
- **Accessibility first (`MIR-P-009`):** Maintain WCAG AA/AAA text contrast, visible keyboard focus rings, concise visible button labels backed by full `aria-label` names (matching visible label prefix), and decorative icons/covers marked `aria-hidden="true"`.

## References

- [Product specification](../../../docs/spec.md)
- [Miralú product skill](../miralu-product/SKILL.md)
