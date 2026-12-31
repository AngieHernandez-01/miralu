---
name: miralu-voice-narration
description: "Trigger: Miralú narration, Spanish TTS voices, children's storytelling audio, voiceover pacing, ffmpeg voice mixing. Select warm Spanish narrator voices and direct calm voiceovers for pre-readers under age 6."
license: Apache-2.0
metadata:
  author: "Miralú project"
  version: "2.0"
---

## Activation Contract

Use when writing scripts, synthesizing Spanish voiceovers, or mixing narration into Miralú original videos for children under age 6 (pre-readers).

## Official Miralú Voice Standard (Qwen3-TTS 1.7B)

Miralú uses a **single consistent Colombian storyteller voice** across its entire video catalog, powered locally by **Qwen3-TTS 1.7B** (`VoiceDesign` -> fixed anchor -> `Base` voice clone):

- **Runtime environment (external to repo):**
  - Python + PyTorch CUDA + `qwen-tts`: `/home/angie/IA/herramientas/miniforge3/envs/miralu-qwen3-tts/bin/python` (override via `MIRALU_TTS_PYTHON`).
- **Approved fixed anchor voice (do NOT regenerate unless explicitly requested):**
  - Reference audio: `~/.cache/miralu-voice/miralu_narrator_co_ref.wav` (override via `MIRALU_VOICE_REF`).
  - Reference transcript: `~/.cache/miralu-voice/miralu_narrator_co_ref.txt`.
  - Original `Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign` prompt (for documentation / recovery only):
    `"Mujer colombiana de 34 años con acento colombiano suave y natural. Voz cálida, dulce y reconfortante de cuentacuentos infantil tranquilo, ritmo pausado, articulación clara y serena, tono suave sin exageraciones."`
- **Synthesis workflow:**
  1. Load `Qwen/Qwen3-TTS-12Hz-1.7B-Base` once on `cuda:0` (`dtype=torch.bfloat16`).
  2. Lock the anchor prompt once with `create_voice_clone_prompt(ref_audio=..., ref_text=...)`.
  3. Generate each cue with `generate_voice_clone(text=..., language="Spanish", voice_clone_prompt=voice_prompt)` and apply `ffmpeg` `atempo=0.92,aresample=44100` (calm ~88–92% storytelling pace).
  4. Scripts `scripts/generate-narration.py`, `scripts/render-storybook-video.py`, and `scripts/render-html-video.mjs` use this standard by default (and auto-generate the anchor once via `VoiceDesign` if the cache file is missing on a new machine).

## Hard Rules

- **Pre-reader first:** Never rely on on-screen text alone. Every story beat in a Miralú video MUST be spoken aloud by our warm, unhurried Spanish narrator so children ages 2–5 who cannot read yet can follow naturally.
- **Warm, unhurried prosody:**
  - Target speaking rate: **88–92%** of normal adult speed (`atempo=0.92` on Qwen3-TTS output).
  - **Isolate questions as standalone cues:** Never combine a declarative statement and a question in the same TTS call (neural TTS flattens the interrogative contour). Synthesize each Spanish question (`¿...?`) as its own cue so the upward inflection sounds natural and inviting.
  - Insert **1.5–2.5 seconds of calm silence** after every question or visual reveal (contingency pause) so the child can point, answer, or breathe.
  - Avoid theatrical shouting, cartoon squeaks, rapid-fire energy, or robotic monotone. Aim for a *Mister Rogers* / cozy bedtime storyteller tone.
- **Audio mix hierarchy (`ffmpeg`):**
  - Narrator voice target: `-14 LUFS` (`TP=-1.5`, `LRA=11`, centered mono `44100 Hz`, gentle high-pass at `80 Hz`).
  - Background music target: `-28 LUFS` (`TP=-2.0`, `LRA=11`), with automatic ducking (`sidechaincompress`) whenever the narrator speaks.
- **License, weights, and consent:** Never commit model weights, virtual environments, or temporary `.wav` files into the repository. Never clone a real person's voice without explicit written consent (Miralú's anchor voice is synthetically designed via `VoiceDesign`).

## Spanish Narrator Engines Reference

| Tier | Engine / Tool | Voice / Configuration | Notes |
|---|---|---|---|
| **Official Default (100% Local / GPU)** | **Qwen3-TTS 1.7B** (`Qwen/Qwen3-TTS-12Hz-1.7B-Base`) | Fixed Colombian anchor `~/.cache/miralu-voice/miralu_narrator_co_ref.wav` + `atempo=0.92` | Production standard for all Miralú original videos and storybooks. Offline, consistent identity across all episodes, natural Colombian warmth. |
| **Lightweight CPU Offline** | **Piper TTS** | `es_MX-ald-medium`, `es_ES-sharvard-medium` | Runs locally on CPU with zero GPU/network requirements when CUDA is unavailable. |
| **Human Voice** | Parent / Educator recording | Natural home/studio mic + `ffmpeg` noise-gate & `-14 LUFS` normalization | Gold standard for authenticity and zero licensing ambiguity. |
| **Historical / Legacy Fallback** | `edge-tts` (Python CLI) | `es-CO-SalomeNeural` (`--rate=-14%`) | Previous prototyping engine (superseded by Qwen3-TTS 1.7B). Requires network and Microsoft Edge TTS service; verify terms before commercial use. |

## Script & Cue Format

Structure every 60-second narration script as timestamped cues so narration aligns cleanly with `window.renderFrame(t)`:

```json
{
  "duration": 60,
  "tempo": 0.92,
  "cues": [
    { "start": 1.0, "text": "La semilla que despierta." },
    { "start": 7.0, "text": "Debajo de la tierra tibia, descansa una pequeña semilla." },
    { "start": 17.0, "text": "Cae la lluvia suave... y la semilla bebe despacito." },
    { "start": 31.5, "text": "Sale el sol tibio." },
    { "start": 35.0, "text": "¿Ves sus dos hojitas verdes?" },
    { "start": 46.0, "text": "Con calma y paciencia, la flor despierta." },
    { "start": 54.0, "text": "Ahora tú: dibuja una semillita y su flor." }
  ]
}
```

## ffmpeg Voice + Music Ducking Recipe

```bash
ffmpeg -y -i video.mp4 -i narration.wav -i music.wav \
  -filter_complex "[1:a]highpass=f=80,loudnorm=I=-14:TP=-1.5:LRA=11,asplit=2[v1][v2]; \
                   [2:a]loudnorm=I=-28:TP=-2.0:LRA=11[m]; \
                   [m][v1]sidechaincompress=threshold=0.025:ratio=4:attack=80:release=450[ducked]; \
                   [v2][ducked]amix=inputs=2:duration=first:normalize=0[aout]" \
  -map 0:v:0 -map "[aout]" -c:v copy -c:a aac -ar 44100 -ac 1 -b:a 128k -movflags +faststart -shortest final.mp4
```

## References

- [Montessori pedagogy & media guide](../../../docs/montessori-pedagogy.md)
- [Miralú video storytelling skill](../miralu-video-storytelling/SKILL.md)
- [Miralú calm music skill](../miralu-calm-music/SKILL.md)
