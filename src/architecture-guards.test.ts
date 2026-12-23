import { describe, expect, it } from "vitest";
import indexHtml from "../index.html?raw";

const allSourceModules = import.meta.glob("./**/*.{ts,tsx}", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

const prodSourceEntries = Object.entries(allSourceModules).filter(
  ([file]) => !/\.test\.(ts|tsx)$/.test(file),
);

const domainPureEntries = prodSourceEntries.filter(([file]) => {
  const rel = file.replace(/^\.\//, "");
  return (
    /^[^/]+-repository\.ts$/.test(rel) ||
    rel === "session-routine.ts" ||
    rel === "playback-state.ts" ||
    rel === "parental-gate.ts" ||
    /^montessori\/.*-data\.ts$/.test(rel)
  );
});

describe("architecture, security, and design guard tests", () => {
  it("never exposes service-role keys, private keys, or hardcoded secrets in client source", () => {
    const forbiddenPatterns: { label: string; regex: RegExp }[] = [
      { label: "service_role token", regex: /service_role|SUPABASE_SERVICE_ROLE/i },
      { label: "PEM private key", regex: /-----BEGIN [A-Z ]*PRIVATE KEY-----/ },
      {
        label: "hardcoded Google/Stripe secret",
        regex: /\b(AIza[0-9A-Za-z_-]{35}|sk_live_[0-9A-Za-z]+)\b/,
      },
    ];

    const violations: string[] = [];
    for (const [file, content] of prodSourceEntries) {
      for (const { label, regex } of forbiddenPatterns) {
        if (regex.test(content)) {
          violations.push(`${file}: ${label}`);
        }
      }
    }
    expect(violations).toEqual([]);
  });

  it("never loads external font CDNs or third-party script CDNs (MIR-P-006)", () => {
    const externalCdn =
      /fonts\.googleapis\.com|fonts\.gstatic\.com|cdn\.jsdelivr\.net|unpkg\.com/i;
    const violations: string[] = [];

    if (externalCdn.test(indexHtml)) {
      violations.push("index.html");
    }
    for (const [file, content] of prodSourceEntries) {
      if (externalCdn.test(content)) {
        violations.push(file);
      }
    }

    expect(violations).toEqual([]);
  });

  it("never uses AI/Gemini-style 4-pointed Sparkle icons or sparkle emoji in UI source", () => {
    const sparklePattern = /\bSparkles?\b|✨/;
    const violations = prodSourceEntries
      .filter(([, content]) => sparklePattern.test(content))
      .map(([file]) => file);

    expect(violations).toEqual([]);
  });

  it("never leaves stray console.log or console.debug calls in production source", () => {
    const consolePattern = /\bconsole\.(log|debug)\s*\(/;
    const violations = prodSourceEntries
      .filter(([, content]) => consolePattern.test(content))
      .map(([file]) => file);

    expect(violations).toEqual([]);
  });

  it("keeps pure domain and repository modules decoupled from React and UI components", () => {
    expect(domainPureEntries.length).toBeGreaterThanOrEqual(8);
    const forbiddenImports = /from\s+["'](react|react-dom|\.\.?\/components\/)/;
    const violations = domainPureEntries
      .filter(([, content]) => forbiddenImports.test(content))
      .map(([file]) => file);

    expect(violations).toEqual([]);
  });

  it("keeps ChildLibrary free of search inputs and direct unguarded external links", () => {
    const childLibraryContent = allSourceModules["./components/ChildLibrary.tsx"] ?? "";
    expect(childLibraryContent.length).toBeGreaterThan(0);
    expect(childLibraryContent).not.toMatch(/<input\b/i);
    expect(childLibraryContent).not.toMatch(/target=["']_blank["']/i);
    expect(childLibraryContent).not.toMatch(/<a\b/i);
  });
});
