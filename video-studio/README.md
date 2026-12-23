# Miralú Video Studio

Creative production workspace for Miralú's original, low-stimulation, 60-second Montessori videos (100% cleared original rights).

## Studio skills (auto-loaded by agents)

| Skill | Purpose | Path |
|---|---|---|
| `miralu-voice-narration` | Spanish narrator voices (for pre-readers), TTS tools, prosody, and `ffmpeg` ducking | [SKILL.md](../.agents/skills/miralu-voice-narration/SKILL.md) |
| `miralu-video-storytelling` | Slow pacing, layered storybook art, backgrounds, and HTML-to-MP4 export standards | [SKILL.md](../.agents/skills/miralu-video-storytelling/SKILL.md) |
| `miralu-calm-music` | Pentatonic lullabies, acoustic timbres, and low-stimulation audio mixing | [SKILL.md](../.agents/skills/miralu-calm-music/SKILL.md) |

## Folder structure

- `video-studio/*.html` — Self-contained 1280×720 HTML5 storybook scenes exposing `window.renderFrame(t)` and `window.__miraluReady` (open directly in any browser for live preview).
- `video-studio/backgrounds/` — Painterly watercolor storybook backdrops (`1280×720` JPEG) layered behind animated foreground subjects.
- `video-studio/scripts/` — Timestamped Spanish narration JSON cue files (`es-CO-SalomeNeural`, `-14%` base rate, isolated question intonation).
- `scripts/render-html-video.mjs` — Deterministic headless Chromium + `ffmpeg` HTML-to-MP4 renderer with sidechain music ducking.
- `scripts/generate-calm-audio.py` — Pure-Python calm pentatonic kalimba + soft natural ambience synthesizer (`rain`, `meadow`, `room`, `garden`, `sky`).
- `scripts/generate-narration.py` — `edge-tts` + `ffmpeg` narration timeline builder.

## Render a video to MP4

```bash
node scripts/render-html-video.mjs \
  video-studio/la-semilla-que-despierta.html \
  src/assets/la-semilla-que-despierta.mp4 \
  video-studio/scripts/la-semilla-que-despierta.json \
  rain
```

Available ambient moods (5th argument): `rain`, `meadow`, `room`, `garden`, `sky`.
