import { describe, expect, it } from "vitest";
import {
  ANIMAL_COVERINGS_LEVELS,
  BATCH2_EARTH_SPHERES,
  BATCH2_FIVE_SENSES,
  BATCH2_SEASONS_LIST,
  EARTH_TREASURES_LEVELS,
  FIVE_SENSES_LEVELS,
  getAnimalCoveringsLevel,
  getEarthTreasuresLevel,
  getFiveSensesLevel,
  getHumanBodyLevel,
  getLandWaterAirLevel,
  getSeasonsWheelLevel,
  HUMAN_BODY_LEVELS,
  isCorrectBodyPartChoice,
  isCorrectProgressiveCovering,
  isCorrectProgressiveEarthSphere,
  isCorrectProgressiveHabitatChoice,
  isCorrectProgressiveSeasonChoice,
  isCorrectProgressiveSenseMatch,
  LAND_WATER_AIR_LEVELS,
  SEASONS_WHEEL_LEVELS,
} from "./progressive-levels-batch2";

describe("progressive-levels-batch2 pure domain datasets and helpers", () => {
  it("provides 3-level datasets for LandWaterAirGame (6, 9, 12 cards with required advanced items)", () => {
    expect(LAND_WATER_AIR_LEVELS.map((l) => l.label)).toEqual(["Fácil", "Medio", "Avanzado"]);
    expect(getLandWaterAirLevel(0).items).toHaveLength(6);
    expect(getLandWaterAirLevel(1).items).toHaveLength(9);
    expect(getLandWaterAirLevel(2).items).toHaveLength(12);
    expect(getLandWaterAirLevel(99).id).toBe("easy");

    const advancedIds = getLandWaterAirLevel(2).items.map((item) => item.id);
    expect(advancedIds).toEqual(
      expect.arrayContaining(["glider", "submarine", "camel", "penguin", "eagle", "kayak"]),
    );

    const glider = getLandWaterAirLevel(2).items.find((i) => i.id === "glider")!;
    expect(isCorrectProgressiveHabitatChoice(glider, "air")).toBe(true);
    expect(isCorrectProgressiveHabitatChoice(glider, "water")).toBe(false);

    const submarine = getLandWaterAirLevel(2).items.find((i) => i.id === "submarine")!;
    expect(isCorrectProgressiveHabitatChoice(submarine, "water")).toBe(true);
    expect(isCorrectProgressiveHabitatChoice(submarine, "land")).toBe(false);
  });

  it("provides 3-level datasets for SeasonsWheelGame (4, 8, 12 cards covering all 4 seasons)", () => {
    expect(BATCH2_SEASONS_LIST).toHaveLength(4);
    expect(SEASONS_WHEEL_LEVELS.map((l) => l.label)).toEqual(["Fácil", "Medio", "Avanzado"]);
    expect(getSeasonsWheelLevel(0).items).toHaveLength(4);
    expect(getSeasonsWheelLevel(1).items).toHaveLength(8);
    expect(getSeasonsWheelLevel(2).items).toHaveLength(12);
    expect(getSeasonsWheelLevel(-1).id).toBe("easy");

    const easySeasons = new Set(getSeasonsWheelLevel(0).items.map((i) => i.seasonId));
    expect(easySeasons).toEqual(new Set(["spring", "summer", "autumn", "winter"]));

    for (const item of getSeasonsWheelLevel(2).items) {
      expect(item.clue.length).toBeGreaterThan(10);
      expect(isCorrectProgressiveSeasonChoice(item, item.seasonId)).toBe(true);
    }
    const first = getSeasonsWheelLevel(0).items[0];
    expect(isCorrectProgressiveSeasonChoice(first, "winter")).toBe(false);
  });

  it("provides 3-level datasets for AnimalCoveringsGame (6, 9, 12 animals with zoology facts)", () => {
    expect(ANIMAL_COVERINGS_LEVELS.map((l) => l.label)).toEqual(["Fácil", "Medio", "Avanzado"]);
    expect(getAnimalCoveringsLevel(0).items).toHaveLength(6);
    expect(getAnimalCoveringsLevel(1).items).toHaveLength(9);
    expect(getAnimalCoveringsLevel(2).items).toHaveLength(12);
    expect(getAnimalCoveringsLevel(42).id).toBe("easy");

    for (const animal of getAnimalCoveringsLevel(2).items) {
      expect(animal.fact.length).toBeGreaterThan(12);
      expect(isCorrectProgressiveCovering(animal, animal.covering)).toBe(true);
    }
    const cat = getAnimalCoveringsLevel(0).items[0];
    expect(isCorrectProgressiveCovering(cat, "fur")).toBe(true);
    expect(isCorrectProgressiveCovering(cat, "scales")).toBe(false);
  });

  it("provides 3-level datasets for EarthTreasuresGame (4, 8, 12 treasures across all 4 spheres)", () => {
    expect(BATCH2_EARTH_SPHERES).toHaveLength(4);
    expect(EARTH_TREASURES_LEVELS.map((l) => l.label)).toEqual(["Fácil", "Medio", "Avanzado"]);
    expect(getEarthTreasuresLevel(0).items).toHaveLength(4);
    expect(getEarthTreasuresLevel(1).items).toHaveLength(8);
    expect(getEarthTreasuresLevel(2).items).toHaveLength(12);
    expect(getEarthTreasuresLevel(10).id).toBe("easy");

    for (const level of EARTH_TREASURES_LEVELS) {
      const spheres = new Set(level.items.map((item) => item.sphereId));
      expect(spheres).toEqual(new Set(["rocks", "water", "air", "life"]));
    }

    const first = getEarthTreasuresLevel(0).items[0];
    expect(isCorrectProgressiveEarthSphere(first, first.sphereId)).toBe(true);
    expect(isCorrectProgressiveEarthSphere(first, "life")).toBe(false);
  });

  it("provides 3-level datasets for HumanBodyGame (5, 7, 9 parts with expected progression)", () => {
    expect(HUMAN_BODY_LEVELS.map((l) => l.label)).toEqual(["Fácil", "Medio", "Avanzado"]);
    expect(getHumanBodyLevel(0).parts.map((p) => p.id)).toEqual([
      "eyes",
      "ears",
      "hands",
      "nose",
      "heart",
    ]);
    expect(getHumanBodyLevel(1).parts.map((p) => p.id)).toEqual([
      "eyes",
      "ears",
      "hands",
      "nose",
      "heart",
      "legs",
      "mouth",
    ]);
    expect(getHumanBodyLevel(2).parts.map((p) => p.id)).toEqual([
      "eyes",
      "ears",
      "hands",
      "nose",
      "heart",
      "legs",
      "mouth",
      "lungs",
      "brain",
    ]);
    expect(getHumanBodyLevel(5).id).toBe("easy");

    const brain = getHumanBodyLevel(2).parts.find((p) => p.id === "brain")!;
    expect(isCorrectBodyPartChoice(brain, "brain")).toBe(true);
    expect(isCorrectBodyPartChoice(brain, "eyes")).toBe(false);
  });

  it("provides 3-level datasets for FiveSensesGame (5, 8, 10 experiences covering all 5 senses)", () => {
    expect(BATCH2_FIVE_SENSES).toHaveLength(5);
    expect(FIVE_SENSES_LEVELS.map((l) => l.label)).toEqual(["Fácil", "Medio", "Avanzado"]);
    expect(getFiveSensesLevel(0).experiences).toHaveLength(5);
    expect(getFiveSensesLevel(1).experiences).toHaveLength(8);
    expect(getFiveSensesLevel(2).experiences).toHaveLength(10);
    expect(getFiveSensesLevel(99).id).toBe("easy");

    for (const level of FIVE_SENSES_LEVELS) {
      const senses = new Set(level.experiences.map((e) => e.senseId));
      expect(senses).toEqual(new Set(["sight", "hearing", "smell", "taste", "touch"]));
    }

    const rainbow = getFiveSensesLevel(0).experiences[0];
    expect(isCorrectProgressiveSenseMatch(rainbow, "sight")).toBe(true);
    expect(isCorrectProgressiveSenseMatch(rainbow, "hearing")).toBe(false);
  });

  it("contains zero forbidden gamification words across all copy", () => {
    const allLevels = [
      ...LAND_WATER_AIR_LEVELS,
      ...SEASONS_WHEEL_LEVELS,
      ...ANIMAL_COVERINGS_LEVELS,
      ...EARTH_TREASURES_LEVELS,
      ...HUMAN_BODY_LEVELS,
      ...FIVE_SENSES_LEVELS,
    ];
    const serialized = JSON.stringify(allLevels).toLowerCase();
    expect(serialized).not.toMatch(/\b(puntos|racha|tiempo)\b/);
  });
});
