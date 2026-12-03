import { describe, expect, it } from "vitest";
import { createLocalApprovalRepository } from "./approval-repository";
import {
  createLocalLibraryController,
  LOCAL_PROFILES,
  SAMPLE_CATALOG,
} from "./library-controller";

function memoryRepository(writeError?: Error) {
  let value: string | null = null;
  return createLocalApprovalRepository({
    getItem: () => value,
    setItem(_key: string, next: string) {
      if (writeError) throw writeError;
      value = next;
    },
  });
}

describe("local library controller", () => {
  it("isolates approvals by profile and removes the selected profile's item", () => {
    const controller = createLocalLibraryController(memoryRepository());
    const [firstItem, secondItem] = SAMPLE_CATALOG;
    const [firstProfile, secondProfile] = LOCAL_PROFILES;

    controller.approve(firstItem.id);
    expect(controller.snapshot().approvedItems).toEqual([firstItem]);

    controller.selectProfile(secondProfile.id);
    expect(controller.snapshot().approvedItems).toEqual([]);
    controller.approve(secondItem.id);
    expect(controller.snapshot().approvedItems).toEqual([secondItem]);

    controller.selectProfile(firstProfile.id);
    expect(controller.snapshot().approvedItems).toEqual([firstItem]);
    controller.remove(firstItem.id);
    expect(controller.snapshot().approvedItems).toEqual([]);
  });

  it("does not report a failed approval write as success", () => {
    const controller = createLocalLibraryController(
      memoryRepository(new Error("storage denied")),
    );
    const [firstItem] = SAMPLE_CATALOG;

    controller.approve(firstItem.id);
    const state = controller.snapshot();
    expect(state.approvedItems).toEqual([]);
    expect(state.feedback?.kind).toBe("error");
    expect(state.feedback?.message).toContain("could not be saved");
  });
});
