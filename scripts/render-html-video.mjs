#!/usr/bin/env node
/**
 * Deterministic HTML-to-MP4 renderer for Miralú original ~60s Montessori videos.
 * Uses local headless Chromium (via CDP) + local ffmpeg + Python calm audio synthesis.
 * Zero external npm dependencies and zero network access required.
 */
import { spawn, execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const HTML_FILE = path.resolve(process.argv[2] ?? "video-studio/la-semilla-que-despierta.html");
const OUTPUT_MP4 = path.resolve(process.argv[3] ?? "src/assets/la-semilla-que-despierta.mp4");
const DURATION_SEC = 60;
const FPS = 15;
const TOTAL_FRAMES = DURATION_SEC * FPS;
const PORT = 9229;
const AUDIO_WAV = "/tmp/miralu-seed-audio.wav";

async function waitForDevTools(port, timeoutMs = 10000) {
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
      // retry until Chromium is ready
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
  console.log(`1/3 Synthesizing calm pentatonic audio -> ${AUDIO_WAV}`);
  execFileSync("python3", ["scripts/generate-calm-audio.py", AUDIO_WAV], { stdio: "inherit" });

  console.log(`2/3 Launching headless Chromium for ${HTML_FILE}`);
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

    // Wait briefly for HTML script to mount window.renderFrame
    await new Promise((r) => setTimeout(r, 400));

    fs.mkdirSync(path.dirname(OUTPUT_MP4), { recursive: true });
    console.log(`3/3 Rendering ${TOTAL_FRAMES} frames (${DURATION_SEC}s @ ${FPS}fps) -> ${OUTPUT_MP4}`);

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
        AUDIO_WAV,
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
        "96k",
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
      const { data } = await cdp.send("Page.captureScreenshot", {
        format: "png",
      });
      const buf = Buffer.from(data, "base64");
      if (!ffmpeg.stdin.write(buf)) {
        await new Promise((r) => ffmpeg.stdin.once("drain", r));
      }
      if ((frame + 1) % 150 === 0 || frame === TOTAL_FRAMES - 1) {
        console.log(`   Rendered ${frame + 1}/${TOTAL_FRAMES} frames (${Math.round(((frame + 1) / TOTAL_FRAMES) * 100)}%)`);
      }
    }

    ffmpeg.stdin.end();
    const exitCode = await new Promise((resolve) => ffmpeg.on("close", resolve));
    cdp.close();

    if (exitCode !== 0) {
      throw new Error(`ffmpeg exited with code ${exitCode}:\n${ffmpegStderr}`);
    }

    const stats = fs.statSync(OUTPUT_MP4);
    console.log(`Done! Created ${OUTPUT_MP4} (${(stats.size / 1024).toFixed(1)} KB)`);
  } finally {
    chrome.kill("SIGTERM");
    if (fs.existsSync(AUDIO_WAV)) fs.unlinkSync(AUDIO_WAV);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
