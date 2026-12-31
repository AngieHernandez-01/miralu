import { describe, expect, it } from "vitest";
import {
  ANIMAL_HOME_ITEMS,
  ANIMAL_HOMES,
  expectedSubtractionResult,
  isCorrectAnimalHome,
  isCorrectComparison,
  MORE_LESS_LEVELS,
  MORE_LESS_ROUNDS,
  MOVABLE_ALPHABET_LEVELS,
  MOVABLE_ALPHABET_WORDS,
  ODD_ONE_LEVELS,
  ODD_ONE_ROUNDS,
  PLANT_PARTS,
  SHADOW_MATCH_ITEMS,
  SHADOW_MATCH_LEVELS,
  SUBTRACTION_LEVELS,
  SUBTRACTION_ROUNDS,
  TRAY_MEMORY_LEVELS,
  TRAY_MEMORY_ROUNDS,
} from "./montessori-curriculum-plus";

describe("montessori curriculum plus (math, logic, memory, biology, literacy, spatial)", () => {
  it("validates math comparison and visual subtraction rounds", () => {
    expect(MORE_LESS_ROUNDS.length).toBeGreaterThanOrEqual(5);
    expect(isCorrectComparison("c1", "left")).toBe(true);
    expect(isCorrectComparison("c3", "equal")).toBe(true);
    expect(isCorrectComparison("c1", "right")).toBe(false);

    for (const round of SUBTRACTION_ROUNDS) {
      const expected = expectedSubtractionResult(round);
      expect(expected).toBeGreaterThan(0);
      expect(round.options).toContain(expected);
    }
  });

  it("validates logic odd-one-out and tray memory rounds", () => {
    expect(ODD_ONE_ROUNDS).toHaveLength(4);
    for (const round of ODD_ONE_ROUNDS) {
      expect(round.items.some((i) => i.id === round.oddId)).toBe(true);
    }

    expect(TRAY_MEMORY_ROUNDS).toHaveLength(3);
    for (const round of TRAY_MEMORY_ROUNDS) {
      expect(round.items.some((i) => i.id === round.missingId)).toBe(true);
    }
  });

  it("validates movable alphabet words, botany parts, animal homes, and shadows", () => {
    expect(MOVABLE_ALPHABET_WORDS).toHaveLength(6);
    for (const entry of MOVABLE_ALPHABET_WORDS) {
      for (const ch of entry.word) {
        expect(entry.letterPool).toContain(ch);
      }
    }

    expect(PLANT_PARTS).toHaveLength(4);
    expect(ANIMAL_HOMES).toHaveLength(4);
    expect(ANIMAL_HOME_ITEMS).toHaveLength(8);
    expect(isCorrectAnimalHome("whale", "ocean")).toBe(true);
    expect(isCorrectAnimalHome("whale", "farm")).toBe(false);
    expect(SHADOW_MATCH_ITEMS).toHaveLength(6);
  });

  it("provides 3 progressive difficulty levels (Fácil, Medio, Avanzado) for spatial, memory, logic, math, and literacy games", () => {
    expect(SHADOW_MATCH_LEVELS).toHaveLength(3);
    expect(SHADOW_MATCH_LEVELS[0].hideLabels).toBe(false);
    expect(SHADOW_MATCH_LEVELS[2].hideLabels).toBe(true);
    expect(SHADOW_MATCH_LEVELS[2].items.length).toBeGreaterThan(SHADOW_MATCH_LEVELS[0].items.length);

    expect(TRAY_MEMORY_LEVELS).toHaveLength(3);
    expect(TRAY_MEMORY_LEVELS[2].rounds[0].items.length).toBeGreaterThan(
      TRAY_MEMORY_LEVELS[0].rounds[0].items.length,
    );

    expect(ODD_ONE_LEVELS).toHaveLength(3);
    expect(ODD_ONE_LEVELS[2].hidePromptHint).toBe(true);

    expect(MORE_LESS_LEVELS).toHaveLength(3);
    expect(MORE_LESS_LEVELS[2].hideCountNumbers).toBe(true);

    expect(SUBTRACTION_LEVELS).toHaveLength(3);
    for (const lvl of SUBTRACTION_LEVELS) {
      for (const round of lvl.rounds) {
        expect(round.options).toContain(expectedSubtractionResult(round));
      }
    }

    expect(MOVABLE_ALPHABET_LEVELS).toHaveLength(3);
    for (const lvl of MOVABLE_ALPHABET_LEVELS) {
      for (const entry of lvl.words) {
        for (const ch of entry.word) {
          expect(entry.letterPool).toContain(ch);
        }
      }
    }
  });
});
