import type { ApprovalStorage } from "./approval-repository";

const STORAGE_KEY = "miralu.theme.v1";

export type ThemeMode = "light" | "dark";

export interface ThemePreferences {
  adultTheme: ThemeMode;
  childTheme: ThemeMode;
}

export interface ThemeRepository {
  getPreferences(): ThemePreferences;
  setAdultTheme(mode: ThemeMode): ThemePreferences;
  setChildTheme(mode: ThemeMode): ThemePreferences;
}

export const DEFAULT_THEME_PREFERENCES: ThemePreferences = {
  adultTheme: "light",
  childTheme: "light",
};

function isThemeMode(value: unknown): value is ThemeMode {
  return value === "light" || value === "dark";
}

function decode(raw: string | null): ThemePreferences {
  if (raw === null) return { ...DEFAULT_THEME_PREFERENCES };
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
      return { ...DEFAULT_THEME_PREFERENCES };
    }
    const record = parsed as Record<string, unknown>;
    return {
      adultTheme: isThemeMode(record.adultTheme) ? record.adultTheme : "light",
      childTheme: isThemeMode(record.childTheme) ? record.childTheme : "light",
    };
  } catch {
    return { ...DEFAULT_THEME_PREFERENCES };
  }
}

export function createLocalThemeRepository(storage: ApprovalStorage): ThemeRepository {
  const read = () => decode(storage.getItem(STORAGE_KEY));
  const write = (prefs: ThemePreferences) => {
    storage.setItem(STORAGE_KEY, JSON.stringify({ version: 1, ...prefs }));
    return prefs;
  };

  return {
    getPreferences: read,
    setAdultTheme(mode) {
      return write({ ...read(), adultTheme: mode });
    },
    setChildTheme(mode) {
      return write({ ...read(), childTheme: mode });
    },
  };
}

export function createMemoryThemeRepository(
  initial: ThemePreferences = DEFAULT_THEME_PREFERENCES,
): ThemeRepository {
  let current: ThemePreferences = { ...initial };
  return {
    getPreferences: () => ({ ...current }),
    setAdultTheme(mode) {
      current = { ...current, adultTheme: mode };
      return { ...current };
    },
    setChildTheme(mode) {
      current = { ...current, childTheme: mode };
      return { ...current };
    },
  };
}
