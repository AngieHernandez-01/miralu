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
  it("renders adult controls and a pre-approval video preview with its prompt", () => {
    const markup = renderToStaticMarkup(
      createElement(App, { repository: memoryRepository() }),
    );

    expect(markup).toContain("Fictional sample profiles");
    expect(markup).toContain("Profile for this local preview");
    expect(markup).toContain("No sign-in, accounts, or backend are configured.");
    expect(markup).toContain(`Approve ${SAMPLE_CATALOG[0].title} for ${LOCAL_PROFILES[0].label}`);
    expect(markup).toContain(`Approve ${SAMPLE_CATALOG[1].title} for ${LOCAL_PROFILES[0].label}`);
    expect(markup.match(/<video\b/g)).toHaveLength(1);
    expect(markup).toMatch(/<video\b[^>]*controls/);
    expect(markup).not.toMatch(/<video\b[^>]*(?:autoplay|loop)/);
    expect(markup).toContain(SAMPLE_CATALOG[0].activityPrompt);
    expect(markup.match(/Draw a leaf and a flower\./g)).toHaveLength(1);
    expect(markup).not.toMatch(/<(?:a|iframe)\b/i);
  });

  it("renders only the approved local child video and withholds the activity until completion", () => {
    const [firstItem, secondItem] = SAMPLE_CATALOG;
    const markup = renderToStaticMarkup(
      createElement(ChildLibrary, {
        profileId: LOCAL_PROFILES[0].id,
        profileLabel: LOCAL_PROFILES[0].label,
        items: [firstItem],
      }),
    );
    const childRegion = markup.match(/<section[^>]*>[\s\S]*?<\/section>/)?.[0] ?? "";

    expect(childRegion).toContain(firstItem.title);
    expect(childRegion).not.toContain(secondItem.title);
    expect(childRegion.match(/<video\b/g)).toHaveLength(1);
    expect(childRegion).toMatch(/<video\b[^>]*controls/);
    expect(childRegion).toMatch(/<video\b[^>]*playsinline/i);
    expect(childRegion).not.toMatch(/<video\b[^>]*(?:autoplay|loop)/);
    expect(childRegion).not.toContain(firstItem.activityPrompt);
    expect(childRegion).not.toMatch(/<(?:button|a|input|select|iframe)\b/i);
  });

  it("keeps the local mode switch outside the child region and shows an empty state", () => {
    const markup = renderToStaticMarkup(
      createElement(App, { repository: memoryRepository(), initialMode: "child" }),
    );
    const modeSwitch = markup.indexOf('aria-label="Local preview mode"');
    const childRegion = markup.indexOf('aria-labelledby="child-library-title"');

    expect(modeSwitch).toBeGreaterThanOrEqual(0);
    expect(modeSwitch).toBeLessThan(childRegion);
    expect(markup).toContain("No items are approved for this profile yet.");
    expect(markup).not.toMatch(/<video\b/i);
  });

  it("shows read errors without approved rows", () => {
    const markup = renderToStaticMarkup(
      createElement(App, {
        repository: memoryRepository(new Error("storage denied")),
        initialMode: "child",
      }),
    );

    expect(markup).toContain("Local approvals could not be read. No items are shown.");
    expect(markup).not.toContain(SAMPLE_CATALOG[0].title);
    expect(markup).not.toMatch(/<video\b/i);
  });

  it("offers a child player only for approved catalog IDs", () => {
    const [firstItem] = SAMPLE_CATALOG;
    const markup = renderToStaticMarkup(
      createElement(App, {
        repository: memoryRepository(undefined, [firstItem.id]),
        initialMode: "child",
      }),
    );

    expect(markup).toContain(firstItem.title);
    expect(markup).toMatch(/<video\b[^>]*controls/);
    expect(markup).not.toContain(SAMPLE_CATALOG[1].title);
  });
});
