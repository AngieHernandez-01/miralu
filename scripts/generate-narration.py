#!/usr/bin/env python3
"""
Synthesizes timestamped warm Spanish narration cues using Qwen3-TTS-12Hz-1.7B-Base
cloned from Miralú's fixed Colombian anchor voice, and aligns them onto a clean
mono 44.1 kHz WAV timeline with ffmpeg.
"""
import importlib.util
import json
import os
import subprocess
import sys
import tempfile
from pathlib import Path

DEFAULT_TTS_PYTHON = Path("/home/angie/IA/herramientas/miniforge3/envs/miralu-qwen3-tts/bin/python")
DEFAULT_VOICE_REF = Path.home() / ".cache" / "miralu-voice" / "miralu_narrator_co_ref.wav"
DEFAULT_VOICE_DESIGN_PROMPT = (
    "Mujer colombiana de 34 años con acento colombiano suave y natural. "
    "Voz cálida, dulce y reconfortante de cuentacuentos infantil tranquilo, "
    "ritmo pausado, articulación clara y serena, tono suave sin exageraciones."
)
DEFAULT_VOICE_REF_TEXT = (
    "Había una vez en un jardín tranquilo, una pequeña semilla que descansaba "
    "debajo de la tierra tibia, esperando despacito la lluvia y el sol."
)
DEFAULT_ATEMPO = 0.92


def resolve_tts_python() -> Path | None:
    env_py = os.environ.get("MIRALU_TTS_PYTHON")
    if env_py:
        candidate = Path(env_py)
        if candidate.exists():
            return candidate
    if DEFAULT_TTS_PYTHON.exists():
        return DEFAULT_TTS_PYTHON
    return None


def ensure_tts_runtime() -> None:
    """Re-exec with the configured Qwen3-TTS Python interpreter if qwen_tts is unavailable."""
    if importlib.util.find_spec("qwen_tts") is not None:
        return
    if os.environ.get("MIRALU_TTS_REEXEC") == "1":
        return
    target = resolve_tts_python()
    if target is not None and target.resolve() != Path(sys.executable).resolve():
        env = os.environ.copy()
        env["MIRALU_TTS_REEXEC"] = "1"
        os.execve(str(target), [str(target), *sys.argv], env)


def resolve_anchor_paths(ref_audio: Path | str | None = None) -> tuple[Path, Path]:
    audio_path = Path(ref_audio or os.environ.get("MIRALU_VOICE_REF") or DEFAULT_VOICE_REF).expanduser()
    text_path = audio_path.with_suffix(".txt")
    return audio_path, text_path


def ensure_anchor_voice(
    ref_audio: Path | str | None = None,
    device_map: str | None = None,
) -> tuple[Path, str]:
    """Ensure Miralú's single approved Colombian anchor voice exists; design it once if missing."""
    audio_path, text_path = resolve_anchor_paths(ref_audio)
    if audio_path.exists() and text_path.exists():
        return audio_path, text_path.read_text(encoding="utf-8").strip()

    import soundfile as sf
    import torch
    from qwen_tts import Qwen3TTSModel

    device = device_map or ("cuda:0" if torch.cuda.is_available() else "cpu")
    dtype = torch.bfloat16 if device.startswith("cuda") else torch.float32

    print(
        f"Anchor voice not found at {audio_path}. Generating once with Qwen3-TTS-12Hz-1.7B-VoiceDesign...",
        flush=True,
    )
    design_model = Qwen3TTSModel.from_pretrained(
        "Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        device_map=device,
        dtype=dtype,
    )
    wavs, sr = design_model.generate_voice_design(
        text=DEFAULT_VOICE_REF_TEXT,
        language="Spanish",
        instruct=DEFAULT_VOICE_DESIGN_PROMPT,
    )
    audio_path.parent.mkdir(parents=True, exist_ok=True)
    sf.write(str(audio_path), wavs[0], sr)
    text_path.write_text(DEFAULT_VOICE_REF_TEXT + "\n", encoding="utf-8")
    del design_model
    if torch.cuda.is_available():
        torch.cuda.empty_cache()
    return audio_path, DEFAULT_VOICE_REF_TEXT


def load_qwen_voice_cloner(ref_audio: Path | str | None = None):
    import torch
    from qwen_tts import Qwen3TTSModel

    device = "cuda:0" if torch.cuda.is_available() else "cpu"
    dtype = torch.bfloat16 if device.startswith("cuda") else torch.float32
    audio_path, ref_text = ensure_anchor_voice(ref_audio=ref_audio, device_map=device)

    model = Qwen3TTSModel.from_pretrained(
        "Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        device_map=device,
        dtype=dtype,
    )
    voice_prompt = model.create_voice_clone_prompt(
        ref_audio=str(audio_path),
        ref_text=ref_text,
    )
    return model, voice_prompt


def synth_cues(
    cues: list[dict],
    tmpdir: str,
    *,
    tempo: float = DEFAULT_ATEMPO,
    ref_audio: Path | str | None = None,
    start_key: str = "start",
) -> list[tuple[float, str]]:
    """Synthesize cues using Qwen3-TTS-12Hz-1.7B-Base and slow gently to calm storytelling pace."""
    import soundfile as sf

    model, voice_prompt = load_qwen_voice_cloner(ref_audio=ref_audio)
    files: list[tuple[float, str]] = []
    for idx, cue in enumerate(cues):
        raw_wav = os.path.join(tmpdir, f"cue-{idx:02d}-raw.wav")
        out_wav = os.path.join(tmpdir, f"cue-{idx:02d}.wav")
        cue_tempo = float(cue.get("tempo", tempo))
        wavs, sr = model.generate_voice_clone(
            text=cue["text"],
            language="Spanish",
            voice_clone_prompt=voice_prompt,
        )
        sf.write(raw_wav, wavs[0], sr)
        subprocess.run(
            [
                "ffmpeg",
                "-y",
                "-i",
                raw_wav,
                "-af",
                f"atempo={cue_tempo:.3f},aresample=44100",
                "-ar",
                "44100",
                "-ac",
                "1",
                out_wav,
            ],
            check=True,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
        files.append((float(cue[start_key]), out_wav))
    return files


def build_timeline(cues_with_files: list[tuple[float, str]], duration: float, output_wav: str) -> None:
    cmd = ["ffmpeg", "-y", "-f", "lavfi", "-t", f"{duration:.3f}", "-i", "anullsrc=r=44100:cl=mono"]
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
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def main() -> None:
    ensure_tts_runtime()

    if len(sys.argv) < 3:
        print("Usage: generate-narration.py <cues.json> <output.wav>", file=sys.stderr)
        sys.exit(1)

    cues_path = sys.argv[1]
    output_wav = sys.argv[2]

    with open(cues_path, "r", encoding="utf-8") as f:
        spec = json.load(f)

    duration = float(spec.get("duration", 60))
    tempo = float(spec.get("tempo", DEFAULT_ATEMPO))
    cues = spec["cues"]
    ref_audio, _ = resolve_anchor_paths()

    with tempfile.TemporaryDirectory() as tmpdir:
        cues_with_files = synth_cues(cues, tmpdir, tempo=tempo, ref_audio=ref_audio)
        build_timeline(cues_with_files, duration, output_wav)
    print(f"Generated narration timeline (Qwen3-TTS-1.7B-Base, anchor={ref_audio.name}, atempo={tempo}) -> {output_wav}")


if __name__ == "__main__":
    main()
