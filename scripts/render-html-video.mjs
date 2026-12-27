#!/usr/bin/env node
/**
 * Deterministic HTML-to-MP4 renderer for Miralú original ~60s Montessori videos.
 * Supports optional timestamped Spanish narration JSON with automatic ffmpeg music ducking.
 */
import { spawn, execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const HTML_FILE = path.resolve(process.argv[2] ?? "video-studio/la-semilla-que-despierta.html");
const OUTPUT_MP4 = path.resolve(process.argv[3] ?? "src/assets/la-semilla-que-despierta.mp4");
const CUES_JSON = process.argv[4] ? path.resolve(process.argv[4]) : null;
const AUDIO_MOOD = process.argv[5] ?? "garden";
const DURATION_SEC = 60;
const FPS = 15;
const TOTAL_FRAMES = DURATION_SEC * FPS;
const PORT = 9229 + Math.floor(Math.random() * 40);
const TMP_PREFIX = `/tmp/miralu-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
const DEFAULT_TTS_PYTHON = "/home/angie/IA/herramientas/miniforge3/envs/miralu-qwen3-tts/bin/python";
const TTS_PYTHON =
  process.env.MIRALU_TTS_PYTHON ||
  (fs.existsSync(DEFAULT_TTS_PYTHON) ? DEFAULT_TTS_PYTHON : "python3");
const MUSIC_WAV = `${TMP_PREFIX}-music.wav`;
const NARRATION_WAV = `${TMP_PREFIX}-narration.wav`;
const MIXED_WAV = `${TMP_PREFIX}-mixed.wav`;

async function waitForDevTools(port, timeoutMs = 12000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      if (res.ok) {
        const pages = await res.json();
        const page = pages.find((p) => p.type === "page" && p.webSocketDebuggerUrl);
        if (page) return page.webSocketDebuggerUrl;
      }
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 150));
  }
  throw new Error("Timed out waiting for headless Chromium DevTools.");
}

function createCdpClient(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    let nextId = 1;
    const pending = new Map();

    ws.addEventListener("open", () => {
      resolve({
        send(method, params = {}) {
          const id = nextId++;
          ws.send(JSON.stringify({ id, method, params }));
          return new Promise((res, rej) => pending.set(id, { res, rej }));
        },
        close() {
          ws.close();
        },
      });
    });

    ws.addEventListener("message", (event) => {
      const msg = JSON.parse(String(event.data));
      if (msg.id && pending.has(msg.id)) {
        const { res, rej } = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) rej(new Error(msg.error.message));
        else res(msg.result);
      }
    });

    ws.addEventListener("error", reject);
  });
}

async function main() {
  console.log(`1/4 Synthesizing calm pentatonic + ambient audio (${AUDIO_MOOD}) -> ${MUSIC_WAV}`);
  execFileSync("python3", ["scripts/generate-calm-audio.py", MUSIC_WAV, AUDIO_MOOD], { stdio: "inherit" });

  let audioSource = MUSIC_WAV;
  if (CUES_JSON) {
    console.log(`2/4 Synthesizing Spanish narration (Qwen3-TTS 1.7B via ${TTS_PYTHON}) -> ${NARRATION_WAV}`);
    execFileSync(TTS_PYTHON, ["scripts/generate-narration.py", CUES_JSON, NARRATION_WAV], {
      stdio: "inherit",
    });
    execFileSync(
      "ffmpeg",
      [
        "-y",
        "-i",
        NARRATION_WAV,
        "-i",
        MUSIC_WAV,
        "-filter_complex",
        "[0:a]highpass=f=80,loudnorm=I=-14:TP=-1.5:LRA=11,asplit=2[v1][v2];[1:a]loudnorm=I=-28:TP=-2.0:LRA=11[m];[m][v1]sidechaincompress=threshold=0.025:ratio=4:attack=80:release=450[ducked];[v2][ducked]amix=inputs=2:duration=first:normalize=0[aout]",
        "-map",
        "[aout]",
        "-ar",
        "44100",
        "-ac",
        "1",
        MIXED_WAV,
      ],
      { stdio: "ignore" },
    );
    audioSource = MIXED_WAV;
  }

  console.log(`3/4 Launching headless Chromium for ${path.basename(HTML_FILE)}`);
  const fileUrl = `file://${HTML_FILE}?render=1`;
  const chrome = spawn(
    "chromium",
    [
      "--headless=new",
      "--disable-gpu",
      "--no-sandbox",
      `--remote-debugging-port=${PORT}`,
      "--window-size=1280,720",
      fileUrl,
    ],
    { stdio: "ignore" },
  );

  let ffmpeg;
  try {
    const wsUrl = await waitForDevTools(PORT);
    const cdp = await createCdpClient(wsUrl);
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 1280,
      height: 720,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await new Promise((r) => setTimeout(r, 450));
    await cdp.send("Runtime.evaluate", {
      expression: "Promise.resolve(window.__miraluReady || true)",
      awaitPromise: true,
    });

    fs.mkdirSync(path.dirname(OUTPUT_MP4), { recursive: true });
    console.log(`4/4 Rendering ${TOTAL_FRAMES} frames -> ${path.basename(OUTPUT_MP4)}`);

    ffmpeg = spawn(
      "ffmpeg",
      [
        "-y",
        "-f",
        "image2pipe",
        "-vcodec",
        "png",
        "-r",
        String(FPS),
        "-i",
        "-",
        "-i",
        audioSource,
        "-c:v",
        "libx264",
        "-pix_fmt",
        "yuv420p",
        "-crf",
        "26",
        "-preset",
        "medium",
        "-c:a",
        "aac",
        "-b:a",
        "128k",
        "-movflags",
        "+faststart",
        "-shortest",
        OUTPUT_MP4,
      ],
      { stdio: ["pipe", "ignore", "pipe"] },
    );

    let ffmpegStderr = "";
    ffmpeg.stderr.on("data", (chunk) => {
      ffmpegStderr += chunk.toString();
    });

    for (let frame = 0; frame < TOTAL_FRAMES; frame += 1) {
      const t = frame / FPS;
      await cdp.send("Runtime.evaluate", {
        expression: `window.renderFrame(${t.toFixed(4)})`,
      });
      const { data } = await cdp.send("Page.captureScreenshot", { format: "png" });
      const buf = Buffer.from(data, "base64");
      if (!ffmpeg.stdin.write(buf)) {
        await new Promise((r) => ffmpeg.stdin.once("drain", r));
      }
      if ((frame + 1) % 300 === 0 || frame === TOTAL_FRAMES - 1) {
        console.log(`   ${path.basename(OUTPUT_MP4)}: ${frame + 1}/${TOTAL_FRAMES} frames`);
      }
    }

    ffmpeg.stdin.end();
    const exitCode = await new Promise((resolve) => ffmpeg.on("close", resolve));
    cdp.close();

    if (exitCode !== 0) {
      throw new Error(`ffmpeg exited with code ${exitCode}:\n${ffmpegStderr}`);
    }

    const stats = fs.statSync(OUTPUT_MP4);
    console.log(`Done! ${OUTPUT_MP4} (${(stats.size / 1024).toFixed(1)} KB)`);
  } finally {
    chrome.kill("SIGTERM");
    for (const f of [MUSIC_WAV, NARRATION_WAV, MIXED_WAV]) {
      if (fs.existsSync(f)) fs.unlinkSync(f);
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
