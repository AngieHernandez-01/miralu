import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { createLocalApprovalRepository } from "./approval-repository";
import { App, ChildLibrary } from "./App";
import { LOCAL_PROFILES, SAMPLE_CATALOG } from "./library-controller";

function memoryRepository(readError?: Error, approvedIds: string[] = []) {
  let value: string | null = approvedIds.length
    ? JSON.stringify({ version: 1, profiles: { [LOCAL_PROFILES[0].id]: approvedIds } })
    : null;
  return createLocalApprovalRepository({
    getItem() {
      if (readError) throw readError;
      return value;
    },
    setItem(_key: string, next: string) {
      value = next;
    },
  });
}

describe("local approval library UI", () => {
  it("shows the active fictional profile and each adult approval status", () => {
    const [firstItem, secondItem] = SAMPLE_CATALOG;
    const markup = renderToStaticMarkup(
      createElement(App, {
        repository: memoryRepository(undefined, [firstItem.id]),
      }),
    );

    expect(markup).toContain(`Active profile: ${LOCAL_PROFILES[0].label}`);
    expect(markup).toContain(`1 approved item for ${LOCAL_PROFILES[0].label}`);
    expect(markup).toContain(`Approved for ${LOCAL_PROFILES[0].label}`);
    expect(markup).toContain(`Not approved for ${LOCAL_PROFILES[0].label}`);
    expect(markup).toContain(firstItem.title);
    expect(markup).toContain(secondItem.title);
  });

  it("starts with a compact adult catalog and a collapsed labelled preview", () => {
    const markup = renderToStaticMarkup(
      createElement(App, { repository: memoryRepository() }),
    );

    expect(markup).toContain(`0 approved items for ${LOCAL_PROFILES[0].label}`);
    expect(markup).toContain(`Approve ${SAMPLE_CATALOG[0].title} for ${LOCAL_PROFILES[0].label}`);
    expect(markup).toContain(`Preview video for ${SAMPLE_CATALOG[0].title}`);
    expect(markup).toContain('aria-expanded="false"');
    expect(markup).not.toMatch(/<video\b/i);
    expect(markup).not.toContain(SAMPLE_CATALOG[0].activityPrompt);
  });

  it("keeps read-error summary unavailable, disables writes, and emits one alert", () => {
    const markup = renderToStaticMarkup(
      createElement(App, {
        repository: memoryRepository(new Error("storage denied")),
      }),
    );

    expect(markup).toContain("Approval count unavailable");
    expect(markup).not.toContain("0 approved items");
    expect(markup).toContain("Approval status unavailable");
    expect(markup.match(/role="alert"/g)).toHaveLength(1);
    expect(markup).toMatch(/<button[^>]*disabled/);
    expect(markup).not.toMatch(/<video\b/i);
  });

  it("renders only approved playable child cards, with no player before selection", () => {
    const [firstItem, secondItem] = SAMPLE_CATALOG;
    const markup = renderToStaticMarkup(
      createElement(ChildLibrary, {
        profileId: LOCAL_PROFILES[0].id,
        profileLabel: LOCAL_PROFILES[0].label,
        items: [firstItem, secondItem],
      }),
    );
    const childRegion = markup.match(/<section[^>]*>[\s\S]*?<\/section>/)?.[0] ?? "";

    expect(childRegion).toContain(firstItem.title);
    expect(childRegion).toContain(secondItem.title);
    expect(childRegion.match(/<button\b/g)).toHaveLength(2);
    expect(childRegion).not.toMatch(/<(?:video|source)\b/i);
    expect(childRegion).toContain("Open video");
    expect(childRegion).not.toMatch(/<(?:a|input|select|iframe)\b/i);
  });

  it("shows an empty child state with no player when the profile has no approvals", () => {
    const markup = renderToStaticMarkup(
      createElement(App, { repository: memoryRepository(), initialMode: "child" }),
    );

    expect(markup).toContain("No approved videos are available for this profile.");
    expect(markup).not.toMatch(/<(?:video|source)\b/i);
  });

  it("shows read errors without playable child items", () => {
    const markup = renderToStaticMarkup(
      createElement(App, {
        repository: memoryRepository(new Error("storage denied")),
        initialMode: "child",
      }),
    );

    expect(markup).toContain("Local approvals could not be read. No items are shown.");
    expect(markup).not.toContain(SAMPLE_CATALOG[0].title);
    expect(markup).not.toMatch(/<(?:video|source)\b/i);
  });

  it("offers only a card for approved catalog IDs", () => {
    const [firstItem] = SAMPLE_CATALOG;
    const markup = renderToStaticMarkup(
      createElement(App, {
        repository: memoryRepository(undefined, [firstItem.id]),
        initialMode: "child",
      }),
    );

    expect(markup).toContain(firstItem.title);
    expect(markup).toContain("Open video");
    expect(markup).not.toContain(SAMPLE_CATALOG[1].title);
    expect(markup).not.toMatch(/<(?:video|source)\b/i);
  });

  it("assigns two distinct local clip URLs to the sample catalog", () => {
    const [paperGarden, colorShapes] = SAMPLE_CATALOG;

    expect(paperGarden.videoUrl).toBeTruthy();
    expect(colorShapes.videoUrl).toBeTruthy();
    expect(colorShapes.videoUrl).not.toBe(paperGarden.videoUrl);
  });
});
