#!/usr/bin/env node
/**
 * Deterministic animated storybook renderer for Miralú (2–5 minute living picture books).
 * Captures an HTML5 Canvas storybook scene (exposing window.renderFrame(t) & window.__miraluReady)
 * via headless Chromium CDP and muxes it with the story's narrated + ducked audio track.
 */
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const HTML_FILE = path.resolve(process.argv[2]);
const AUDIO_SOURCE = path.resolve(process.argv[3]);
const OUTPUT_MP4 = path.resolve(process.argv[4]);
const DURATION_SEC = Number(process.argv[5] ?? 163.5);
const FPS = Number(process.argv[6] ?? 15);
const TOTAL_FRAMES = Math.round(DURATION_SEC * FPS);
const PORT = 9240 + Math.floor(Math.random() * 40);
const TMP_MP4 = `${OUTPUT_MP4}.tmp.mp4`;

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
    } catch {}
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
  console.log(`Rendering ${TOTAL_FRAMES} animated frames (${DURATION_SEC}s @ ${FPS}fps) from ${path.basename(HTML_FILE)}`);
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

  try {
    const wsUrl = await waitForDevTools(PORT);
    const cdp = await createCdpClient(wsUrl);
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 1280,
      height: 720,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await new Promise((r) => setTimeout(r, 400));
    await cdp.send("Runtime.evaluate", {
      expression: "Promise.resolve(window.__miraluReady || true)",
      awaitPromise: true,
    });

    const ffmpeg = spawn(
      "ffmpeg",
      [
        "-y",
        "-f", "image2pipe",
        "-vcodec", "mjpeg",
        "-r", String(FPS),
        "-i", "-",
        "-i", AUDIO_SOURCE,
        "-map", "0:v:0",
        "-map", "1:a:0",
        "-c:v", "libx264",
        "-pix_fmt", "yuv420p",
        "-crf", "27",
        "-preset", "medium",
        "-c:a", "copy",
        "-movflags", "+faststart",
        "-shortest",
        TMP_MP4,
      ],
      { stdio: ["pipe", "ignore", "pipe"] },
    );

    let stderr = "";
    ffmpeg.stderr.on("data", (chunk) => {
      stderr += chunk.toString();
    });

    for (let frame = 0; frame < TOTAL_FRAMES; frame += 1) {
      const t = frame / FPS;
      await cdp.send("Runtime.evaluate", {
        expression: `window.renderFrame(${t.toFixed(4)})`,
      });
      const { data } = await cdp.send("Page.captureScreenshot", {
        format: "jpeg",
        quality: 92,
      });
      const buf = Buffer.from(data, "base64");
      if (!ffmpeg.stdin.write(buf)) {
        await new Promise((r) => ffmpeg.stdin.once("drain", r));
      }
      if ((frame + 1) % 400 === 0 || frame === TOTAL_FRAMES - 1) {
        console.log(`   progress: ${frame + 1}/${TOTAL_FRAMES} frames`);
      }
    }

    ffmpeg.stdin.end();
    const code = await new Promise((resolve) => ffmpeg.on("close", resolve));
    cdp.close();

    if (code !== 0) {
      throw new Error(`ffmpeg failed (${code}):\n${stderr}`);
    }

    fs.renameSync(TMP_MP4, OUTPUT_MP4);
    const sizeKb = fs.statSync(OUTPUT_MP4).size / 1024;
    console.log(`Done! ${OUTPUT_MP4} (${sizeKb.toFixed(1)} KB)`);
  } finally {
    chrome.kill("SIGTERM");
    if (fs.existsSync(TMP_MP4)) fs.unlinkSync(TMP_MP4);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
