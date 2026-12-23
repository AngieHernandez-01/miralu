import { describe, expect, it } from "vitest";
import {
  FLOAT_SINK_ITEMS,
  isCorrectFloatSinkChoice,
  isCorrectHabitatChoice,
  isCorrectLivingChoice,
  isCorrectSeasonChoice,
  LAND_WATER_AIR_ITEMS,
  LIVING_NONLIVING_ITEMS,
  NATURE_SOUND_ITEMS,
  SEASON_ELEMENTS,
  SEASONS_LIST,
  TABLE_SETTING_ITEMS,
} from "./montessori-discovery";

describe("montessori discovery activities domain", () => {
  it("provides balanced float/sink items and checks choices accurately", () => {
    expect(FLOAT_SINK_ITEMS.length).toBeGreaterThanOrEqual(6);
    expect(isCorrectFloatSinkChoice("leaf", "float")).toBe(true);
    expect(isCorrectFloatSinkChoice("stone", "sink")).toBe(true);
    expect(isCorrectFloatSinkChoice("stone", "float")).toBe(false);
  });

  it("provides balanced land, water, and air geography sorting items", () => {
    expect(LAND_WATER_AIR_ITEMS).toHaveLength(9);
    expect(isCorrectHabitatChoice("fish", "water")).toBe(true);
    expect(isCorrectHabitatChoice("butterfly", "air")).toBe(true);
    expect(isCorrectHabitatChoice("rabbit", "land")).toBe(true);
    expect(isCorrectHabitatChoice("fish", "air")).toBe(false);
  });

  it("distinguishes living beings from non-living objects", () => {
    expect(LIVING_NONLIVING_ITEMS).toHaveLength(8);
    expect(isCorrectLivingChoice("plant", "living")).toBe(true);
    expect(isCorrectLivingChoice("spoon", "nonliving")).toBe(true);
    expect(isCorrectLivingChoice("cat", "nonliving")).toBe(false);
  });

  it("defines nature sounds, table setting items, and four seasons cleanly", () => {
    expect(NATURE_SOUND_ITEMS).toHaveLength(5);
    expect(TABLE_SETTING_ITEMS).toHaveLength(5);
    expect(SEASONS_LIST).toHaveLength(4);
    expect(SEASON_ELEMENTS).toHaveLength(8);
    expect(isCorrectSeasonChoice("blossom", "spring")).toBe(true);
    expect(isCorrectSeasonChoice("scarf", "winter")).toBe(true);
    expect(isCorrectSeasonChoice("watermelon", "winter")).toBe(false);
  });
});
