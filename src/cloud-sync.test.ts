import { describe, expect, it } from "vitest";
import {
  applyWorkspaceToLocalStorage,
  exportLocalWorkspace,
  isValidWorkspacePayload,
  SYNCED_STORAGE_KEYS,
} from "./cloud-sync";

function createMemoryStorage(initial: Record<string, string> = {}) {
  const map = new Map<string, string>(Object.entries(initial));
  return {
    getItem: (key: string) => map.get(key) ?? null,
    setItem: (key: string, value: string) => {
      map.set(key, value);
    },
    dump: () => Object.fromEntries(map.entries()),
  };
}

describe("cloud workspace sync serialization", () => {
  it("exports only known Miralú storage keys and applies them cleanly to another device", () => {
    const source = createMemoryStorage({
      "miralu.profiles.v1": '{"version":1,"profiles":[{"id":"p1","label":"Luna"}]}',
      "miralu.routine.v1": '{"presetId":"minutes-15","customMinutes":15,"visualPlanId":"bedtime-calm"}',
      "unrelated.secret.key": "must-not-be-exported",
    });

    const payload = exportLocalWorkspace(source, "2026-12-23T05:00:00.000Z");
    expect(isValidWorkspacePayload(payload)).toBe(true);
    expect(Object.keys(payload.entries)).toEqual([
      "miralu.profiles.v1",
      "miralu.routine.v1",
    ]);
    expect("unrelated.secret.key" in payload.entries).toBe(false);

    const target = createMemoryStorage();
    const count = applyWorkspaceToLocalStorage(target, payload);
    expect(count).toBe(2);
    expect(target.dump()).toEqual({
      "miralu.profiles.v1": '{"version":1,"profiles":[{"id":"p1","label":"Luna"}]}',
      "miralu.routine.v1": '{"presetId":"minutes-15","customMinutes":15,"visualPlanId":"bedtime-calm"}',
    });
  });

  it("rejects malformed cloud payloads safely", () => {
    expect(isValidWorkspacePayload(null)).toBe(false);
    expect(isValidWorkspacePayload({})).toBe(false);
    expect(isValidWorkspacePayload({ version: 2, updatedAt: "x", entries: {} })).toBe(false);
    expect(SYNCED_STORAGE_KEYS.length).toBeGreaterThanOrEqual(9);
  });
});
