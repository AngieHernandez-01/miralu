import { describe, expect, it } from "vitest";
import {
  BACKBONE_ANIMALS,
  BACKBONE_CATEGORIES,
  BOTANICAL_PARTS,
  FOOD_CHAINS,
  getBotanicalPartById,
  getPlanetsForLevel,
  getScrambledFoodChainSteps,
  getScrambledPlanetsForLevel,
  getScrambledWaterCycleStages,
  isCorrectBackboneGroup,
  isCorrectBotanicalPart,
  isNextFoodChainStep,
  isNextPlanetInOrder,
  isNextWaterCycleStage,
  SOLAR_SYSTEM_PLANETS,
  WATER_CYCLE_STAGES,
} from "./montessori-science-pack";

describe("montessori-science-pack domain datasets and helpers", () => {
  describe("1. Cadena suave de la naturaleza", () => {
    it("provides at least two gentle 4-step food chains with valid scrambled orders", () => {
      expect(FOOD_CHAINS.length).toBeGreaterThanOrEqual(2);
      for (const chain of FOOD_CHAINS) {
        expect(chain.steps).toHaveLength(4);
        expect(chain.steps.map((s) => s.order)).toEqual([1, 2, 3, 4]);
        const scrambled = getScrambledFoodChainSteps(chain);
        expect(scrambled).toHaveLength(4);
        expect(new Set(scrambled.map((s) => s.id))).toEqual(
          new Set(chain.steps.map((s) => s.id)),
        );
      }
    });

    it("validates sequential food chain steps accurately", () => {
      expect(isNextFoodChainStep("honey-chain", 0, "sun-honey")).toBe(true);
      expect(isNextFoodChainStep("honey-chain", 0, "honey")).toBe(false);
      expect(isNextFoodChainStep("honey-chain", 1, "plant-flower")).toBe(true);
      expect(isNextFoodChainStep("honey-chain", 2, "bee")).toBe(true);
      expect(isNextFoodChainStep("honey-chain", 3, "honey")).toBe(true);
      expect(isNextFoodChainStep("honey-chain", 4, "honey")).toBe(false);
      expect(isNextFoodChainStep("unknown-chain", 0, "sun-honey")).toBe(false);
    });
  });

  describe("2. Vertebrados e invertebrados", () => {
    it("includes 2 categories and 8 balanced real animals (4 vertebrates, 4 invertebrates)", () => {
      expect(BACKBONE_CATEGORIES).toHaveLength(2);
      expect(BACKBONE_ANIMALS).toHaveLength(8);
      const vertebrates = BACKBONE_ANIMALS.filter((a) => a.group === "vertebrate");
      const invertebrates = BACKBONE_ANIMALS.filter((a) => a.group === "invertebrate");
      expect(vertebrates).toHaveLength(4);
      expect(invertebrates).toHaveLength(4);
    });

    it("validates animal backbone classification", () => {
      expect(isCorrectBackboneGroup("dog", "vertebrate")).toBe(true);
      expect(isCorrectBackboneGroup("fish", "vertebrate")).toBe(true);
      expect(isCorrectBackboneGroup("bird", "vertebrate")).toBe(true);
      expect(isCorrectBackboneGroup("frog", "vertebrate")).toBe(true);
      expect(isCorrectBackboneGroup("butterfly", "invertebrate")).toBe(true);
      expect(isCorrectBackboneGroup("snail", "invertebrate")).toBe(true);
      expect(isCorrectBackboneGroup("earthworm", "invertebrate")).toBe(true);
      expect(isCorrectBackboneGroup("octopus", "invertebrate")).toBe(true);
      expect(isCorrectBackboneGroup("dog", "invertebrate")).toBe(false);
      expect(isCorrectBackboneGroup("octopus", "vertebrate")).toBe(false);
      expect(isCorrectBackboneGroup("unknown", "vertebrate")).toBe(false);
    });
  });

  describe("3. Planetas cercanos y lejanos", () => {
    it("provides 4 inner planets and 8 total planets in order from the Sun", () => {
      expect(SOLAR_SYSTEM_PLANETS).toHaveLength(8);
      expect(SOLAR_SYSTEM_PLANETS.map((p) => p.order)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);

      const inner = getPlanetsForLevel("inner");
      expect(inner.map((p) => p.id)).toEqual(["mercury", "venus", "earth", "mars"]);

      const all = getPlanetsForLevel("all");
      expect(all).toHaveLength(8);
      expect(all[7].id).toBe("neptune");
    });

    it("returns valid scrambled planet lists and validates placement order", () => {
      expect(getScrambledPlanetsForLevel("inner")).toHaveLength(4);
      expect(getScrambledPlanetsForLevel("all")).toHaveLength(8);

      expect(isNextPlanetInOrder("inner", 0, "mercury")).toBe(true);
      expect(isNextPlanetInOrder("inner", 0, "mars")).toBe(false);
      expect(isNextPlanetInOrder("inner", 3, "mars")).toBe(true);
      expect(isNextPlanetInOrder("inner", 4, "jupiter")).toBe(false);

      expect(isNextPlanetInOrder("all", 4, "jupiter")).toBe(true);
      expect(isNextPlanetInOrder("all", 5, "saturn")).toBe(true);
      expect(isNextPlanetInOrder("all", 7, "neptune")).toBe(true);
    });
  });

  describe("4. El ciclo del agua interactivo", () => {
    it("defines 4 ordered water cycle stages and scrambled options", () => {
      expect(WATER_CYCLE_STAGES).toHaveLength(4);
      expect(WATER_CYCLE_STAGES.map((s) => s.order)).toEqual([1, 2, 3, 4]);
      const scrambled = getScrambledWaterCycleStages();
      expect(scrambled).toHaveLength(4);
      expect(new Set(scrambled.map((s) => s.id))).toEqual(
        new Set(WATER_CYCLE_STAGES.map((s) => s.id)),
      );
    });

    it("validates water cycle progression step by step", () => {
      expect(isNextWaterCycleStage(0, "sun-warms")).toBe(true);
      expect(isNextWaterCycleStage(0, "cloud-rain")).toBe(false);
      expect(isNextWaterCycleStage(1, "vapor-rises")).toBe(true);
      expect(isNextWaterCycleStage(2, "cloud-rain")).toBe(true);
      expect(isNextWaterCycleStage(3, "river-sea")).toBe(true);
      expect(isNextWaterCycleStage(4, "sun-warms")).toBe(false);
    });
  });

  describe("5. Partes de la flor y el árbol", () => {
    it("contains all 6 required botanical parts", () => {
      expect(BOTANICAL_PARTS).toHaveLength(6);
      expect(BOTANICAL_PARTS.map((p) => p.id)).toEqual([
        "roots",
        "trunk",
        "branches",
        "leaves",
        "crown",
        "petals",
      ]);
    });

    it("validates botanical clue matching and lookup", () => {
      expect(isCorrectBotanicalPart("roots", "roots")).toBe(true);
      expect(isCorrectBotanicalPart("petals", "petals")).toBe(true);
      expect(isCorrectBotanicalPart("roots", "leaves")).toBe(false);
      expect(isCorrectBotanicalPart("missing", "missing")).toBe(false);
      expect(getBotanicalPartById("crown")?.label).toBe("Copa");
      expect(getBotanicalPartById("unknown")).toBeUndefined();
    });
  });
});
