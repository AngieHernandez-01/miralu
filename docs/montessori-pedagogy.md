# Montessori pedagogy and low-stimulation media guide

> **Status:** Research and design blueprint. This document grounds future Miralú original ~60-second videos and optional Montessori interactive activities in developmental psychology and Montessori sensorial principles. It does not imply that interactive activities or 60-second production videos are implemented yet; enabling interactive activities in child mode requires explicit scope approval in [docs/spec.md](spec.md).

## 1. Developmental psychology and early-media foundations

Miralú targets children under age 6 (with ages 2–5 as the primary interactive/viewing window). Three evidence-based pillars guide both videos and interactive activities:

1. **AAP & WHO guidance (ages 2–5):**
   - Under 18–24 months: avoid digital media except live family video chat.
   - Ages 2–5: prioritize high-quality, slow-paced programming, co-viewing with adults, and zero commercialism/ads, while ensuring screens never displace sleep, physical play, or real-world interaction.
2. **Pacing and executive function (Lillard & Peterson, 2011, *Pediatrics*):**
   - Four-year-olds who watched just 9 minutes of a fast-paced, fantastical cartoon (complete scene changes every ~11 seconds and rapid motion) showed immediate, measurable drops in executive function (self-regulation, working memory, delay of gratification) compared to children who watched slower-paced realistic educational media (scene changes every ~34 seconds) or did free drawing.
   - **Design implication for Miralú:** Avoid rapid cuts, flashing transitions, hyper-saturated visuals, loud jarring sound effects, and addictive engagement loops.
3. **Montessori sensorial pedagogy (ages 2–5):**
   - **Isolation of difficulty:** Introduce **one** attribute at a time (for example, when teaching shapes, keep all shapes the same color so color does not distract; when teaching colors, use identical shapes).
   - **Built-in control of error:** The material itself shows gently whether a piece fits—never a harsh buzzer, red "X", countdown timer, score, streak, or confetti explosion.
   - **Real-world grounding:** Prefer concrete, nature-inspired, predictable physics and everyday concepts (plants, insects, weather, wooden shapes, daily routines) over chaotic fantasy.

---

## 2. Production blueprint for original ~60-second HTML-to-MP4 videos

Original Miralú videos can be authored as deterministic HTML/SVG/Canvas scenes and exported to `.mp4` (H.264 + optional gentle narration/ambient audio), giving Miralú **100% cleared original rights (`MIR-P-008`)** and full control over pacing (`MIR-P-006`).

### Hard pacing and visual rules

| Parameter | Miralú target | Why |
|---|---|---|
| Total duration | 45–75 seconds (~1 minute) | Respects early attention spans and makes ending screen time calm and predictable. |
| Scene length | 15–25 seconds per scene (2–4 scenes total) | Prevents bottom-up cognitive overload observed in fast-cut media. |
| Transitions | Gentle cross-fade (600–900 ms) or stillness | No whip-pans, zooms, flashes, or abrupt cuts. |
| Palette | Warm paper/linen + natural botanical tones | Consistent with [miralu-design](../.agents/skills/miralu-design/SKILL.md); zero neon glare. |
| Contingency | At least 1 calm pause/question per clip | Invites the child to point, name, breathe, or observe rather than stare passively. |
| Ending | 5-second calm stillness → offline activity prompt | Smooth bridge from screen back to physical play; never autoplays another video. |

### Initial 4-video pilot curriculum (Spanish-first)

1. **La semilla que despierta** *(Nature & patience · ~60 s)*
   - *Concept:* Seed in soil → gentle raindrop → green sprout → single blossom opening slowly.
   - *Offline prompt:* "Dibuja una semillita debajo de la tierra y una flor arriba."
2. **Tres formas de madera** *(Geometry · ~60 s)*
   - *Concept:* Isolation of difficulty—one calm terracotta color, exploring circle, triangle, and square rolling/resting on a wooden shelf.
   - *Offline prompt:* "Busca en casa algo redondo como un círculo y algo con puntas como un cuadrado."
3. **Los colores del jardín** *(Color discrimination · ~60 s)*
   - *Concept:* Identical leaf shapes appearing in soft sage, warm honey, and terracotta, gently grouped together.
   - *Offline prompt:* "Junta tres objetos de casa que tengan colores parecidos."
4. **Respira como las nubes** *(Emotional regulation · ~60 s)*
   - *Concept:* Slow-moving paper cloud expanding gently on inhale (3 s) and drifting softly on exhale (3 s) across a calm sky.
   - *Offline prompt:* "Acuéstate un momento y haz tres respiraciones suaves mirando el techo o las nubes."

---

## 3. Blueprint for calm Montessori interactive activities

If approved for scope in [docs/spec.md](spec.md), interactive activities in Miralú must **never** include points, stars, streaks, timers, ads, leaderboards, or failure buzzers. Each activity enforces **isolation of difficulty** and **gentle control of error**:

| # | Activity (Spanish) | Target age | Montessori principle | Interaction & control of error |
|---|---|---|---|---|
| 1 | **Encaje de formas** | 2.5–4.5 | Geometric Cabinet (isolation of shape) | 3–4 wooden shapes in the **same color**. Drag or tap-to-place into matching silhouettes; mismatches gently slide back without sound or penalty. |
| 2 | **Clasificar colores** | 2–4 | Color Tablets Box 1 & 2 (isolation of color) | Identical circles/leaves sorted into 3 calm bowls. Level 2: grade 4 shades of one color from light to dark. |
| 3 | **Ordenar por tamaño** | 3–5 | Cylinder Blocks / Pink Tower (seriation) | 4–5 identical-color blocks ordered from smallest to largest on a wooden shelf; visual alignment shows when order is balanced. |
| 4 | **Rompecabezas de madera** | 3–5 | Botanical / Nature Inset Puzzles | 4-piece large tactile wooden puzzle (leaf, butterfly, sun, flower) with faint cavity outline and generous touch targets (`>= 64px`). |
| 5 | **Lienzo tranquilo** | 2–5 | Free drawing (preserved executive function in Lillard & Peterson) | Warm paper canvas, 6 muted Montessori crayons, wide stroke, soft eraser, and clear button—usable right after any video to draw its prompt. |

## 4. Recommended rollout order

1. **Approve scope update** in [docs/spec.md](spec.md) to allow calm, non-gamified Montessori interactive activities in child mode.
2. **Build the first 2 Montessori activities** with strict TDD and full touch/keyboard accessibility: **Encaje de formas** + **Lienzo tranquilo** (directly complementing video completion).
3. **Build the HTML-to-MP4 video pipeline** (deterministic HTML/SVG scene renderer + `ffmpeg` export) and produce the first real 60-second clip (*La semilla que despierta*) to replace the 3-second synthetic fixtures.
