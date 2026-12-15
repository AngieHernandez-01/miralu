import { describe, expect, it } from "vitest";
import {
  CatalogValidationError,
  createLocalCatalogRepository,
  validateVideoUrl,
} from "./catalog-repository";

function memoryStorage(initial: string | null = null) {
  let value = initial;
  return {
    getItem: () => value,
    setItem(_key: string, next: string) {
      value = next;
    },
    raw: () => value,
  };
}

describe("catalog URL repository", () => {
  it("accepts direct HTTPS mp4/webm URLs and persists adult-added videos", () => {
    const storage = memoryStorage();
    const repo = createLocalCatalogRepository(storage);

    const added = repo.addItem({
      title: "Mariposa monarca",
      videoUrl: "https://upload.wikimedia.org/wikipedia/commons/a/a1/Monarch_butterfly_2.webm",
      creator: "Truem (Wikimedia Commons)",
      license: "CC0",
      rightsConfirmed: true,
      activityPrompt: "Dibuja las alas de la mariposa con dos colores cálidos.",
      coverTheme: "nature",
    });

    expect(added.id).toMatch(/^adult-video-/);
    expect(added.origin).toBe("adult-url");
    expect(added.license).toBe("CC0");
    expect(repo.listCustomItems()).toHaveLength(1);

    const reloaded = createLocalCatalogRepository(storage);
    expect(reloaded.listCustomItems()).toEqual([added]);
  });

  it("rejects YouTube and third-party embed URLs with a clear Spanish explanation", () => {
    expect(() => validateVideoUrl("https://www.youtube.com/watch?v=dQw4w9WgXcQ")).toThrow(
      CatalogValidationError,
    );
    expect(() => validateVideoUrl("https://youtu.be/abc123")).toThrow(/YouTube/i);
    expect(() => validateVideoUrl("https://vimeo.com/123456")).toThrow(
      CatalogValidationError,
    );
    expect(() => validateVideoUrl("http://example.com/video.mp4")).toThrow(/HTTPS/i);
    expect(() => validateVideoUrl("https://example.com/page-without-video")).toThrow(
      /\.mp4|\.webm/i,
    );
  });

  it("requires explicit rights confirmation, creator, title, and offline activity prompt", () => {
    const repo = createLocalCatalogRepository(memoryStorage());
    const validInput = {
      title: "Nubes lentas",
      videoUrl: "https://example.org/clips/nubes.mp4",
      creator: "Estudio Calma",
      license: "CC BY 4.0" as const,
      rightsConfirmed: true,
      activityPrompt: "Mira por la ventana y busca una forma en las nubes.",
    };

    expect(() => repo.addItem({ ...validInput, rightsConfirmed: false })).toThrow(
      CatalogValidationError,
    );
    expect(() => repo.addItem({ ...validInput, title: "   " })).toThrow(
      CatalogValidationError,
    );
    expect(() => repo.addItem({ ...validInput, creator: "" })).toThrow(
      CatalogValidationError,
    );
    expect(() => repo.addItem({ ...validInput, activityPrompt: " " })).toThrow(
      CatalogValidationError,
    );
  });

  it("recovers safely from corrupted localStorage data", () => {
    const repo = createLocalCatalogRepository(memoryStorage("{bad-json"));
    expect(repo.listCustomItems()).toEqual([]);
  });
});
