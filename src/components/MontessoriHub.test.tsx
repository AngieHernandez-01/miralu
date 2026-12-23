import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { MontessoriHub } from "./MontessoriHub";

describe("MontessoriHub UI", () => {
  it("presents all eight Montessori learning activities across areas with no external links or gamification", () => {
    const markup = renderToStaticMarkup(
      createElement(MontessoriHub, { profileLabel: "Luna" }),
    );

    expect(markup).toContain("Rincón Montessori de Luna");
    expect(markup).toContain("Libro de colorear");
    expect(markup).toContain("La Torre Rosa");
    expect(markup).toContain("Letras y números de lija");
    expect(markup).toContain("¿Dónde va cada cosa?");
    expect(markup).toContain("Contar con semillas");
    expect(markup).toContain("Vocales y letras");
    expect(markup).toContain("Secuencias y patrones");
    expect(markup).toContain("Memorama de naturaleza");
    expect(markup).toContain("Rompecabezas de madera");
    expect(markup).toContain("Encaje de formas");
    expect(markup).toContain("Clasificar colores");
    expect(markup).toContain("Ciclos de la naturaleza");
    expect(markup).toContain("Degradado de tonos");
    expect(markup).toContain("Campanas Montessori");
    expect(markup).toContain("Respira con la nube");
    expect(markup).toContain("Todas");
    expect(markup).toContain("Matemáticas y lógica");
    expect(markup).toContain("Ciencia y astronomía");
    expect(markup).toContain("Sensorial y memoria");
    expect(markup).toContain("Vida práctica y calma");
    expect(markup).not.toMatch(/<a\b/i);
    expect(markup).not.toMatch(/puntos|racha|tiempo/i);
  });
});
