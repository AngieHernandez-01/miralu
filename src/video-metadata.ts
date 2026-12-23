import type { ParsedVideoUrl } from "./catalog-repository";

export interface DetectedVideoMetadata {
  title?: string;
  creator?: string;
  durationLabel?: string;
}

export function formatDurationSeconds(rawSeconds: number): string | undefined {
  if (!Number.isFinite(rawSeconds) || rawSeconds <= 0) return undefined;
  const totalSeconds = Math.round(rawSeconds);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const secStr = String(seconds).padStart(2, "0");
  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, "0")}:${secStr}`;
  }
  return `${minutes}:${secStr}`;
}

interface YtPlayerInstance {
  getDuration?: () => number;
  destroy?: () => void;
}

interface YtNamespace {
  Player: new (
    element: HTMLElement,
    options: {
      videoId: string;
      width?: number;
      height?: number;
      playerVars?: Record<string, number | string>;
      events?: {
        onReady?: (event: { target: YtPlayerInstance }) => void;
        onError?: () => void;
      };
    },
  ) => YtPlayerInstance;
}

declare global {
  interface Window {
    YT?: YtNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let ytApiPromise: Promise<YtNamespace | null> | null = null;

function loadYouTubeIframeApi(timeoutMs = 5000): Promise<YtNamespace | null> {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return Promise.resolve(null);
  }
  if (window.YT?.Player) {
    return Promise.resolve(window.YT);
  }
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise<YtNamespace | null>((resolve) => {
    let settled = false;
    const finish = (ns: YtNamespace | null) => {
      if (settled) return;
      settled = true;
      resolve(ns);
    };

    const timer = window.setTimeout(() => finish(window.YT?.Player ? window.YT : null), timeoutMs);
    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prevReady?.();
      window.clearTimeout(timer);
      finish(window.YT ?? null);
    };

    if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) {
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      script.onerror = () => {
        window.clearTimeout(timer);
        finish(null);
      };
      document.head.appendChild(script);
    }
  });

  return ytApiPromise;
}

async function fetchYouTubeDuration(youtubeId: string, timeoutMs = 6000): Promise<string | undefined> {
  const yt = await loadYouTubeIframeApi(Math.min(timeoutMs, 4500));
  if (!yt?.Player || typeof document === "undefined") return undefined;

  return new Promise<string | undefined>((resolve) => {
    const host = document.createElement("div");
    host.setAttribute("aria-hidden", "true");
    host.style.cssText =
      "position:fixed;left:-9999px;top:-9999px;width:1px;height:1px;opacity:0;pointer-events:none;overflow:hidden;";
    const target = document.createElement("div");
    host.appendChild(target);
    document.body.appendChild(host);

    let player: YtPlayerInstance | null = null;
    let settled = false;

    const cleanup = (label?: string) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      try {
        player?.destroy?.();
      } catch {
        // Ignore cleanup errors from detached iframe
      }
      host.remove();
      resolve(label);
    };

    const timer = window.setTimeout(() => cleanup(undefined), timeoutMs);

    try {
      player = new yt.Player(target, {
        videoId: youtubeId,
        width: 1,
        height: 1,
        playerVars: {
          autoplay: 0,
          controls: 0,
          modestbranding: 1,
          rel: 0,
        },
        events: {
          onReady(event) {
            const raw = event.target.getDuration?.() ?? 0;
            cleanup(formatDurationSeconds(raw));
          },
          onError() {
            cleanup(undefined);
          },
        },
      });
    } catch {
      cleanup(undefined);
    }
  });
}

async function fetchYouTubeOEmbed(
  youtubeId: string,
): Promise<{ title?: string; creator?: string }> {
  try {
    const endpoint = `https://www.youtube.com/oembed?url=${encodeURIComponent(
      `https://www.youtube.com/watch?v=${youtubeId}`,
    )}&format=json`;
    const response = await fetch(endpoint);
    if (!response.ok) return {};
    const data = (await response.json()) as { title?: unknown; author_name?: unknown };
    return {
      title: typeof data.title === "string" ? data.title.trim().slice(0, 80) : undefined,
      creator:
        typeof data.author_name === "string" ? data.author_name.trim().slice(0, 80) : undefined,
    };
  } catch {
    return {};
  }
}

function fetchDirectVideoDuration(videoUrl: string, timeoutMs = 6000): Promise<string | undefined> {
  if (typeof document === "undefined") return Promise.resolve(undefined);
  return new Promise<string | undefined>((resolve) => {
    const video = document.createElement("video");
    video.preload = "metadata";
    video.muted = true;
    let settled = false;

    const cleanup = (label?: string) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      video.removeAttribute("src");
      video.load();
      resolve(label);
    };

    const timer = window.setTimeout(() => cleanup(undefined), timeoutMs);
    video.onloadedmetadata = () => cleanup(formatDurationSeconds(video.duration));
    video.onerror = () => cleanup(undefined);
    video.src = videoUrl;
  });
}

export async function fetchVideoMetadata(parsed: ParsedVideoUrl): Promise<DetectedVideoMetadata> {
  if (parsed.sourceKind === "youtube" && parsed.youtubeId) {
    const [oembed, durationLabel] = await Promise.all([
      fetchYouTubeOEmbed(parsed.youtubeId),
      fetchYouTubeDuration(parsed.youtubeId),
    ]);
    return {
      title: oembed.title,
      creator: oembed.creator,
      durationLabel,
    };
  }
  const durationLabel = await fetchDirectVideoDuration(parsed.videoUrl);
  return { durationLabel };
}
