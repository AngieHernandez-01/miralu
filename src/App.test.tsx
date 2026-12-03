import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { createLocalApprovalRepository } from "./approval-repository";
import { App, ChildLibrary } from "./App";
import { LOCAL_PROFILES, SAMPLE_CATALOG } from "./library-controller";

function memoryRepository(readError?: Error) {
  let value: string | null = null;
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
  it("renders adult controls with an explicit local-only boundary", () => {
    const markup = renderToStaticMarkup(
      createElement(App, { repository: memoryRepository() }),
    );

    expect(markup).toContain("Fictional sample profiles");
    expect(markup).toContain("Profile for this local preview");
    expect(markup).toContain("No sign-in, real media, or playback is configured.");
    expect(markup).toContain(`Approve ${SAMPLE_CATALOG[0].title} for ${LOCAL_PROFILES[0].label}`);
    expect(markup).toContain(`Approve ${SAMPLE_CATALOG[1].title} for ${LOCAL_PROFILES[0].label}`);
    expect(markup).not.toMatch(/<(?:a|video|audio|iframe)\b/i);
  });

  it("renders the child library read-only with only approved catalog records", () => {
    const [firstItem, secondItem] = SAMPLE_CATALOG;
    const markup = renderToStaticMarkup(
      createElement(ChildLibrary, {
        profileLabel: LOCAL_PROFILES[0].label,
        items: [firstItem],
      }),
    );
    const childRegion = markup.match(/<section[^>]*>[\s\S]*?<\/section>/)?.[0] ?? "";

    expect(childRegion).toContain(firstItem.title);
    expect(childRegion).toContain(firstItem.activityPrompt);
    expect(childRegion).not.toContain(secondItem.title);
    expect(childRegion).not.toMatch(/<(?:button|a|video|audio|input|select)\b/i);
    expect(markup).toContain("No media is attached; playback is unavailable.");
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
  });
});
