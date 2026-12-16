import { describe, expect, it } from "vitest";
import {
  CatalogValidationError,
  createLocalCatalogRepository,
  parseVideoUrl,
} from "./catalog-repository";

function memoryStorage(initial: string | null = null) {
  let value = initial;
  return {
    getItem: () => value,
    setItem(_key: string, next: string) {
      value = next;
    },
  };
}

describe("catalog URL repository", () => {
  it("accepts YouTube watch, short, and shorts URLs and builds a clean embed URL", () => {
    const watch = parseVideoUrl("https://www.youtube.com/watch?v=dQw4w9WgXcQ");
    expect(watch.sourceKind).toBe("youtube");
    expect(watch.youtubeId).toBe("dQw4w9WgXcQ");
    expect(watch.videoUrl).toBe("https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?rel=0&modestbranding=1&playsinline=1");
    expect(watch.externalUrl).toBe("https://www.youtube.com/watch?v=dQw4w9WgXcQ");

    const shortLink = parseVideoUrl("https://youtu.be/abc123XYZ_-");
    expect(shortLink.sourceKind).toBe("youtube");
    expect(shortLink.youtubeId).toBe("abc123XYZ_-");

    const shorts = parseVideoUrl("https://www.youtube.com/shorts/abc123XYZ_-");
    expect(shorts.sourceKind).toBe("youtube");
    expect(shorts.youtubeId).toBe("abc123XYZ_-");
  });

  it("accepts direct HTTPS mp4/webm URLs and persists adult-added videos with minimal input", () => {
    const storage = memoryStorage();
    const repo = createLocalCatalogRepository(storage);

    const added = repo.addItem({
      videoUrl: "https://upload.wikimedia.org/wikipedia/commons/a/a1/Monarch_butterfly_2.webm",
      title: "Mariposa monarca",
    });

    expect(added.id).toMatch(/^adult-video-/);
    expect(added.origin).toBe("adult-url");
    expect(added.sourceKind).toBe("direct");
    expect(added.activityPrompt.length).toBeGreaterThan(0);

    const reloaded = createLocalCatalogRepository(storage);
    expect(reloaded.listCustomItems()).toEqual([added]);
  });

  it("auto-generates a calm fallback title and activity prompt when omitted", () => {
    const repo = createLocalCatalogRepository(memoryStorage());
    const added = repo.addItem({
      videoUrl: "https://youtu.be/abc123XYZ_-",
    });

    expect(added.sourceKind).toBe("youtube");
    expect(added.title).toBe("Video de YouTube");
    expect(added.activityPrompt.length).toBeGreaterThan(0);
  });

  it("rejects non-HTTPS and unsupported URLs with a calm Spanish message", () => {
    expect(() => parseVideoUrl("http://example.com/video.mp4")).toThrow(/HTTPS/i);
    expect(() => parseVideoUrl("https://example.com/not-a-video")).toThrow(
      CatalogValidationError,
    );
    expect(() => parseVideoUrl("not a url")).toThrow(CatalogValidationError);
  });

  it("recovers safely from corrupted localStorage data", () => {
    const repo = createLocalCatalogRepository(memoryStorage("{bad-json"));
    expect(repo.listCustomItems()).toEqual([]);
  });

  it("persists category, series title, and episode number for custom series items", () => {
    const storage = memoryStorage();
    const repo = createLocalCatalogRepository(storage);

    const ep2 = repo.addItem({
      videoUrl: "https://example.org/ep2.mp4",
      title: "La lluvia en el bosque",
      category: "naturaleza",
      seriesTitle: "Pequeño Jardín",
      episodeNumber: 2,
    });

    expect(ep2.category).toBe("naturaleza");
    expect(ep2.seriesTitle).toBe("Pequeño Jardín");
    expect(ep2.episodeNumber).toBe(2);

    const reloaded = createLocalCatalogRepository(storage);
    expect(reloaded.listCustomItems()[0]).toEqual(ep2);
  });
});
