import { describe, expect, it } from "vitest";
import {
  ANIMAL_FAMILIES,
  ANIMAL_FAMILY_LEVELS,
  BREATHING_SHAPES,
  CONSTELLATION_LEVELS,
  CONSTELLATIONS,
  HELPER_TOOL_LEVELS,
  HELPER_TOOLS,
  isCorrectAnimalFamily,
  isCorrectConstellation,
  isCorrectHelperTool,
  isCorrectTransportPath,
  isMatchingRhythmPrefix,
  RHYTHM_LEVELS,
  TRANSPORT_PATH_ITEMS,
  TRANSPORT_PATH_LEVELS,
} from "./montessori-music-nature-pack";

describe("montessori-music-nature-pack", () => {
  it("provides animal families with 2 levels and valid matching", () => {
    expect(ANIMAL_FAMILY_LEVELS).toHaveLength(2);
    expect(ANIMAL_FAMILIES).toHaveLength(6);
    expect(isCorrectAnimalFamily(ANIMAL_FAMILIES[0], "cow")).toBe(true);
    expect(isCorrectAnimalFamily(ANIMAL_FAMILIES[0], "hen")).toBe(false);
  });

  it("provides transport paths with 2 levels and valid matching", () => {
    expect(TRANSPORT_PATH_LEVELS).toHaveLength(2);
    expect(TRANSPORT_PATH_ITEMS).toHaveLength(6);
    expect(isCorrectTransportPath(TRANSPORT_PATH_ITEMS[0], "rails")).toBe(true);
    expect(isCorrectTransportPath(TRANSPORT_PATH_ITEMS[0], "sea")).toBe(false);
  });

  it("validates rhythm prefixes across 3 progressive levels", () => {
    expect(RHYTHM_LEVELS).toHaveLength(3);
    const target = RHYTHM_LEVELS[0].patterns[0].beats;
    expect(isMatchingRhythmPrefix(target, ["clap"])).toBe(true);
    expect(isMatchingRhythmPrefix(target, ["clap", "soft", "clap"])).toBe(true);
    expect(isMatchingRhythmPrefix(target, ["soft"])).toBe(false);
  });

  it("provides community helper tools, constellations, and breathing shapes", () => {
    expect(HELPER_TOOL_LEVELS).toHaveLength(2);
    expect(isCorrectHelperTool(HELPER_TOOLS[0], "watering-can")).toBe(true);
    expect(CONSTELLATION_LEVELS).toHaveLength(2);
    expect(isCorrectConstellation(CONSTELLATIONS[0], "Triángulo de verano")).toBe(true);
    expect(BREATHING_SHAPES).toHaveLength(3);
  });
});
