import { describe, expect, it } from "vitest";
import indexHtml from "../index.html?raw";
import manifestRaw from "../public/manifest.webmanifest?raw";
import robotsRaw from "../public/robots.txt?raw";
import faviconRaw from "../public/favicon.svg?raw";

const publicPngAssets = import.meta.glob("../public/*.png");

describe("SEO & PWA metadata and static assets", () => {
  it("declares core SEO, Open Graph, Twitter Card, PWA links, and valid JSON-LD in index.html", () => {
    expect(indexHtml).toContain('<html lang="es">');
    expect(indexHtml).toContain('name="description"');
    expect(indexHtml).toContain('name="robots"');
    expect(indexHtml).toContain('property="og:title"');
    expect(indexHtml).toContain('property="og:description"');
    expect(indexHtml).toContain('property="og:image" content="/og-image.png"');
    expect(indexHtml).toContain('name="twitter:card" content="summary_large_image"');
    expect(indexHtml).toContain('rel="manifest" href="/manifest.webmanifest"');
    expect(indexHtml).toContain('rel="apple-touch-icon"');
    expect(indexHtml).toContain("<noscript>");

    const jsonLdMatch = indexHtml.match(
      /<script type="application\/ld\+json">([\s\S]*?)<\/script>/,
    );
    expect(jsonLdMatch).not.toBeNull();
    const schema = JSON.parse(jsonLdMatch![1]);
    expect(schema["@context"]).toBe("https://schema.org");
    expect(schema["@type"]).toBe("WebApplication");
    expect(schema.name).toBe("Miralú");
    expect(schema.inLanguage).toBe("es");
  });

  it("provides a valid PWA manifest, robots.txt, SVG favicon, and all referenced PNG assets", () => {
    const manifest = JSON.parse(manifestRaw) as {
      name: string;
      short_name: string;
      display: string;
      icons: Array<{ src: string; sizes: string; type: string }>;
    };

    expect(manifest.short_name).toBe("Miralú");
    expect(manifest.display).toBe("standalone");
    expect(manifest.icons.length).toBeGreaterThanOrEqual(3);

    for (const icon of manifest.icons) {
      const key = `../public${icon.src}`;
      expect(publicPngAssets[key]).toBeDefined();
    }

    expect(publicPngAssets["../public/apple-touch-icon.png"]).toBeDefined();
    expect(publicPngAssets["../public/og-image.png"]).toBeDefined();
    expect(robotsRaw).toContain("User-agent: *");
    expect(faviconRaw).toContain("<svg");
  });
});
