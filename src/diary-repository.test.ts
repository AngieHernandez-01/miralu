import { describe, expect, it } from "vitest";
import { createLocalDiaryRepository, formatDiaryDayLabel } from "./diary-repository";

function memoryStorage(initial: string | null = null) {
  let stored = initial;
  return {
    getItem: () => stored,
    setItem(_key: string, value: string) {
      stored = value;
    },
  };
}

describe("calm family diary repository", () => {
  it("records watched videos and played games per profile and persists them", () => {
    const storage = memoryStorage();
    const repo = createLocalDiaryRepository(storage);
    const now = Date.UTC(2026, 11, 21, 15, 0, 0);

    repo.recordVideoWatched(
      "sample-profile-1",
      {
        id: "miralu-story-lulo",
        title: "Lulo, el caracol que escuchó la lluvia",
        conversationTip: "¿Por qué le gustaba a Lulo caminar despacito?",
      },
      now - 60_000,
    );
    repo.recordGamePlayed(
      "sample-profile-1",
      { id: "pink-tower", title: "La Torre Rosa" },
      now,
    );
    repo.recordGamePlayed(
      "sample-profile-2",
      { id: "calm-canvas", title: "Libro de colorear" },
      now,
    );

    const lunaEntries = repo.listRecentEntries("sample-profile-1", now);
    expect(lunaEntries).toHaveLength(2);
    expect(lunaEntries[0].kind).toBe("game");
    expect(lunaEntries[0].title).toBe("La Torre Rosa");
    expect(lunaEntries[1].kind).toBe("video");
    expect(lunaEntries[1].conversationTip).toContain("Lulo");

    // Isolated by profile
    expect(repo.listRecentEntries("sample-profile-2", now)).toHaveLength(1);

    // Reloaded from storage cleanly
    const reloaded = createLocalDiaryRepository(storage);
    expect(reloaded.listRecentEntries("sample-profile-1", now)).toHaveLength(2);
  });

  it("clears a profile diary and recovers safely from corrupted JSON", () => {
    const broken = createLocalDiaryRepository(memoryStorage("{invalid"));
    expect(broken.listRecentEntries("sample-profile-1")).toEqual([]);

    const storage = memoryStorage();
    const repo = createLocalDiaryRepository(storage);
    repo.recordGamePlayed("sample-profile-1", { id: "pink-tower", title: "La Torre Rosa" }, 1000);
    repo.clearProfileEntries("sample-profile-1");
    expect(repo.listRecentEntries("sample-profile-1", 2000)).toEqual([]);
  });

  it("formats calm Spanish day labels (Hoy, Ayer, Hace N días)", () => {
    const now = new Date(2026, 11, 21, 18, 0, 0).getTime();
    const todayEarlier = new Date(2026, 11, 21, 10, 0, 0).getTime();
    const yesterday = new Date(2026, 11, 20, 14, 0, 0).getTime();
    const threeDaysAgo = new Date(2026, 11, 18, 14, 0, 0).getTime();

    expect(formatDiaryDayLabel(todayEarlier, now)).toBe("Hoy");
    expect(formatDiaryDayLabel(yesterday, now)).toBe("Ayer");
    expect(formatDiaryDayLabel(threeDaysAgo, now)).toBe("Hace 3 días");
  });
});
