import { describe, expect, it } from "vitest";
import {
  ANIMAL_COVERINGS,
  EARTH_SPHERES,
  EARTH_TREASURES,
  isCorrectCovering,
  isCorrectEarthSphere,
  METAMORPHOSIS_TRACKS,
  MOON_PHASES,
  PHOTOSYNTHESIS_INGREDIENTS,
  SOLAR_SYSTEM_BODIES,
} from "./montessori-cosmic";

describe("montessori cosmic science (astronomy, photosynthesis, metamorphosis, zoology, earth)", () => {
  it("provides solar system bodies, 4 ordered moon phases, and 3 photosynthesis ingredients", () => {
    expect(SOLAR_SYSTEM_BODIES).toHaveLength(5);
    expect(MOON_PHASES.map((m) => m.order)).toEqual([1, 2, 3, 4]);
    expect(PHOTOSYNTHESIS_INGREDIENTS).toHaveLength(3);
  });

  it("provides butterfly and frog metamorphosis tracks with 4 ordered stages each", () => {
    expect(METAMORPHOSIS_TRACKS).toHaveLength(2);
    for (const track of METAMORPHOSIS_TRACKS) {
      expect(track.steps.map((s) => s.order)).toEqual([1, 2, 3, 4]);
    }
  });

  it("validates zoology body coverings and Earth science spheres", () => {
    expect(ANIMAL_COVERINGS).toHaveLength(9);
    expect(isCorrectCovering("owl", "feathers")).toBe(true);
    expect(isCorrectCovering("fish", "scales")).toBe(true);
    expect(isCorrectCovering("cat", "scales")).toBe(false);

    expect(EARTH_SPHERES).toHaveLength(4);
    expect(EARTH_TREASURES).toHaveLength(8);
    expect(isCorrectEarthSphere("wave", "water")).toBe(true);
    expect(isCorrectEarthSphere("stone", "air")).toBe(false);
  });
});
