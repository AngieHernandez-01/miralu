import { describe, expect, it } from "vitest";
import {
  MOON_PHASES_LEVELS,
  PLANT_PARTS_LEVELS,
  SOLAR_SYSTEM_LEVELS,
  TABLE_SETTING_LEVELS,
} from "./progressive-levels-batch3";

describe("progressive-levels-batch3", () => {
  it("provides 3 progressive levels for PlantParts, SolarSystem, MoonPhases, and TableSetting", () => {
    expect(PLANT_PARTS_LEVELS.map((l) => l.parts.length)).toEqual([3, 4, 6]);
    expect(SOLAR_SYSTEM_LEVELS.map((l) => l.bodies.length)).toEqual([3, 5, 7]);
    expect(MOON_PHASES_LEVELS.map((l) => l.phases.length)).toEqual([3, 4, 6]);
    expect(TABLE_SETTING_LEVELS.map((l) => l.items.length)).toEqual([3, 5, 7]);
  });

  it("assigns sequential 1..N order to every moon phases level", () => {
    for (const lvl of MOON_PHASES_LEVELS) {
      expect(lvl.phases.map((p) => p.order)).toEqual(lvl.phases.map((_, i) => i + 1));
    }
  });
});
