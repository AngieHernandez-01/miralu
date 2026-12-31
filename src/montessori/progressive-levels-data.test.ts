import { describe, expect, it } from "vitest";
import {
  ANIMAL_HOMES_LEVELS,
  FLOAT_SINK_LEVELS,
  getAnimalHomesLevel,
  getFloatSinkLevel,
  getHealthyPlateLevel,
  getLivingNonlivingLevel,
  getRhymeLevel,
  getSymmetryLevel,
  HEALTHY_PLATE_LEVELS,
  isCorrectProgressiveAnimalHome,
  isCorrectProgressiveFloatSinkChoice,
  isCorrectProgressiveLivingChoice,
  isCorrectRhymeChoice,
  isCorrectSymmetryChoice,
  isHealthyPlateComplete,
  LIVING_NONLIVING_LEVELS,
  RHYME_LEVELS,
  SYMMETRY_LEVELS,
} from "./progressive-levels-data";

describe("progressive Montessori 3-level datasets", () => {
  it("provides Fácil, Medio, Avanzado levels for all 6 activities", () => {
    const allSets = [
      RHYME_LEVELS,
      ANIMAL_HOMES_LEVELS,
      LIVING_NONLIVING_LEVELS,
      FLOAT_SINK_LEVELS,
      SYMMETRY_LEVELS,
      HEALTHY_PLATE_LEVELS,
    ];

    for (const levels of allSets) {
      expect(levels).toHaveLength(3);
      expect(levels.map((l) => l.label)).toEqual(["Fácil", "Medio", "Avanzado"]);
      expect(levels.map((l) => l.index)).toEqual([0, 1, 2]);
    }
  });

  describe("RhymingWordsGame levels", () => {
    it("scales rounds and option counts across the 3 levels", () => {
      expect(getRhymeLevel(0).rounds).toHaveLength(4);
      expect(getRhymeLevel(0).rounds.every((r) => r.options.length === 2)).toBe(true);

      expect(getRhymeLevel(1).rounds).toHaveLength(5);
      expect(getRhymeLevel(1).rounds.every((r) => r.options.length === 3)).toBe(true);

      expect(getRhymeLevel(2).rounds).toHaveLength(6);
      expect(getRhymeLevel(2).rounds.every((r) => r.options.length === 3)).toBe(true);
    });

    it("includes the correct match inside every round's options and validates answers", () => {
      for (const level of RHYME_LEVELS) {
        for (const round of level.rounds) {
          expect(round.options.some((o) => o.id === round.matchId)).toBe(true);
          expect(isCorrectRhymeChoice(round, round.matchId)).toBe(true);
          const wrong = round.options.find((o) => o.id !== round.matchId);
          expect(wrong).toBeDefined();
          expect(isCorrectRhymeChoice(round, wrong!.id)).toBe(false);
        }
      }
      expect(getRhymeLevel(99).id).toBe("easy");
    });
  });

  describe("AnimalHomesGame levels", () => {
    it("scales animal counts and habitats across the 3 levels", () => {
      const easy = getAnimalHomesLevel(0);
      expect(easy.animals).toHaveLength(4);
      expect(easy.habitats.map((h) => h.id)).toEqual(["forest", "ocean"]);

      const medium = getAnimalHomesLevel(1);
      expect(medium.animals).toHaveLength(8);
      expect(medium.habitats.map((h) => h.id)).toEqual(["forest", "ocean", "farm", "nest"]);

      const advanced = getAnimalHomesLevel(2);
      expect(advanced.animals).toHaveLength(10);
      expect(advanced.habitats.map((h) => h.id)).toEqual(["savanna", "jungle", "river", "ocean"]);
    });

    it("ensures every animal belongs to one of its level habitats and validates choices", () => {
      for (const level of ANIMAL_HOMES_LEVELS) {
        const habitatIds = new Set(level.habitats.map((h) => h.id));
        for (const animal of level.animals) {
          expect(habitatIds.has(animal.homeId)).toBe(true);
          expect(animal.fact.length).toBeGreaterThan(10);
          expect(isCorrectProgressiveAnimalHome(animal, animal.homeId)).toBe(true);
          const other = level.habitats.find((h) => h.id !== animal.homeId)!;
          expect(isCorrectProgressiveAnimalHome(animal, other.id)).toBe(false);
        }
      }
      expect(getAnimalHomesLevel(-1).id).toBe("easy");
    });
  });

  describe("LivingNonlivingGame levels", () => {
    it("provides 4, 8, and 12 balanced items with Montessori notes", () => {
      expect(getLivingNonlivingLevel(0).items).toHaveLength(4);
      expect(getLivingNonlivingLevel(1).items).toHaveLength(8);
      expect(getLivingNonlivingLevel(2).items).toHaveLength(12);

      for (const level of LIVING_NONLIVING_LEVELS) {
        const livingCount = level.items.filter((i) => i.category === "living").length;
        const nonlivingCount = level.items.filter((i) => i.category === "nonliving").length;
        expect(livingCount).toBe(nonlivingCount);

        for (const item of level.items) {
          expect(item.note.length).toBeGreaterThan(10);
          expect(isCorrectProgressiveLivingChoice(item, item.category)).toBe(true);
          const opposite = item.category === "living" ? "nonliving" : "living";
          expect(isCorrectProgressiveLivingChoice(item, opposite)).toBe(false);
        }
      }

      const advLabels = getLivingNonlivingLevel(2).items.map((i) => i.label.toLowerCase());
      expect(advLabels).toContain("semilla");
      expect(advLabels).toContain("hongo");
      expect(advLabels).toContain("coral");
      expect(advLabels).toContain("nube");
      expect(advLabels).toContain("piedra");
      expect(advLabels.some((l) => l.includes("madera"))).toBe(true);
    });
  });

  describe("FloatSinkGame levels", () => {
    it("provides 4, 6, and 10 balanced items with density/buoyancy notes", () => {
      expect(getFloatSinkLevel(0).items).toHaveLength(4);
      expect(getFloatSinkLevel(1).items).toHaveLength(6);
      expect(getFloatSinkLevel(2).items).toHaveLength(10);

      for (const level of FLOAT_SINK_LEVELS) {
        const floatCount = level.items.filter((i) => i.outcome === "float").length;
        const sinkCount = level.items.filter((i) => i.outcome === "sink").length;
        expect(floatCount).toBe(sinkCount);

        for (const item of level.items) {
          expect(item.reason.length).toBeGreaterThan(10);
          expect(isCorrectProgressiveFloatSinkChoice(item, item.outcome)).toBe(true);
          const opposite = item.outcome === "float" ? "sink" : "float";
          expect(isCorrectProgressiveFloatSinkChoice(item, opposite)).toBe(false);
        }
      }

      const advLabels = getFloatSinkLevel(2).items.map((i) => i.label.toLowerCase());
      expect(advLabels).toContain("corcho");
      expect(advLabels).toContain("barquito de madera");
      expect(advLabels).toContain("llave metálica");
      expect(advLabels.some((l) => l.includes("esponja"))).toBe(true);
      expect(advLabels).toContain("moneda");
      expect(advLabels).toContain("hoja seca");
    });
  });

  describe("SymmetryArtGame levels", () => {
    it("scales mirror count and choices across the 3 levels", () => {
      const easy = getSymmetryLevel(0);
      expect(easy.rounds).toHaveLength(4);
      expect(easy.rounds.every((r) => r.choices.length === 2)).toBe(true);

      const medium = getSymmetryLevel(1);
      expect(medium.rounds).toHaveLength(4);
      expect(medium.rounds.every((r) => r.choices.length === 3)).toBe(true);

      const advanced = getSymmetryLevel(2);
      expect(advanced.rounds).toHaveLength(6);
      expect(advanced.rounds.every((r) => r.choices.length === 3)).toBe(true);
    });

    it("includes target in every round's choices and validates selections", () => {
      for (const level of SYMMETRY_LEVELS) {
        for (const round of level.rounds) {
          expect(round.choices.some((c) => c.id === round.target.id)).toBe(true);
          expect(isCorrectSymmetryChoice(round, round.target.id)).toBe(true);
          const wrong = round.choices.find((c) => c.id !== round.target.id)!;
          expect(isCorrectSymmetryChoice(round, wrong.id)).toBe(false);
        }
      }
    });
  });

  describe("HealthyPlateGame levels", () => {
    it("provides 3, 4, and 5 food groups across levels and checks completion", () => {
      const easy = getHealthyPlateLevel(0);
      expect(easy.foods.map((f) => f.group)).toEqual(["fruit", "veggie", "water"]);

      const medium = getHealthyPlateLevel(1);
      expect(medium.foods.map((f) => f.group)).toEqual(["fruit", "veggie", "grain", "water"]);

      const advanced = getHealthyPlateLevel(2);
      expect(advanced.foods.map((f) => f.group)).toEqual([
        "fruit",
        "veggie",
        "grain",
        "protein",
        "water",
      ]);

      for (const level of HEALTHY_PLATE_LEVELS) {
        expect(isHealthyPlateComplete(level, [])).toBe(false);
        const partial = level.foods.slice(0, -1).map((f) => f.id);
        expect(isHealthyPlateComplete(level, partial)).toBe(false);
        const all = level.foods.map((f) => f.id);
        expect(isHealthyPlateComplete(level, all)).toBe(true);
      }
    });
  });
});
