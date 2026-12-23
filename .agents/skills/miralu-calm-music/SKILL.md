---
name: miralu-calm-music
description: "Trigger: Miralú background music, lullaby audio, calm sound design, kalimba, felt piano, ambient rain, fluidsynth, ffmpeg audio. Compose and mix low-stimulation acoustic soundscapes for young children."
license: Apache-2.0
metadata:
  author: "Miralú project"
  version: "1.0"
---

## Activation Contract

Use when composing, synthesizing, selecting, or mixing background music and gentle sound effects for Miralú videos or calm transitions.

## Hard Rules

- **Harmonic simplicity & warmth:**
  - Prefer **major pentatonic scales** (C major: `C, D, E, G, A`; G major: `G, A, B, D, E`)—zero dissonant tension, always resolving gently.
  - Slow tempo: **60–76 BPM** (resting heart-rate range), sparse notes with generous air between phrases.
- **Acoustic, organic timbres only:**
  - Approved palette: **kalimba**, **wooden marimba**, **felt piano**, **soft harp**, **acoustic guitar fingerpicking**, **subtle celesta**, and ultra-soft nature beds (gentle rain, distant breeze).
  - Forbidden: piercing synth leads, harsh brass/horns, cartoon boings/honks, loud snare drums, failure buzzers, or sudden volume spikes.
- **Subtlety beneath narration:**
  - Music is an emotional cushion, never the star over the narrator. Keep music around `-28 LUFS` when paired with narration, with smooth 3-second fade-in and 4-second fade-out.
- **Rights & provenance (`MIR-P-008`):**
  - Prefer original synthesized tracks (`scripts/generate-calm-audio.py` or `fluidsynth` + CC0 SoundFonts) or explicitly documented `CC0` / cleared recordings. Record provenance for every external audio file.

## Local Production Tools

1. **Pure Python synthesis (`scripts/generate-calm-audio.py`):** Zero dependencies; great for warm kalimba/bell melodies and soft ambient drones.
2. **FluidSynth (`/usr/bin/fluidsynth`):** Renders MIDI compositions through warm acoustic piano/harp/marimba SoundFonts directly to `.wav` offline.
3. **FFmpeg filtering:** Gentle low-pass filter (`lowpass=f=4500`) to remove brittle high frequencies, soft reverb/fade (`afade=t=in:d=3,afade=t=out:st=56:d=4`), and sidechain ducking under narration.

## References

- [Miralú voice narration skill](../miralu-voice-narration/SKILL.md)
- [Miralú video storytelling skill](../miralu-video-storytelling/SKILL.md)
- [Montessori pedagogy & media guide](../../../docs/montessori-pedagogy.md)
