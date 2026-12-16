#!/usr/bin/env python3
"""
Synthesizes a soft, warm, low-stimulation pentatonic lullaby/kalimba WAV track (60s)
for Miralú original videos using only the Python standard library.
"""
import math
import struct
import sys
import wave

SAMPLE_RATE = 44100
DURATION = 60.0
TOTAL_SAMPLES = int(SAMPLE_RATE * DURATION)

# Calm C-major pentatonic frequencies (Hz)
NOTES = {
    "C4": 261.63,
    "D4": 293.66,
    "E4": 329.63,
    "G4": 392.00,
    "A4": 440.00,
    "C5": 523.25,
    "D5": 587.33,
    "E5": 659.25,
}

# Gentle, sparse kalimba-like phrase every ~2.5 seconds
MELODY = [
    (1.0, "C4", 2.8),
    (3.5, "E4", 2.8),
    (6.0, "G4", 3.2),
    (9.5, "A4", 2.8),
    (12.2, "G4", 3.4),
    (16.0, "D4", 2.8),
    (18.5, "G4", 2.8),
    (21.0, "E4", 3.2),
    (24.5, "D4", 3.0),
    (27.5, "C4", 3.5),
    (31.5, "E4", 2.8),
    (34.0, "G4", 2.8),
    (36.5, "C5", 3.4),
    (40.0, "A4", 2.8),
    (42.5, "G4", 3.4),
    (46.0, "C5", 3.0),
    (48.5, "D5", 2.8),
    (51.0, "E5", 3.4),
    (54.5, "C5", 4.0),
]


def main(output_path: str) -> None:
    samples = [0.0] * TOTAL_SAMPLES

    # Very soft warm pad drone on C3 + G3
    for i in range(TOTAL_SAMPLES):
        t = i / SAMPLE_RATE
        fade = min(1.0, t / 3.0) * min(1.0, (DURATION - t) / 4.0)
        pad = 0.032 * math.sin(2 * math.pi * 130.81 * t) + 0.022 * math.sin(2 * math.pi * 196.00 * t)
        samples[i] += pad * fade

    # Gentle plucked kalimba notes
    for start_t, note_name, dur in MELODY:
        freq = NOTES[note_name]
        start_i = int(start_t * SAMPLE_RATE)
        end_i = min(TOTAL_SAMPLES, int((start_t + dur) * SAMPLE_RATE))
        for i in range(start_i, end_i):
            lt = (i - start_i) / SAMPLE_RATE
            attack = min(1.0, lt / 0.04)
            decay = math.exp(-lt * 1.45)
            tone = (
                0.78 * math.sin(2 * math.pi * freq * lt)
                + 0.18 * math.sin(2 * math.pi * freq * 2.0 * lt) * math.exp(-lt * 3.0)
            )
            samples[i] += 0.14 * attack * decay * tone

    with wave.open(output_path, "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        frames = bytearray()
        for s in samples:
            clamped = max(-0.95, min(0.95, s))
            frames.extend(struct.pack("<h", int(clamped * 32767)))
        wf.writeframes(frames)


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "/tmp/miralu-calm.wav"
    main(out)
