#!/usr/bin/env python3
"""
Reusable Montessori Storybook Video Engine for Miralú.
Turns a story.json + folder of 16:9 watercolor illustrations into a calm,
2–5 minute HD MP4 with gentle Ken Burns motion, smooth 1s crossfades,
warm Spanish narration (edge-tts), and ducked pentatonic kalimba + nature ambience.
"""
import asyncio
import json
import math
import os
import random
import struct
import subprocess
import sys
import tempfile
import wave
from pathlib import Path

import edge_tts

SAMPLE_RATE = 44100
FPS = 24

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

PHRASE = [
    (0.0, "C4", 2.8),
    (2.6, "E4", 2.8),
    (5.2, "G4", 3.2),
    (8.6, "A4", 2.8),
    (11.4, "G4", 3.4),
    (15.2, "D4", 2.8),
    (17.8, "G4", 2.8),
    (20.4, "E4", 3.2),
    (23.8, "D4", 3.0),
    (26.8, "C4", 3.6),
]
PHRASE_LEN = 30.5

MOODS = {
    "rain": (0.045, 0.085, 0.14, 130.81, 196.00),
    "meadow": (0.032, 0.055, 0.11, 146.83, 220.00),
    "garden": (0.030, 0.060, 0.12, 130.81, 196.00),
    "sky": (0.038, 0.048, 0.09, 130.81, 196.00),
}


def synth_music(output_path: str, duration: float, mood: str) -> None:
    total_samples = int(SAMPLE_RATE * duration)
    amb_level, lp_alpha, swell_hz, pad_root, pad_fifth = MOODS.get(mood, MOODS["rain"])
    samples = [0.0] * total_samples
    rng = random.Random(42)
    lp1 = 0.0
    lp2 = 0.0

    for i in range(total_samples):
        t = i / SAMPLE_RATE
        fade = min(1.0, t / 3.0) * min(1.0, (duration - t) / 4.5)
        pad = 0.028 * math.sin(2 * math.pi * pad_root * t) + 0.019 * math.sin(
            2 * math.pi * pad_fifth * t
        )
        white = rng.uniform(-1.0, 1.0)
        lp1 += lp_alpha * (white - lp1)
        lp2 += (lp_alpha * 0.75) * (lp1 - lp2)
        swell = 0.72 + 0.28 * math.sin(2 * math.pi * swell_hz * t)
        samples[i] += (pad + lp2 * amb_level * swell) * fade

    offset = 1.0
    while offset < duration - 4.0:
        for rel_t, note_name, dur in PHRASE:
            start_t = offset + rel_t
            if start_t >= duration - 3.5:
                break
            freq = NOTES[note_name]
            start_i = int(start_t * SAMPLE_RATE)
            end_i = min(total_samples, int((start_t + dur) * SAMPLE_RATE))
            for i in range(start_i, end_i):
                lt = (i - start_i) / SAMPLE_RATE
                attack = min(1.0, lt / 0.045)
                decay = math.exp(-lt * 1.45)
                tone = (
                    0.78 * math.sin(2 * math.pi * freq * lt)
                    + 0.16 * math.sin(2 * math.pi * freq * 2.0 * lt) * math.exp(-lt * 3.2)
                    + 0.06 * math.sin(2 * math.pi * freq * 3.0 * lt) * math.exp(-lt * 6.0)
                )
                samples[i] += 0.13 * attack * decay * tone
        offset += PHRASE_LEN

    with wave.open(output_path, "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        frames = bytearray()
        for s in samples:
            clamped = max(-0.95, min(0.95, s))
            frames.extend(struct.pack("<h", int(clamped * 32767)))
        wf.writeframes(frames)


async def synth_narration_cues(voice: str, base_rate: str, cues: list[dict], tmpdir: str) -> list[tuple[float, str]]:
    out = []
    for idx, cue in enumerate(cues):
        mp3_path = os.path.join(tmpdir, f"cue-{idx:02d}.mp3")
        rate = cue.get("rate", base_rate)
        pitch = cue.get("pitch", "+0Hz")
        comm = edge_tts.Communicate(cue["text"], voice=voice, rate=rate, pitch=pitch)
        await comm.save(mp3_path)
        out.append((cue["abs_start"], mp3_path))
    return out


def zoompan_filter(motion: str, frames: int) -> str:
    # Gentle, low-stimulation Ken Burns motion over 1280x720 at 24fps
    if motion == "zoom-out":
        z_expr = f"1.07-0.07*(on/{frames})"
        x_expr = "iw/2-(iw/zoom/2)"
        y_expr = "ih/2-(ih/zoom/2)"
    elif motion == "pan-right":
        z_expr = "1.06"
        x_expr = f"(iw-iw/zoom)*(on/{frames})"
        y_expr = "ih/2-(ih/zoom/2)"
    elif motion == "pan-left":
        z_expr = "1.06"
        x_expr = f"(iw-iw/zoom)*(1-on/{frames})"
        y_expr = "ih/2-(ih/zoom/2)"
    else:  # zoom-in
        z_expr = f"1.0+0.07*(on/{frames})"
        x_expr = "iw/2-(iw/zoom/2)"
        y_expr = "ih/2-(ih/zoom/2)"
    return (
        f"scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,"
        f"zoompan=z='{z_expr}':x='{x_expr}':y='{y_expr}':d={frames}:s=1280x720:fps={FPS},"
        f"format=yuv420p,setsar=1"
    )


def main() -> None:
    story_path = Path(sys.argv[1]).resolve()
    output_mp4 = Path(sys.argv[2]).resolve()
    story_dir = story_path.parent
    story = json.loads(story_path.read_text(encoding="utf-8"))

    pages = story["pages"]
    xfade = float(story.get("crossfadeSeconds", 1.0))
    voice = story.get("voice", "es-CO-SalomeNeural")
    base_rate = story.get("rate", "-15%")
    mood = story.get("mood", "rain")

    # Compute absolute start times for each page and cue
    page_starts = []
    cur = 0.0
    for idx, page in enumerate(pages):
        page_starts.append(cur)
        cur += float(page["duration"]) - (xfade if idx < len(pages) - 1 else 0.0)
    total_duration = cur + 0.5

    all_cues = []
    for p_start, page in zip(page_starts, pages):
        for cue in page.get("cues", []):
            all_cues.append({**cue, "abs_start": p_start + float(cue["start"])})

    print(f"Story: {story['title']} ({len(pages)} pages, {total_duration:.1f}s, {len(all_cues)} cues)")

    with tempfile.TemporaryDirectory() as tmpdir:
        music_wav = os.path.join(tmpdir, "music.wav")
        narration_wav = os.path.join(tmpdir, "narration.wav")
        mixed_wav = os.path.join(tmpdir, "mixed.wav")

        print("1/4 Synthesizing calm pentatonic + nature ambience...")
        synth_music(music_wav, total_duration, mood)

        print(f"2/4 Synthesizing {len(all_cues)} Spanish narration cues ({voice})...")
        cue_files = asyncio.run(synth_narration_cues(voice, base_rate, all_cues, tmpdir))

        # Mix all cues onto a silent timeline
        nar_cmd = ["ffmpeg", "-y", "-f", "lavfi", "-t", f"{total_duration:.2f}", "-i", "anullsrc=r=44100:cl=mono"]
        filters = []
        mix_inputs = ["[0:a]"]
        for i, (start_s, mp3_path) in enumerate(cue_files, start=1):
            nar_cmd.extend(["-i", mp3_path])
            delay_ms = int(start_s * 1000)
            filters.append(f"[{i}:a]adelay={delay_ms}|{delay_ms}[c{i}]")
            mix_inputs.append(f"[c{i}]")
        filters.append(f"{''.join(mix_inputs)}amix=inputs={len(mix_inputs)}:duration=first:normalize=0[out]")
        nar_cmd.extend(["-filter_complex", ";".join(filters), "-map", "[out]", "-ar", "44100", "-ac", "1", narration_wav])
        subprocess.run(nar_cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

        print("3/4 Mixing narration with sidechain-ducked music...")
        subprocess.run(
            [
                "ffmpeg", "-y",
                "-i", narration_wav,
                "-i", music_wav,
                "-filter_complex",
                "[0:a]highpass=f=80,loudnorm=I=-14:TP=-1.5,asplit=2[v1][v2];"
                "[1:a]volume=0.42[m];"
                "[m][v1]sidechaincompress=threshold=0.025:ratio=4:attack=80:release=450[ducked];"
                "[v2][ducked]amix=inputs=2:duration=first:normalize=0[aout]",
                "-map", "[aout]", "-ar", "44100", "-ac", "1", mixed_wav,
            ],
            check=True,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )

        print("4/4 Rendering HD Ken Burns storybook with smooth crossfades...")
        vid_cmd = ["ffmpeg", "-y"]
        v_filters = []
        for idx, page in enumerate(pages):
            img_path = str((story_dir / page["image"]).resolve())
            dur = float(page["duration"])
            frames = int(round(dur * FPS))
            vid_cmd.extend(["-loop", "1", "-t", f"{dur:.2f}", "-i", img_path])
            v_filters.append(f"[{idx}:v]{zoompan_filter(page.get('motion', 'zoom-in'), frames)}[v{idx}]")

        # Chain smooth xfade transitions
        last_label = "v0"
        running_offset = float(pages[0]["duration"]) - xfade
        for idx in range(1, len(pages)):
            out_label = f"xf{idx}"
            v_filters.append(
                f"[{last_label}][v{idx}]xfade=transition=fade:duration={xfade:.2f}:offset={running_offset:.2f}[{out_label}]"
            )
            last_label = out_label
            if idx < len(pages) - 1:
                running_offset += float(pages[idx]["duration"]) - xfade

        # Soft 1.2s fade in and 2.0s fade out at video ends
        fade_out_start = max(0.0, total_duration - 2.2)
        v_filters.append(f"[{last_label}]fade=t=in:st=0:d=1.2,fade=t=out:st={fade_out_start:.2f}:d=2.0[vout]")

        vid_cmd.extend(["-i", mixed_wav])
        audio_input_idx = len(pages)
        output_mp4.parent.mkdir(parents=True, exist_ok=True)
        vid_cmd.extend([
            "-filter_complex", ";".join(v_filters),
            "-map", "[vout]",
            "-map", f"{audio_input_idx}:a",
            "-c:v", "libx264",
            "-pix_fmt", "yuv420p",
            "-crf", "25",
            "-preset", "medium",
            "-c:a", "aac",
            "-b:a", "128k",
            "-movflags", "+faststart",
            "-shortest",
            str(output_mp4),
        ])
        subprocess.run(vid_cmd, check=True)
        size_kb = output_mp4.stat().st_size / 1024
        print(f"Done! {output_mp4} ({size_kb:.1f} KB)")


if __name__ == "__main__":
    main()
