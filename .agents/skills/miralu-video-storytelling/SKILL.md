---
name: miralu-video-storytelling
description: "Trigger: Miralú video scenes, HTML-to-MP4 animation, storybook backgrounds, Montessori visual storytelling, pacing. Direct calm, lush, illustrated 60-second videos for children under age 6."
license: Apache-2.0
metadata:
  author: "Miralú project"
  version: "1.0"
---

## Activation Contract

Use when designing, illustrating, animating, or exporting original Miralú videos (`video-studio/` + `scripts/render-html-video.mjs`) for children under age 6.

## Hard Rules

- **Slow, predictable pacing (Lillard & Peterson, 2011):**
  - Total clip length: **45–75 seconds** (~1 minute).
  - Scene/beat duration: **15–25 seconds** per beat (2–4 beats per video).
  - Transitions: soft cross-fades (`600–900 ms`) or continuous gentle camera/world motion—never whip-pans, rapid cuts, flashes, or bouncy frantic effects.
- **Lush, tactile storybook visuals (never flat clip-art):**
  - Use **layered depth** (sky gradient → drifting clouds → distant hills → midground foliage/wooden props → foreground focal subject).
  - Prefer warm paper/watercolor textures, soft ambient lighting, and natural botanical/Montessori tones (`#FAF6EE`, `#244F44`, `#DE7E5D`, `#F4CE72`, `#7CA5BE`).
  - Keep **one clear focal point** per beat so a 2–5-year-old's eye knows immediately where to look.
- **Deterministic HTML-to-MP4 rendering:**
  - Every scene HTML file in `video-studio/` MUST expose `window.renderFrame(timeSeconds)` at `1280x720` so `scripts/render-html-video.mjs` can render it deterministically without frame drops.
  - When opened directly in a browser (without `?render=1`), run a smooth `requestAnimationFrame` preview loop so maintainers can inspect and iterate visually.
- **Bridge to offline play (`MIR-P-011`):**
  - End every clip with **5 seconds of calm stillness** and a clear spoken + visual bridge to the video's offline activity prompt.

## Visual Asset Strategy

1. **Painterly static backgrounds:** Generate or craft high-resolution warm watercolor/paper-cut backdrops (`video-studio/backgrounds/`, 1280×720 PNG/WebP) and animate clean foreground elements (seeds, leaves, clouds, wooden shapes, butterflies) on HTML5 Canvas/SVG over them.
2. **Reusable scene library:** Keep shared drawing helpers (clouds, soft rain, paper grain overlay, botanical leaves, gentle easing curves) reusable across episodes.
3. **Export target:** H.264 (`libx264`, `yuv420p`, `-crf 24..26`), AAC audio (`96–128 kbps`), `+faststart` for instant mobile/Chrome seeking, target file size **<= 2.5 MB** per 60-second clip.

## References

- [Montessori pedagogy & media guide](../../../docs/montessori-pedagogy.md)
- [Miralú design skill](../miralu-design/SKILL.md)
- [Miralú voice narration skill](../miralu-voice-narration/SKILL.md)
- [Video studio README](../../../video-studio/README.md)
