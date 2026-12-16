# Miralú Video Studio

Creative production workspace for Miralú's original, low-stimulation, 60-second Montessori videos (100% cleared original rights).

## Studio skills (auto-loaded by agents)

| Skill | Purpose | Path |
|---|---|---|
| `miralu-voice-narration` | Spanish narrator voices (for pre-readers), TTS tools, prosody, and `ffmpeg` ducking | [SKILL.md](../.agents/skills/miralu-voice-narration/SKILL.md) |
| `miralu-video-storytelling` | Slow pacing, layered storybook art, backgrounds, and HTML-to-MP4 export standards | [SKILL.md](../.agents/skills/miralu-video-storytelling/SKILL.md) |
| `miralu-calm-music` | Pentatonic lullabies, acoustic timbres, and low-stimulation audio mixing | [SKILL.md](../.agents/skills/miralu-calm-music/SKILL.md) |

## Folder structure

- `video-studio/*.html` — Self-contained 1280×720 HTML5 storybook scenes exposing `window.renderFrame(t)` (open directly in any browser for live preview).
- `video-studio/backgrounds/` — Planned painterly watercolor/paper-cut backdrops (`1280x720`).
- `video-studio/audio/` — Planned Spanish narration `.wav` cues and acoustic background tracks.
- `scripts/render-html-video.mjs` — Deterministic headless Chromium + `ffmpeg` HTML-to-MP4 renderer.
- `scripts/generate-calm-audio.py` — Pure-Python calm pentatonic audio synthesizer.

## Render a video to MP4

```bash
node scripts/render-html-video.mjs \
  video-studio/la-semilla-que-despierta.html \
  src/assets/la-semilla-que-despierta.mp4
```

## Planned next studio upgrades

1. **Add Spanish narration to `La semilla que despierta`** using `edge-tts` (`es-CO-SalomeNeural` / `es-MX-DaliaNeural` at `-14%` speed) or offline `Piper TTS`, mixed with automatic `ffmpeg` music ducking (`-14 LUFS` voice over `-28 LUFS` kalimba).
2. **Painterly watercolor backgrounds** layered behind animated foreground subjects for richer picture-book depth.
3. **Episodes 2–4** from [docs/montessori-pedagogy.md](../docs/montessori-pedagogy.md): *Tres formas de madera*, *Los colores del jardín*, and *Respira como las nubes*.
