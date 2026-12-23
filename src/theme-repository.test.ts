import { describe, expect, it } from "vitest";
import {
  createLocalThemeRepository,
  DEFAULT_THEME_PREFERENCES,
} from "./theme-repository";

function memoryStorage(initial: string | null = null) {
  let value = initial;
  return {
    getItem: () => value,
    setItem(_key: string, next: string) {
      value = next;
    },
  };
}

describe("local theme repository", () => {
  it("defaults to light mode for both adult and child spaces", () => {
    const repo = createLocalThemeRepository(memoryStorage());
    expect(repo.getPreferences()).toEqual(DEFAULT_THEME_PREFERENCES);
  });

  it("persists independent adult and child theme selections", () => {
    const storage = memoryStorage();
    const repo = createLocalThemeRepository(storage);

    repo.setAdultTheme("dark");
    expect(repo.getPreferences()).toEqual({ adultTheme: "dark", childTheme: "light" });

    repo.setChildTheme("dark");
    const reloaded = createLocalThemeRepository(storage);
    expect(reloaded.getPreferences()).toEqual({ adultTheme: "dark", childTheme: "dark" });
  });

  it("recovers safely from corrupted or invalid theme storage", () => {
    const repo = createLocalThemeRepository(memoryStorage("{bad-json"));
    expect(repo.getPreferences()).toEqual(DEFAULT_THEME_PREFERENCES);
  });
});
