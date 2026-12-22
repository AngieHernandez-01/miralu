import { describe, expect, it } from "vitest";
import {
  createLocalProfileRepository,
  validateProfileName,
} from "./profile-repository";
import { LOCAL_PROFILES } from "./library-controller";

function memoryStorage(options?: { failRead?: boolean; failWrite?: boolean }) {
  let stored: string | null = null;
  return {
    getItem() {
      if (options?.failRead) throw new Error("read denied");
      return stored;
    },
    setItem(_key: string, value: string) {
      if (options?.failWrite) throw new Error("write denied");
      stored = value;
    },
  };
}

describe("local profile repository", () => {
  it("returns default sample profiles when storage is empty", () => {
    const repo = createLocalProfileRepository(memoryStorage());
    expect(repo.listProfiles()).toEqual(LOCAL_PROFILES);
  });

  it("creates and persists a new profile with bounded valid display names", () => {
    const storage = memoryStorage();
    const repo = createLocalProfileRepository(storage);

    const created = repo.createProfile("Sofía");
    expect(created.label).toBe("Sofía");
    expect(created.id).toBeTruthy();

    const reloaded = createLocalProfileRepository(storage);
    expect(reloaded.listProfiles().map((p) => p.label)).toEqual([
      LOCAL_PROFILES[0].label,
      LOCAL_PROFILES[1].label,
      "Sofía",
    ]);
  });

  it("renames an existing profile and preserves its id and order", () => {
    const storage = memoryStorage();
    const repo = createLocalProfileRepository(storage);

    const renamed = repo.renameProfile(LOCAL_PROFILES[0].id, "Mateo");
    expect(renamed).toEqual({ id: LOCAL_PROFILES[0].id, label: "Mateo" });

    const reloaded = createLocalProfileRepository(storage);
    expect(reloaded.listProfiles()[0]).toEqual({
      id: LOCAL_PROFILES[0].id,
      label: "Mateo",
    });
  });

  it("enforces B2 nickname constraints (1-40 chars, no edge whitespace or control chars)", () => {
    expect(validateProfileName("Lía")).toBeNull();
    expect(validateProfileName("x".repeat(40))).toBeNull();
    expect(validateProfileName("")).not.toBeNull();
    expect(validateProfileName("   ")).not.toBeNull();
    expect(validateProfileName(" Sofía")).not.toBeNull();
    expect(validateProfileName("Sofía ")).not.toBeNull();
    expect(validateProfileName("x".repeat(41))).not.toBeNull();
    expect(validateProfileName("Línea\nSalto")).not.toBeNull();
  });

  it("rejects invalid names and unknown profile ids without mutating storage", () => {
    const repo = createLocalProfileRepository(memoryStorage());
    expect(() => repo.createProfile("")).toThrow();
    expect(() => repo.createProfile(" padded ")).toThrow();
    expect(() => repo.renameProfile(LOCAL_PROFILES[0].id, "x".repeat(41))).toThrow();
    expect(() => repo.renameProfile("missing-id", "Mateo")).toThrow();
    expect(repo.listProfiles()).toEqual(LOCAL_PROFILES);
  });

  it("propagates storage write failures without reporting partial changes", () => {
    const repo = createLocalProfileRepository(memoryStorage({ failWrite: true }));
    expect(() => repo.createProfile("Sofía")).toThrow("write denied");
  });

  it("persists custom profile colors on creation and updates", () => {
    const storage = memoryStorage();
    const repo = createLocalProfileRepository(storage);

    const created = repo.createProfile("Sofía", "plum");
    expect(created.color).toBe("plum");

    const updated = repo.setProfileColor(created.id, "honey");
    expect(updated.color).toBe("honey");

    const reloaded = createLocalProfileRepository(storage);
    expect(reloaded.listProfiles().find((p) => p.id === created.id)?.color).toBe("honey");
  });

  it("preserves montessoriEnabled and ageStage when renaming a profile", () => {
    const storage = memoryStorage();
    const repo = createLocalProfileRepository(storage);
    const id = LOCAL_PROFILES[0].id;

    repo.setProfileColor(id, "sky");
    repo.updateProfileSettings(id, { montessoriEnabled: false, ageStage: "4-5" });
    const renamed = repo.renameProfile(id, "Luna María");

    expect(renamed.label).toBe("Luna María");
    expect(renamed.color).toBe("sky");
    expect(renamed.montessoriEnabled).toBe(false);
    expect(renamed.ageStage).toBe("4-5");
  });

  it("deletes a profile while refusing to delete the last remaining profile", () => {
    const storage = memoryStorage();
    const repo = createLocalProfileRepository(storage);

    expect(repo.deleteProfile(LOCAL_PROFILES[1].id)).toBe(true);
    expect(repo.listProfiles().map((p) => p.id)).toEqual([LOCAL_PROFILES[0].id]);

    // Cannot delete the last profile
    expect(() => repo.deleteProfile(LOCAL_PROFILES[0].id)).toThrow();
    expect(repo.listProfiles()).toHaveLength(1);
  });
});
