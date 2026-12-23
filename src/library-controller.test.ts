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
    expect(state.feedback?.message).toContain("No se pudo guardar");
  });

  it("creates and renames profiles while preserving per-profile approvals", () => {
    const controller = createLocalLibraryController(memoryRepository());
    const [firstItem] = SAMPLE_CATALOG;

    controller.approve(firstItem.id);
    const created = controller.createProfile("Sofía");
    expect(created).toBe(true);

    const afterCreate = controller.snapshot();
    expect(afterCreate.selectedProfile.label).toBe("Sofía");
    expect(afterCreate.approvedItems).toEqual([]);
    expect(afterCreate.feedback?.kind).toBe("status");

    const renamed = controller.renameProfile(afterCreate.selectedProfile.id, "Sofía M.");
    expect(renamed).toBe(true);
    expect(controller.snapshot().selectedProfile.label).toBe("Sofía M.");

    controller.selectProfile(LOCAL_PROFILES[0].id);
    expect(controller.snapshot().approvedItems).toEqual([firstItem]);
  });

  it("reports a calm Spanish validation error when creating an invalid profile name", () => {
    const controller = createLocalLibraryController(memoryRepository());

    expect(controller.createProfile("   ")).toBe(false);
    const state = controller.snapshot();
    expect(state.feedback?.kind).toBe("error");
    expect(state.profiles).toHaveLength(LOCAL_PROFILES.length);
  });

  it("adds a YouTube URL with minimal input and approves it for the active profile", () => {
    const controller = createLocalLibraryController(memoryRepository());

    const added = controller.addVideo(
      {
        title: "Cuento del bosque",
        videoUrl: "https://www.youtube.com/watch?v=abc123XYZ_-",
      },
      true,
    );

    expect(added).toBe(true);
    const state = controller.snapshot();
    expect(state.catalog).toHaveLength(SAMPLE_CATALOG.length + 1);
    expect(state.approvedItems.map((item) => item.title)).toContain("Cuento del bosque");
    expect(state.approvedCountByProfile[LOCAL_PROFILES[0].id]).toBe(1);
    expect(state.feedback?.kind).toBe("status");
  });

  it("rejects invalid non-video URLs in addVideo without modifying the catalog", () => {
    const controller = createLocalLibraryController(memoryRepository());

    const added = controller.addVideo({
      title: "Enlace roto",
      videoUrl: "https://example.com/solo-texto",
    });

    expect(added).toBe(false);
    const state = controller.snapshot();
    expect(state.catalog).toHaveLength(SAMPLE_CATALOG.length);
    expect(state.feedback?.kind).toBe("error");
  });

  it("deletes a parent-added video and cleans up its approvals across profiles, while protecting built-in videos", () => {
    const controller = createLocalLibraryController(memoryRepository());
    const [firstProfile, secondProfile] = LOCAL_PROFILES;

    controller.addVideo(
      {
        title: "Prueba familiar",
        videoUrl: "https://youtu.be/abc123XYZ_-",
      },
      true,
    );
    const added = controller.snapshot().catalog.find((i) => i.title === "Prueba familiar")!;
    controller.selectProfile(secondProfile.id);
    controller.approve(added.id);
    expect(controller.snapshot().approvedCountByProfile[firstProfile.id]).toBe(1);
    expect(controller.snapshot().approvedCountByProfile[secondProfile.id]).toBe(1);

    // Cannot delete built-in curated catalog videos
    expect(controller.deleteVideo(SAMPLE_CATALOG[0].id)).toBe(false);
    expect(controller.snapshot().feedback?.kind).toBe("error");

    // Can delete parent-added video and approvals are cleaned across profiles
    expect(controller.deleteVideo(added.id)).toBe(true);
    const after = controller.snapshot();
    expect(after.catalog.some((i) => i.id === added.id)).toBe(false);
    expect(after.approvedCountByProfile[firstProfile.id]).toBe(0);
    expect(after.approvedCountByProfile[secondProfile.id]).toBe(0);
    expect(after.feedback?.kind).toBe("status");
  });

  it("creates and deletes custom categories via controller and exposes them in snapshot", () => {
    const controller = createLocalLibraryController(memoryRepository());

    const created = controller.addCategory("Educación");
    expect(created).not.toBeNull();
    expect(controller.snapshot().categories.some((c) => c.label === "Educación")).toBe(true);

    expect(controller.deleteCategory(created!.id)).toBe(true);
    expect(controller.snapshot().categories.some((c) => c.id === created!.id)).toBe(false);
  });

  it("updates custom videos, renames custom categories, and deletes non-last profiles", () => {
    const controller = createLocalLibraryController(memoryRepository());
    const cat = controller.addCategory("Musica");
    expect(cat).not.toBeNull();
    expect(controller.renameCategory(cat!.id, "Música")).toBe(true);
    expect(controller.snapshot().categories.find((c) => c.id === cat!.id)?.label).toBe("Música");

    controller.addVideo(
      {
        title: "Canción",
        videoUrl: "https://youtu.be/abc123XYZ_-",
        category: cat!.id,
      },
      true,
    );
    const added = controller.snapshot().catalog.find((i) => i.title === "Canción")!;
    expect(controller.updateVideo(added.id, { title: "Canción de cuna", durationLabel: "2:10" })).toBe(true);
    expect(controller.snapshot().catalog.find((i) => i.id === added.id)?.title).toBe("Canción de cuna");
    expect(controller.snapshot().approvedItems.some((i) => i.id === added.id)).toBe(true);

    // Delete second profile cleanly
    expect(controller.deleteProfile(LOCAL_PROFILES[1].id)).toBe(true);
    expect(controller.snapshot().profiles).toHaveLength(1);
    // Deleting the last profile fails gracefully
    expect(controller.deleteProfile(LOCAL_PROFILES[0].id)).toBe(false);
    expect(controller.snapshot().feedback?.kind).toBe("error");
  });

  it("approves and unapproves an entire series in one click for the active profile", () => {
    const controller = createLocalLibraryController(memoryRepository());
    const gardenItems = SAMPLE_CATALOG.filter((i) => i.seriesTitle === "Pequeño Jardín");
    expect(gardenItems.length).toBeGreaterThanOrEqual(2);

    expect(controller.setSeriesApproval("Pequeño Jardín", true)).toBe(true);
    const afterApprove = controller.snapshot();
    for (const item of gardenItems) {
      expect(afterApprove.approvedItems.some((a) => a.id === item.id)).toBe(true);
    }

    expect(controller.setSeriesApproval("Pequeño Jardín", false)).toBe(true);
    const afterRemove = controller.snapshot();
    for (const item of gardenItems) {
      expect(afterRemove.approvedItems.some((a) => a.id === item.id)).toBe(false);
    }
  });
});
