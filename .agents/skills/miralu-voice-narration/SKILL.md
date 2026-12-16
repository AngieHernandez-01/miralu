---
name: miralu-voice-narration
description: "Trigger: Miralú narration, Spanish TTS voices, children's storytelling audio, voiceover pacing, ffmpeg voice mixing. Select warm Spanish narrator voices and direct calm voiceovers for pre-readers under age 6."
license: Apache-2.0
metadata:
  author: "Miralú project"
  version: "1.0"
---

## Activation Contract

Use when writing scripts, selecting Spanish narrator voices/TTS engines, synthesizing voiceovers, or mixing narration into Miralú original videos for children under age 6 (pre-readers).

## Hard Rules

- **Pre-reader first:** Never rely on on-screen text alone. Every story beat in a Miralú video MUST be spoken aloud by a warm, unhurried Spanish narrator so children ages 2–5 who cannot read yet can follow naturally.
- **Warm, unhurried prosody:**
  - Target speaking rate: **85–90%** of normal adult speed (`-12%` to `-15%` rate).
  - **Isolate questions as standalone cues:** Never combine a declarative statement and a question in the same TTS call (neural TTS flattens the interrogative contour). Synthesize each Spanish question (`¿...?`) as its own cue with a gentle pitch lift (`pitch: "+4Hz"`, `rate: "-10%"`) so the upward inflection sounds natural and inviting.
  - Insert **1.5–2.5 seconds of calm silence** after every question or visual reveal (contingency pause) so the child can point, answer, or breathe.
  - Avoid theatrical shouting, cartoon squeaks, rapid-fire energy, or robotic monotone. Aim for a *Mister Rogers* / cozy bedtime storyteller tone.
- **Audio mix hierarchy (`ffmpeg`):**
  - Narrator voice target: `-14 LUFS` (clear, centered mono/stereo, gentle high-pass at `80 Hz`).
  - Background music target: `-28 LUFS` (quiet warmth), with automatic ducking (`sidechaincompress`) whenever the narrator speaks.
- **License and consent:** Only use voices whose terms allow your intended distribution (free/open-source local models, cleared commercial TTS plans, or consented human recordings). Never clone a real person's voice without explicit written consent.

## Recommended Spanish Narrator Voices & Tools

| Tier | Engine / Tool | Recommended Spanish Voices | Notes |
|---|---|---|---|
| **Fast / Free Neural** | `edge-tts` (Python CLI) | `es-CO-SalomeNeural` (Colombian, very warm), `es-MX-DaliaNeural` (Mexican, gentle), `es-ES-ElviraNeural` (Spain, clear), `es-AR-ElenaNeural` (Argentine, soft) | Great for rapid prototyping with `--rate=-14%`; requires network and Microsoft Edge TTS service. Verify terms before commercial distribution. |
| **100% Offline / Open Source** | **Piper TTS** | `es_MX-ald-medium`, `es_ES-sharvard-medium` | Runs fully locally with zero network/API keys and permissive open-source licenses. |
| **Studio / Production Cloud** | **Gemini Speech / ElevenLabs / OpenAI TTS** | Warm female/male Spanish storyteller voices at `0.85x` speed | Highest emotional warmth and natural breathing for final published catalog videos. |
| **Human Voice** | Parent / Educator recording | Natural home/studio mic + `ffmpeg` noise-gate & `-14 LUFS` normalization | Gold standard for authenticity and zero licensing ambiguity. |

## Script & Cue Format

Structure every 60-second narration script as timestamped cues so narration aligns cleanly with `window.renderFrame(t)`:

```json
[
  { "start": 1.0, "text": "La semilla que despierta." },
  { "start": 7.0, "text": "Debajo de la tierra tibia, descansa una pequeña semilla." },
  { "start": 17.0, "text": "Cae la lluvia suave... y la semilla bebe despacito." },
  { "start": 31.5, "text": "Sale el sol tibio. ¿Ves sus dos hojitas verdes?" },
  { "start": 46.0, "text": "Con calma y paciencia, la flor despierta." },
  { "start": 54.0, "text": "Ahora tú: dibuja una semillita y su flor." }
]
```

## ffmpeg Voice + Music Ducking Recipe

```bash
ffmpeg -y -i video.mp4 -i narration.wav -i music.wav \
  -filter_complex "[1:a]highpass=f=80,loudnorm=I=-14:TP=-1.5,asplit=2[v1][v2]; \
                   [2:a]volume=0.45[m]; \
                   [m][v1]sidechaincompress=threshold=0.025:ratio=4:attack=80:release=450[ducked]; \
                   [v2][ducked]amix=inputs=2:duration=first:normalize=0[aout]" \
  -map 0:v -map "[aout]" -c:v copy -c:a aac -b:a 128k -movflags +faststart final.mp4
```

## References

- [Montessori pedagogy & media guide](../../../docs/montessori-pedagogy.md)
- [Miralú video storytelling skill](../miralu-video-storytelling/SKILL.md)
- [Miralú calm music skill](../miralu-calm-music/SKILL.md)
