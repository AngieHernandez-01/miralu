import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const ROOT_DIR = process.cwd();
const SRC_DIR = path.join(ROOT_DIR, "src");

function collectFiles(dir: string, predicate: (filePath: string) => boolean): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectFiles(full, predicate));
    } else if (predicate(full)) {
      results.push(full);
    }
  }
  return results;
}

const prodSourceFiles = collectFiles(
  SRC_DIR,
  (file) => /\.(ts|tsx)$/.test(file) && !/\.test\.(ts|tsx)$/.test(file),
);

const domainPureFiles = prodSourceFiles.filter((file) => {
  const rel = path.relative(SRC_DIR, file).replace(/\\/g, "/");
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
      { label: "hardcoded Google/Stripe secret", regex: /\b(AIza[0-9A-Za-z_-]{35}|sk_live_[0-9A-Za-z]+)\b/ },
    ];

    const violations: string[] = [];
    for (const file of prodSourceFiles) {
      const content = fs.readFileSync(file, "utf8");
      for (const { label, regex } of forbiddenPatterns) {
        if (regex.test(content)) {
          violations.push(`${path.relative(ROOT_DIR, file)}: ${label}`);
        }
      }
    }
    expect(violations).toEqual([]);
  });

  it("never loads external font CDNs or third-party script CDNs (MIR-P-006)", () => {
    const filesToCheck = [path.join(ROOT_DIR, "index.html"), ...prodSourceFiles];
    const externalCdn = /fonts\.googleapis\.com|fonts\.gstatic\.com|cdn\.jsdelivr\.net|unpkg\.com/i;
    const violations = filesToCheck
      .filter((file) => externalCdn.test(fs.readFileSync(file, "utf8")))
      .map((file) => path.relative(ROOT_DIR, file));

    expect(violations).toEqual([]);
  });

  it("never uses AI/Gemini-style 4-pointed Sparkle icons or sparkle emoji in UI source", () => {
    const sparklePattern = /\bSparkles?\b|✨/;
    const violations = prodSourceFiles
      .filter((file) => sparklePattern.test(fs.readFileSync(file, "utf8")))
      .map((file) => path.relative(ROOT_DIR, file));

    expect(violations).toEqual([]);
  });

  it("never leaves stray console.log or console.debug calls in production source", () => {
    const consolePattern = /\bconsole\.(log|debug)\s*\(/;
    const violations = prodSourceFiles
      .filter((file) => consolePattern.test(fs.readFileSync(file, "utf8")))
      .map((file) => path.relative(ROOT_DIR, file));

    expect(violations).toEqual([]);
  });

  it("keeps pure domain and repository modules decoupled from React and UI components", () => {
    expect(domainPureFiles.length).toBeGreaterThanOrEqual(8);
    const forbiddenImports = /from\s+["'](react|react-dom|\.\.?\/components\/)/;
    const violations = domainPureFiles
      .filter((file) => forbiddenImports.test(fs.readFileSync(file, "utf8")))
      .map((file) => path.relative(ROOT_DIR, file));

    expect(violations).toEqual([]);
  });

  it("keeps ChildLibrary free of search inputs and direct unguarded external links", () => {
    const childLibraryPath = path.join(SRC_DIR, "components", "ChildLibrary.tsx");
    const content = fs.readFileSync(childLibraryPath, "utf8");
    expect(content).not.toMatch(/<input\b/i);
    expect(content).not.toMatch(/target=["']_blank["']/i);
    expect(content).not.toMatch(/<a\b/i);
  });
});
