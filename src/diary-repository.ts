const STORAGE_KEY = "miralu.diary.v1";
const MAX_ENTRIES_STORED = 40;
const DAY_MS = 24 * 60 * 60 * 1000;

export type DiaryEntryKind = "video" | "game";

export interface DiaryEntry {
  id: string;
  profileId: string;
  kind: DiaryEntryKind;
  itemId: string;
  title: string;
  timestampMs: number;
  conversationTip?: string;
}

export interface DiaryRepository {
  recordVideoWatched(
    profileId: string,
    video: { id: string; title: string; conversationTip?: string },
    nowMs?: number,
  ): DiaryEntry;
  recordGamePlayed(
    profileId: string,
    game: { id: string; title: string },
    nowMs?: number,
  ): DiaryEntry;
  listRecentEntries(profileId: string, nowMs?: number, maxDays?: number): readonly DiaryEntry[];
  clearProfileEntries(profileId: string): void;
}

export type DiaryStorage = Pick<Storage, "getItem" | "setItem">;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function decode(raw: string | null): DiaryEntry[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed) || parsed.version !== 1 || !Array.isArray(parsed.entries)) {
      return [];
    }
    const entries: DiaryEntry[] = [];
    for (const item of parsed.entries) {
      if (
        !isRecord(item) ||
        typeof item.id !== "string" ||
        typeof item.profileId !== "string" ||
        (item.kind !== "video" && item.kind !== "game") ||
        typeof item.itemId !== "string" ||
        typeof item.title !== "string" ||
        typeof item.timestampMs !== "number"
      ) {
        continue;
      }
      const entry: DiaryEntry = {
        id: item.id,
        profileId: item.profileId,
        kind: item.kind,
        itemId: item.itemId,
        title: item.title,
        timestampMs: item.timestampMs,
      };
      if (typeof item.conversationTip === "string" && item.conversationTip.trim()) {
        entry.conversationTip = item.conversationTip.trim();
      }
      entries.push(entry);
    }
    return entries;
  } catch {
    return [];
  }
}

export function formatDiaryDayLabel(timestampMs: number, nowMs: number = Date.now()): string {
  const startOfDay = (ms: number) => {
    const d = new Date(ms);
    return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  };
  const diffDays = Math.round((startOfDay(nowMs) - startOfDay(timestampMs)) / DAY_MS);
  if (diffDays <= 0) return "Hoy";
  if (diffDays === 1) return "Ayer";
  return `Hace ${diffDays} días`;
}

function buildDiaryRepository(
  read: () => DiaryEntry[],
  write: (entries: DiaryEntry[]) => void,
): DiaryRepository {
  const append = (entry: DiaryEntry): DiaryEntry => {
    const current = read();
    // Avoid back-to-back duplicate log of the exact same activity within 2 minutes
    const latestSame = current.find(
      (e) =>
        e.profileId === entry.profileId &&
        e.kind === entry.kind &&
        e.itemId === entry.itemId &&
        Math.abs(entry.timestampMs - e.timestampMs) < 120_000,
    );
    const filtered = latestSame ? current.filter((e) => e.id !== latestSame.id) : current;
    const next = [entry, ...filtered]
      .sort((a, b) => b.timestampMs - a.timestampMs)
      .slice(0, MAX_ENTRIES_STORED);
    write(next);
    return entry;
  };

  return {
    recordVideoWatched(profileId, video, nowMs = Date.now()) {
      return append({
        id: `diary-${nowMs}-${Math.random().toString(36).slice(2, 6)}`,
        profileId,
        kind: "video",
        itemId: video.id,
        title: video.title,
        timestampMs: nowMs,
        conversationTip: video.conversationTip,
      });
    },
    recordGamePlayed(profileId, game, nowMs = Date.now()) {
      return append({
        id: `diary-${nowMs}-${Math.random().toString(36).slice(2, 6)}`,
        profileId,
        kind: "game",
        itemId: game.id,
        title: game.title,
        timestampMs: nowMs,
      });
    },
    listRecentEntries(profileId, nowMs = Date.now(), maxDays = 7) {
      const cutoff = nowMs - maxDays * DAY_MS;
      return read()
        .filter((e) => e.profileId === profileId && e.timestampMs >= cutoff)
        .sort((a, b) => b.timestampMs - a.timestampMs);
    },
    clearProfileEntries(profileId) {
      write(read().filter((e) => e.profileId !== profileId));
    },
  };
}

export function createLocalDiaryRepository(storage: DiaryStorage): DiaryRepository {
  const read = () => {
    try {
      return decode(storage.getItem(STORAGE_KEY));
    } catch {
      return [];
    }
  };
  const write = (entries: DiaryEntry[]) => {
    try {
      storage.setItem(STORAGE_KEY, JSON.stringify({ version: 1, entries }));
    } catch {
      // Ignore storage quota errors
    }
  };
  return buildDiaryRepository(read, write);
}

export function createMemoryDiaryRepository(initial: readonly DiaryEntry[] = []): DiaryRepository {
  let entries = [...initial];
  return buildDiaryRepository(
    () => entries,
    (next) => {
      entries = next;
    },
  );
}
