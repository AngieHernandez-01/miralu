import { describe, expect, it } from "vitest";
import {
  CLOCK_LEVELS,
  CLOCK_ROUNDS,
  CONTINENT_ANIMALS,
  CONTINENT_LEVELS,
  formatClockDigital,
  FRACTION_CONCEPTS,
  FRACTION_LEVELS,
  FRACTION_ROUNDS,
  getClockHandAngles,
  getClockRoundsForLevel,
  getContinentById,
  getFractionRoundsForLevel,
  getFractionWedgePath,
  getInstrumentsForLevel,
  getPiecesToCompleteWhole,
  INSTRUMENT_FAMILIES,
  INSTRUMENT_LEVELS,
  isCorrectAnimalContinent,
  isCorrectClockOption,
  isCorrectFractionOption,
  isCorrectInstrumentFamily,
  MONTESSORI_CONTINENTS,
  MUSICAL_INSTRUMENTS,
} from "./montessori-world-pack";

describe("montessori-world-pack domain module", () => {
  describe("Los continentes de colores", () => {
    it("defines all 6 Montessori continents with unique ids and colors", () => {
      expect(CONTINENT_LEVELS).toHaveLength(2);
      expect(MONTESSORI_CONTINENTS).toHaveLength(6);
      const ids = new Set(MONTESSORI_CONTINENTS.map((c) => c.id));
      expect(ids).toEqual(
        new Set(["america", "europa", "africa", "asia", "oceania", "antartida"]),
      );
      expect(getContinentById("africa")?.colorName).toBe("Verde");
      expect(getContinentById("asia")?.colorName).toBe("Amarillo");
    });

    it("matches each of the 6 real animals to its authentic continent", () => {
      expect(CONTINENT_ANIMALS).toHaveLength(6);
      expect(isCorrectAnimalContinent("jaguar", "america")).toBe(true);
      expect(isCorrectAnimalContinent("canguro", "oceania")).toBe(true);
      expect(isCorrectAnimalContinent("panda", "asia")).toBe(true);
      expect(isCorrectAnimalContinent("leon", "africa")).toBe(true);
      expect(isCorrectAnimalContinent("pinguino", "antartida")).toBe(true);
      expect(isCorrectAnimalContinent("zorro", "europa")).toBe(true);

      expect(isCorrectAnimalContinent("pinguino", "africa")).toBe(false);
      expect(isCorrectAnimalContinent("desconocido", "america")).toBe(false);
    });
  });

  describe("Familia de instrumentos", () => {
    it("organizes 9 instruments across 3 families and 2 levels", () => {
      expect(INSTRUMENT_FAMILIES).toHaveLength(3);
      expect(INSTRUMENT_LEVELS).toHaveLength(2);
      expect(MUSICAL_INSTRUMENTS).toHaveLength(9);
      expect(getInstrumentsForLevel("facil")).toHaveLength(6);
      expect(getInstrumentsForLevel("medio")).toHaveLength(9);
    });

    it("validates string, wind, and percussion instrument classification", () => {
      expect(isCorrectInstrumentFamily("guitarra", "cuerda")).toBe(true);
      expect(isCorrectInstrumentFamily("violin", "cuerda")).toBe(true);
      expect(isCorrectInstrumentFamily("arpa", "cuerda")).toBe(true);

      expect(isCorrectInstrumentFamily("flauta", "viento")).toBe(true);
      expect(isCorrectInstrumentFamily("trompeta", "viento")).toBe(true);
      expect(isCorrectInstrumentFamily("armonica", "viento")).toBe(true);

      expect(isCorrectInstrumentFamily("tambor", "percusion")).toBe(true);
      expect(isCorrectInstrumentFamily("maracas", "percusion")).toBe(true);
      expect(isCorrectInstrumentFamily("campana", "percusion")).toBe(true);

      expect(isCorrectInstrumentFamily("guitarra", "viento")).toBe(false);
      expect(isCorrectInstrumentFamily("inexistente", "cuerda")).toBe(false);
    });
  });

  describe("El reloj del día", () => {
    it("provides 3 levels with valid rounds and exact hand angles", () => {
      expect(CLOCK_LEVELS).toHaveLength(3);
      expect(getClockRoundsForLevel("facil").length).toBeGreaterThanOrEqual(4);
      expect(getClockRoundsForLevel("medio").length).toBeGreaterThanOrEqual(4);
      expect(getClockRoundsForLevel("avanzado").length).toBeGreaterThanOrEqual(4);

      expect(getClockHandAngles(3, 0)).toEqual({
        hourAngleDeg: 90,
        minuteAngleDeg: 0,
      });
      expect(getClockHandAngles(6, 30)).toEqual({
        hourAngleDeg: 195,
        minuteAngleDeg: 180,
      });
      expect(getClockHandAngles(12, 0)).toEqual({
        hourAngleDeg: 0,
        minuteAngleDeg: 0,
      });
    });

    it("formats digital hours and validates round options", () => {
      expect(formatClockDigital(8, 0)).toBe("8:00");
      expect(formatClockDigital(10, 30)).toBe("10:30");
      expect(formatClockDigital(0, 0)).toBe("12:00");

      for (const round of CLOCK_ROUNDS) {
        expect(isCorrectClockOption(round.id, round.correctOptionId)).toBe(true);
        expect(isCorrectClockOption(round.id, "wrong-option")).toBe(false);
      }
    });
  });

  describe("Círculos de fracciones", () => {
    it("covers entero, mitad, tercio, and cuarto across 3 levels", () => {
      expect(FRACTION_CONCEPTS.map((c) => c.notation)).toEqual([
        "1",
        "1/2",
        "1/3",
        "1/4",
      ]);
      expect(FRACTION_LEVELS).toHaveLength(3);
      expect(getFractionRoundsForLevel("facil").length).toBeGreaterThanOrEqual(3);
      expect(getFractionRoundsForLevel("medio").length).toBeGreaterThanOrEqual(3);
      expect(getFractionRoundsForLevel("avanzado").length).toBeGreaterThanOrEqual(3);
    });

    it("computes completion pieces, SVG wedge paths, and option validation", () => {
      expect(getPiecesToCompleteWhole(1)).toBe(1);
      expect(getPiecesToCompleteWhole(2)).toBe(2);
      expect(getPiecesToCompleteWhole(3)).toBe(3);
      expect(getPiecesToCompleteWhole(4)).toBe(4);

      const wedge = getFractionWedgePath(100, 100, 80, 0, 90);
      expect(wedge).toContain("M 100.00 100.00");
      expect(wedge).toContain("A 80.00 80.00 0 0 1");
      expect(wedge.endsWith("Z")).toBe(true);

      for (const round of FRACTION_ROUNDS) {
        expect(isCorrectFractionOption(round.id, round.correctOptionId)).toBe(true);
        expect(isCorrectFractionOption(round.id, "wrong-option")).toBe(false);
      }
    });
  });
});
