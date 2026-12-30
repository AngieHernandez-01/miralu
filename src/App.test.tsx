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
  it("shows the active fictional profile and each adult approval status in Spanish", () => {
    const [firstItem, secondItem] = SAMPLE_CATALOG;
    const markup = renderToStaticMarkup(
      createElement(App, {
        repository: memoryRepository(undefined, [firstItem.id]),
      }),
    );

    expect(markup).toContain(`Perfil activo: ${LOCAL_PROFILES[0].label}`);
    expect(markup).toContain(`1 video aprobado para ${LOCAL_PROFILES[0].label}`);
    expect(markup).toContain(`Aprobado para ${LOCAL_PROFILES[0].label}`);
    expect(markup).toContain(`No aprobado para ${LOCAL_PROFILES[0].label}`);
    expect(markup).toContain(firstItem.title);
    expect(markup).toContain(secondItem.title);
  });

  it("starts with a compact adult catalog and a collapsed labelled preview", () => {
    const markup = renderToStaticMarkup(
      createElement(App, { repository: memoryRepository() }),
    );

    expect(markup).toContain(`0 videos aprobados para ${LOCAL_PROFILES[0].label}`);
    expect(markup).toContain(`aria-label="Aprobar ${SAMPLE_CATALOG[0].title} para ${LOCAL_PROFILES[0].label}"`);
    expect(markup).toContain(">Aprobar</button>");
    expect(markup).toContain(`Ver vista previa de ${SAMPLE_CATALOG[0].title}`);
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

    expect(markup).toContain("Conteo de aprobaciones no disponible");
    expect(markup).not.toContain("0 videos aprobados");
    expect(markup).toContain("Estado de aprobación no disponible");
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
    expect(childRegion).toContain(`data-cover="${firstItem.id}"`);
    expect(childRegion).toContain(`data-cover="${secondItem.id}"`);
    expect(childRegion).not.toMatch(/<(?:video|source)\b/i);
    expect(childRegion).toContain("Ver video");
    expect(childRegion).not.toMatch(/<(?:a|input|select|iframe)\b/i);
  });

  it("shows an empty child state with no player when the profile has no approvals", () => {
    const markup = renderToStaticMarkup(
      createElement(App, { repository: memoryRepository(), initialMode: "child" }),
    );

    expect(markup).toContain("No hay videos aprobados para este perfil.");
    expect(markup).not.toMatch(/<(?:video|source)\b/i);
  });

  it("shows read errors without playable child items", () => {
    const markup = renderToStaticMarkup(
      createElement(App, {
        repository: memoryRepository(new Error("storage denied")),
        initialMode: "child",
      }),
    );

    expect(markup).toContain("No se pudieron leer las aprobaciones locales. No se muestran videos.");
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
    expect(markup).toContain("Ver video");
    expect(markup).not.toContain(SAMPLE_CATALOG[1].title);
    expect(markup).not.toMatch(/<(?:video|source)\b/i);
  });

  it("assigns distinct local clip URLs across the 15 original Miralú videos", () => {
    expect(SAMPLE_CATALOG).toHaveLength(15);
    const urls = new Set(SAMPLE_CATALOG.map((item) => item.videoUrl));
    expect(urls.size).toBe(15);
    expect(SAMPLE_CATALOG[0].title).toBe("Lulo, el caracol que escuchó la lluvia");
  });

  it("renders Videos and Perfiles sections in adult mode with create and rename controls", () => {
    const markup = renderToStaticMarkup(
      createElement(App, {
        repository: memoryRepository(),
        initialAdultSection: "profiles",
      }),
    );

    expect(markup).toContain("Catálogo");
    expect(markup).toContain("Agregar video");
    expect(markup).toContain("Perfiles");
    expect(markup).toContain("Crear perfil");
    expect(markup).toContain("Renombrar");
    expect(markup).toContain(LOCAL_PROFILES[0].label);
  });

  it("renders the simplified Agregar video form supporting YouTube and direct URLs", () => {
    const markup = renderToStaticMarkup(
      createElement(App, {
        repository: memoryRepository(),
        initialAdultSection: "add",
      }),
    );

    expect(markup).toContain("Agregar video");
    expect(markup).toContain("Pega el enlace del video");
    expect(markup).toContain("YouTube");
    expect(markup).toContain("Actividad al terminar");
  });

  it("keeps child mode completely separated from adult navigation chrome", () => {
    const [firstItem] = SAMPLE_CATALOG;
    const markup = renderToStaticMarkup(
      createElement(App, {
        repository: memoryRepository(undefined, [firstItem.id]),
        initialMode: "child",
      }),
    );

    expect(markup).not.toContain("Agregar video");
    expect(markup).not.toContain("Espacio adulto");
    expect(markup).toContain(firstItem.title);
    expect(markup).toContain("Salir");
  });

  it("renders the Dispositivos section in adult mode with pairing code and revocation controls", () => {
    const markup = renderToStaticMarkup(
      createElement(App, {
        repository: memoryRepository(),
        initialAdultSection: "devices",
      }),
    );

    expect(markup).toContain("Dispositivos");
    expect(markup).toContain("Generar código");
    expect(markup).toContain("Vincular dispositivo");
    expect(markup).toContain("Dispositivos vinculados");
  });

  it("unifies Videos, Actividades, and Juegos inside Catálogo and removes standalone Juegos nav", () => {
    const videosMarkup = renderToStaticMarkup(
      createElement(App, {
        repository: memoryRepository(),
        initialAdultSection: "videos",
        initialCatalogTab: "videos",
      }),
    );

    const sidebarNav =
      videosMarkup.match(/<nav class="sidebar-nav"[\s\S]*?<\/nav>/)?.[0] ?? "";
    expect(sidebarNav).toContain("Catálogo");
    expect(sidebarNav).not.toContain("Juegos");

    const catalogTabs =
      videosMarkup.match(/aria-label="Divisiones del catálogo"[\s\S]*?<\/div>/)?.[0] ?? "";
    expect(catalogTabs).toContain("Videos");
    expect(catalogTabs).toContain("Actividades");
    expect(catalogTabs).toContain("Juegos");
  });
});
