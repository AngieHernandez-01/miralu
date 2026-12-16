#!/usr/bin/env python3
"""
Synthesizes timestamped warm Spanish narration cues using edge-tts and aligns them
onto a clean 60-second mono WAV timeline with ffmpeg.
"""
import asyncio
import json
import os
import subprocess
import sys
import tempfile
import edge_tts


async def synth_cues(voice: str, rate: str, cues: list[dict], tmpdir: str) -> list[tuple[float, str]]:
    files: list[tuple[float, str]] = []
    for idx, cue in enumerate(cues):
        mp3_path = os.path.join(tmpdir, f"cue-{idx:02d}.mp3")
        cue_rate = cue.get("rate", rate)
        cue_pitch = cue.get("pitch", "+0Hz")
        comm = edge_tts.Communicate(
            cue["text"],
            voice=voice,
            rate=cue_rate,
            pitch=cue_pitch,
        )
        await comm.save(mp3_path)
        files.append((float(cue["start"]), mp3_path))
    return files


def build_timeline(cues_with_files: list[tuple[float, str]], duration: float, output_wav: str) -> None:
    cmd = ["ffmpeg", "-y", "-f", "lavfi", "-t", str(duration), "-i", "anullsrc=r=44100:cl=mono"]
    for _, path in cues_with_files:
        cmd.extend(["-i", path])

    filter_parts = []
    mix_inputs = ["[0:a]"]
    for idx, (start_sec, _) in enumerate(cues_with_files, start=1):
        delay_ms = int(round(start_sec * 1000))
        filter_parts.append(
            f"[{idx}:a]aresample=44100,aformat=channel_layouts=mono,adelay={delay_ms}|{delay_ms}[c{idx}]"
        )
        mix_inputs.append(f"[c{idx}]")

    filter_parts.append(
        f"{''.join(mix_inputs)}amix=inputs={len(mix_inputs)}:duration=first:normalize=0[out]"
    )

    cmd.extend([
        "-filter_complex",
        ";".join(filter_parts),
        "-map",
        "[out]",
        "-ar",
        "44100",
        "-ac",
        "1",
        output_wav,
    ])
    subprocess.run(cmd, check=True)


def main() -> None:
    if len(sys.argv) < 3:
        print("Usage: generate-narration.py <cues.json> <output.wav>", file=sys.stderr)
        sys.exit(1)

    cues_path = sys.argv[1]
    output_wav = sys.argv[2]

    with open(cues_path, "r", encoding="utf-8") as f:
        spec = json.load(f)

    voice = spec.get("voice", "es-CO-SalomeNeural")
    rate = spec.get("rate", "-14%")
    duration = float(spec.get("duration", 60))
    cues = spec["cues"]

    with tempfile.TemporaryDirectory() as tmpdir:
        cues_with_files = asyncio.run(synth_cues(voice, rate, cues, tmpdir))
        build_timeline(cues_with_files, duration, output_wav)
    print(f"Generated narration timeline ({voice}, {rate}) -> {output_wav}")


if __name__ == "__main__":
    main()
