import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { MontessoriHub } from "./MontessoriHub";

describe("MontessoriHub UI", () => {
  it("presents all four calm Montessori activities with no external links or gamification", () => {
    const markup = renderToStaticMarkup(
      createElement(MontessoriHub, { profileLabel: "Luna" }),
    );

    expect(markup).toContain("Actividades tranquilas para Luna");
    expect(markup).toContain("Encaje de formas");
    expect(markup).toContain("Clasificar colores");
    expect(markup).toContain("Rompecabezas de madera");
    expect(markup).toContain("Taller de dibujo");
    expect(markup).not.toMatch(/<a\b/i);
    expect(markup).not.toMatch(/puntos|racha|tiempo/i);
  });
});
