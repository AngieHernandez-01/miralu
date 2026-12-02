import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { App } from "./App";

describe("Miralú development shell", () => {
  it("identifies the local-only state without suggesting unavailable controls", () => {
    const markup = renderToStaticMarkup(createElement(App));

    expect(markup).toContain("<main");
    expect(markup).toContain("<h1");
    expect(markup).toContain("Local development shell only");
    expect(markup).toContain("No sign-in, video playback, or catalog is configured.");
    expect(markup).not.toMatch(/<(?:a|button|video)\b/i);
  });
});
