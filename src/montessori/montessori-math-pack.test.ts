import { describe, expect, it } from "vitest";
import {
  APPLE_ADDITION_ROUNDS,
  buildNumberRodSegments,
  composeTensAndUnits,
  decomposeTensAndUnits,
  getNumberRodByLength,
  getRodsForLevel,
  getScrambledSizeItems,
  getScrambledStorySteps,
  GOLDEN_BEAD_CHALLENGES,
  isCorrectAppleSum,
  isCorrectSizeOrderStep,
  isCorrectWeightSort,
  isMatchingGoldenBeads,
  isMatchingRod,
  isNextStoryStep,
  MATH_LEVELS,
  NUMBER_ROD_ROUNDS,
  NUMBER_RODS,
  SIZE_ORDER_SETS,
  STORY_SEQUENCES,
  sumAppleBaskets,
  WEIGHT_OBJECTS,
} from "./montessori-math-pack";

describe("montessori-math-pack domain datasets and helpers", () => {
  describe("1. Barras rojas y azules (Number Rods)", () => {
    it("defines rods 1 through 10 with alternating red and blue segments", () => {
      expect(NUMBER_RODS).toHaveLength(10);
      expect(buildNumberRodSegments(1)).toEqual(["red"]);
      expect(buildNumberRodSegments(4)).toEqual(["red", "blue", "red", "blue"]);
      expect(getNumberRodByLength(10)?.word).toBe("Diez");
      expect(getNumberRodByLength(10)?.segments).toHaveLength(10);
    });

    it("scopes rod sets by level (1–4, 1–7, 1–10) and validates matches", () => {
      expect(getRodsForLevel("facil").map((r) => r.length)).toEqual([1, 2, 3, 4]);
      expect(getRodsForLevel("medio").map((r) => r.length)).toEqual([1, 2, 3, 4, 5, 6, 7]);
      expect(getRodsForLevel("avanzado").map((r) => r.length)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);

      for (const level of MATH_LEVELS) {
        for (const round of NUMBER_ROD_ROUNDS[level.id]) {
          expect(round.options).toContain(round.targetLength);
          expect(new Set(round.options).size).toBe(round.options.length);
        }
      }

      expect(isMatchingRod(5, 5)).toBe(true);
      expect(isMatchingRod(5, 4)).toBe(false);
      expect(isMatchingRod(0, 0)).toBe(false);
    });
  });

  describe("2. Perlas doradas: unidades y decenas (Golden Beads)", () => {
    it("decomposes and composes tens and units accurately", () => {
      expect(decomposeTensAndUnits(12)).toEqual({ tens: 1, units: 2 });
      expect(decomposeTensAndUnits(35)).toEqual({ tens: 3, units: 5 });
      expect(composeTensAndUnits(2, 3)).toBe(23);
    });

    it("validates golden bead targets across all three levels", () => {
      for (const level of MATH_LEVELS) {
        const challenges = GOLDEN_BEAD_CHALLENGES[level.id];
        expect(challenges.length).toBeGreaterThanOrEqual(4);
        for (const challenge of challenges) {
          const { tens, units } = decomposeTensAndUnits(challenge.target);
          expect(isMatchingGoldenBeads(challenge.target, tens, units)).toBe(true);
          expect(isMatchingGoldenBeads(challenge.target, tens, (units + 1) % 10)).toBe(false);
        }
      }
      expect(isMatchingGoldenBeads(20, 1, 10)).toBe(false);
    });
  });

  describe("3. Sumas con manzanas (Apple Basket Addition)", () => {
    it("keeps sums within level ranges (up to 5, 8, and 12) and validates answers", () => {
      for (const round of APPLE_ADDITION_ROUNDS.facil) {
        const total = sumAppleBaskets(round.left, round.right);
        expect(total).toBeLessThanOrEqual(5);
        expect(round.options).toContain(total);
        expect(isCorrectAppleSum(round.id, total)).toBe(true);
        expect(isCorrectAppleSum(round.id, total + 1)).toBe(false);
      }

      for (const round of APPLE_ADDITION_ROUNDS.medio) {
        const total = sumAppleBaskets(round.left, round.right);
        expect(total).toBeLessThanOrEqual(8);
        expect(round.options).toContain(total);
        expect(isCorrectAppleSum(round.id, total)).toBe(true);
      }

      for (const round of APPLE_ADDITION_ROUNDS.avanzado) {
        const total = sumAppleBaskets(round.left, round.right);
        expect(total).toBeLessThanOrEqual(12);
        expect(round.options).toContain(total);
        expect(isCorrectAppleSum(round.id, total)).toBe(true);
      }

      expect(isCorrectAppleSum("unknown-round", 4)).toBe(false);
    });
  });

  describe("4. ¿Qué sigue en la historia? (Story Sequencing)", () => {
    it("provides 3–4 step stories with scrambled options and sequential validation", () => {
      expect(STORY_SEQUENCES.length).toBeGreaterThanOrEqual(3);

      for (const story of STORY_SEQUENCES) {
        expect(story.steps.length).toBeGreaterThanOrEqual(3);
        expect(story.steps.length).toBeLessThanOrEqual(4);

        const scrambled = getScrambledStorySteps(story);
        expect(scrambled).toHaveLength(story.steps.length);
        expect(scrambled.map((s) => s.id)).not.toEqual(story.steps.map((s) => s.id));

        const placed: string[] = [];
        for (const step of story.steps) {
          expect(isNextStoryStep(story, placed, step.id)).toBe(true);
          placed.push(step.id);
          expect(isNextStoryStep(story, placed, step.id)).toBe(false);
        }
      }
    });
  });

  describe("5. Clasificar por tamaño y peso (Size & Weight)", () => {
    it("validates grande → mediano → pequeño ordering sets", () => {
      expect(SIZE_ORDER_SETS.length).toBeGreaterThanOrEqual(3);

      for (const set of SIZE_ORDER_SETS) {
        const scrambled = getScrambledSizeItems(set);
        expect(scrambled).toHaveLength(3);
        expect(scrambled.map((i) => i.id)).not.toEqual(set.items.map((i) => i.id));

        expect(isCorrectSizeOrderStep(set.id, [], set.items[0].id)).toBe(true);
        expect(isCorrectSizeOrderStep(set.id, [], set.items[2].id)).toBe(false);
        expect(isCorrectSizeOrderStep(set.id, [set.items[0].id], set.items[1].id)).toBe(true);
        expect(
          isCorrectSizeOrderStep(set.id, [set.items[0].id, set.items[1].id], set.items[2].id),
        ).toBe(true);
      }
    });

    it("validates ligero vs pesado natural object sorting", () => {
      expect(WEIGHT_OBJECTS.length).toBeGreaterThanOrEqual(6);
      const lightCount = WEIGHT_OBJECTS.filter((item) => item.bucket === "ligero").length;
      const heavyCount = WEIGHT_OBJECTS.filter((item) => item.bucket === "pesado").length;
      expect(lightCount).toBeGreaterThanOrEqual(3);
      expect(heavyCount).toBeGreaterThanOrEqual(3);

      for (const item of WEIGHT_OBJECTS) {
        expect(isCorrectWeightSort(item.id, item.bucket)).toBe(true);
        const opposite = item.bucket === "ligero" ? "pesado" : "ligero";
        expect(isCorrectWeightSort(item.id, opposite)).toBe(false);
      }
      expect(isCorrectWeightSort("missing", "ligero")).toBe(false);
    });
  });
});
