import { describe, expect, it } from "vitest";
import {
  CatalogValidationError,
  createLocalCatalogRepository,
  parseVideoUrl,
} from "./catalog-repository";

function memoryStorage(initial: string | null = null) {
  const map = new Map<string, string>();
  if (initial !== null) map.set("miralu.catalog.v1", initial);
  return {
    getItem: (key: string) => map.get(key) ?? null,
    setItem(key: string, next: string) {
      map.set(key, next);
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
      durationLabel: "3:40",
    });

    expect(ep2.category).toBe("naturaleza");
    expect(ep2.seriesTitle).toBe("Pequeño Jardín");
    expect(ep2.episodeNumber).toBe(2);
    expect(ep2.durationLabel).toBe("3:40");

    const reloaded = createLocalCatalogRepository(storage);
    expect(reloaded.listCustomItems()[0]).toEqual(ep2);
  });

  it("deletes a custom parent-added video and persists the removal", () => {
    const storage = memoryStorage();
    const repo = createLocalCatalogRepository(storage);

    const first = repo.addItem({
      videoUrl: "https://youtu.be/abc123XYZ_-",
      title: "Video de prueba 1",
    });
    const second = repo.addItem({
      videoUrl: "https://example.org/test2.mp4",
      title: "Video de prueba 2",
      coverTheme: "linen",
    });

    expect(repo.deleteItem(first.id)).toBe(true);
    expect(repo.listCustomItems()).toEqual([second]);
    expect(second.coverTheme).toBe("linen");

    const reloaded = createLocalCatalogRepository(storage);
    expect(reloaded.listCustomItems()).toEqual([second]);
  });

  it("creates and deletes custom categories and reassigns videos from deleted categories to familia", () => {
    const storage = memoryStorage();
    const repo = createLocalCatalogRepository(storage);

    const mathCat = repo.addCategory("Matemáticas");
    expect(mathCat.isCustom).toBe(true);
    expect(mathCat.label).toBe("Matemáticas");
    expect(repo.listCategories().some((c) => c.id === mathCat.id)).toBe(true);

    // Reject duplicate category names case-insensitively
    expect(() => repo.addCategory("matemáticas")).toThrow(CatalogValidationError);

    const video = repo.addItem({
      videoUrl: "https://example.org/counting.mp4",
      title: "Contemos con bloques",
      category: mathCat.id,
      coverTheme: "numbers",
    });
    expect(video.category).toBe(mathCat.id);

    // Deleting built-in category is rejected
    expect(() => repo.deleteCategory("naturaleza")).toThrow(CatalogValidationError);

    // Deleting custom category removes it and safely reassigns videos to "familia"
    expect(repo.deleteCategory(mathCat.id)).toBe(true);
    expect(repo.listCategories().some((c) => c.id === mathCat.id)).toBe(false);

    const reloaded = createLocalCatalogRepository(storage);
    expect(reloaded.listCustomItems()[0]?.category).toBe("familia");
  });

  it("updates an existing custom video and renames custom categories cleanly", () => {
    const storage = memoryStorage();
    const repo = createLocalCatalogRepository(storage);

    const cat = repo.addCategory("Matematicas");
    const renamedCat = repo.renameCategory(cat.id, "Matemáticas");
    expect(renamedCat.label).toBe("Matemáticas");
    expect(() => repo.renameCategory("naturaleza", "Otro")).toThrow(CatalogValidationError);

    const added = repo.addItem({
      videoUrl: "https://youtu.be/abc123XYZ_-",
      title: "Contando",
      category: cat.id,
      coverTheme: "linen",
    });

    const updated = repo.updateItem(added.id, {
      title: "Contando con bloques",
      durationLabel: "4:15",
      coverTheme: "numbers",
      seriesTitle: "Números",
      episodeNumber: 1,
      activityPrompt: "Cuenta cinco bloques de madera.",
    });

    expect(updated.id).toBe(added.id);
    expect(updated.title).toBe("Contando con bloques");
    expect(updated.durationLabel).toBe("4:15");
    expect(updated.coverTheme).toBe("numbers");
    expect(updated.seriesTitle).toBe("Números");
    expect(updated.episodeNumber).toBe(1);

    const reloaded = createLocalCatalogRepository(storage);
    expect(reloaded.listCustomItems()[0]).toEqual(updated);
    expect(reloaded.listCategories().find((c) => c.id === cat.id)?.label).toBe("Matemáticas");
  });
});
