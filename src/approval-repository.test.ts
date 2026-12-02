import { describe, expect, it } from "vitest";
import { createLocalApprovalRepository } from "./approval-repository";

function memoryStorage(initial: string | null = null) {
  let value = initial;
  let readError: Error | null = null;
  let writeError: Error | null = null;

  return {
    storage: {
      getItem() {
        if (readError) throw readError;
        return value;
      },
      setItem(_key: string, next: string) {
        if (writeError) throw writeError;
        value = next;
      },
    },
    failRead(error: Error) {
      readError = error;
    },
    failWrite(error: Error) {
      writeError = error;
    },
    storedValue() {
      return value;
    },
  };
}

describe("local approval repository", () => {
  it("persists IDs per profile and reloads from storage", () => {
    const storage = memoryStorage();
    const first = createLocalApprovalRepository(storage.storage);
    first.approve("profile-a", "media-a");
    first.approve("profile-b", "media-b");

    const reloaded = createLocalApprovalRepository(storage.storage);
    expect(reloaded.listApprovedMediaIds("profile-a")).toEqual(["media-a"]);
    expect(reloaded.listApprovedMediaIds("profile-b")).toEqual(["media-b"]);
    expect(reloaded.listApprovedMediaIds("profile-c")).toEqual([]);
  });

  it("makes duplicate approve and remove calls idempotent", () => {
    const repository = createLocalApprovalRepository(memoryStorage().storage);
    repository.approve("profile-a", "media-a");
    repository.approve("profile-a", "media-a");
    expect(repository.listApprovedMediaIds("profile-a")).toEqual(["media-a"]);

    repository.remove("profile-a", "media-a");
    repository.remove("profile-a", "media-a");
    expect(repository.listApprovedMediaIds("profile-a")).toEqual([]);
  });

  it("deduplicates stored IDs without crossing profiles", () => {
    const storage = memoryStorage(
      JSON.stringify({ version: 1, profiles: { "profile-a": ["media-a", "media-a"], "profile-b": ["media-b"] } }),
    );
    const repository = createLocalApprovalRepository(storage.storage);

    expect(repository.listApprovedMediaIds("profile-a")).toEqual(["media-a"]);
    expect(repository.listApprovedMediaIds("profile-b")).toEqual(["media-b"]);
  });

  it("ignores malformed and unknown-version data rather than exposing IDs", () => {
    for (const value of [
      "{malformed",
      JSON.stringify({ version: 2, profiles: { "profile-a": ["hidden-media"] } }),
      JSON.stringify({ version: 1, profiles: { "profile-a": "not-an-ID-list" } }),
    ]) {
      const repository = createLocalApprovalRepository(memoryStorage(value).storage);
      expect(repository.listApprovedMediaIds("profile-a")).toEqual([]);
      expect(repository.listApprovedMediaIds("profile-b")).toEqual([]);
    }
  });

  it("rejects whitespace-only profile and media IDs in stored data", () => {
    const invalidDocuments = [
      JSON.stringify({ version: 1, profiles: { "profile-a": ["media-a", "   "] } }),
      JSON.stringify({
        version: 1,
        profiles: { "   ": ["hidden-media"], "profile-a": ["media-a"] },
      }),
    ];

    for (const value of invalidDocuments) {
      const repository = createLocalApprovalRepository(memoryStorage(value).storage);
      expect(repository.listApprovedMediaIds("profile-a")).toEqual([]);
    }
  });

  it("propagates storage read denial instead of returning empty state", () => {
    const storage = memoryStorage();
    const repository = createLocalApprovalRepository(storage.storage);
    const denied = new Error("read denied");
    storage.failRead(denied);

    expect(() => repository.listApprovedMediaIds("profile-a")).toThrow(denied);
    expect(() => repository.approve("profile-a", "media-a")).toThrow(denied);
  });

  it("propagates failed writes and preserves the prior approval state", () => {
    const storage = memoryStorage();
    const repository = createLocalApprovalRepository(storage.storage);
    repository.approve("profile-a", "media-a");
    const before = storage.storedValue();
    const denied = new Error("write denied");
    storage.failWrite(denied);

    expect(() => repository.remove("profile-a", "media-a")).toThrow(denied);
    expect(storage.storedValue()).toBe(before);
    expect(repository.listApprovedMediaIds("profile-a")).toEqual(["media-a"]);
  });
});
