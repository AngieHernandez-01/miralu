import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { LandingPage } from "./LandingPage";
import { App } from "../App";
import { createLocalApprovalRepository } from "../approval-repository";

function createTestApprovalRepository() {
  let raw: string | null = null;
  return createLocalApprovalRepository({
    getItem: () => raw,
    setItem: (_key, next) => {
      raw = next;
    },
  });
}

describe("LandingPage", () => {
  it("explains Miralú clearly and gates access behind sign-in and registration", () => {
    const html = renderToStaticMarkup(
      <LandingPage onOpenAuth={() => {}} />,
    );

    expect(html).toContain("Miralú");
    expect(html).toContain("Iniciar sesión");
    expect(html).toContain("Registrarse");
    expect(html).toContain("Crear cuenta gratis");
    expect(html).not.toContain("Probar demo sin cuenta");
    expect(html).toContain("Actividades Montessori + taller propio");
    expect(html).not.toContain("16 actividades");
    expect(html).not.toContain("6 cuentos");
    expect(html).toContain('href="https://angiehernandez.dev/"');
    expect(html).toContain("Espacio Adulto");
    expect(html).toContain("Modo Niño");
    expect(html).not.toContain("✨");
  });

  it("renders LandingPage from App when initialView is set to landing", () => {
    const html = renderToStaticMarkup(
      <App
        repository={createTestApprovalRepository()}
        initialView="landing"
      />,
    );

    expect(html).toContain("Iniciar sesión");
    expect(html).toContain("Registrarse");
    expect(html).toContain("Crear cuenta gratis");
  });
});
