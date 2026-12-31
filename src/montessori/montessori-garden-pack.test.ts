import { describe, expect, it } from "vitest";
import {
  ANIMAL_TRACKS,
  ANIMAL_TRACKS_LEVELS,
  COLOR_MIXING_LEVELS,
  COLOR_MIX_ROUNDS,
  COMPASS_LEVELS,
  FOOD_ORIGINS,
  RECYCLING_BINS,
  RECYCLING_ITEMS,
  RECYCLING_LEVELS,
  SEED_TO_TABLE_ITEMS,
  SEED_TO_TABLE_LEVELS,
  getAnimalTrackOptions,
  getAnimalTracksLevel,
  getColorMixOptions,
  getColorMixingLevel,
  getCompassLevel,
  getRecyclingLevel,
  getSeedToTableLevel,
  getSeedToTableOptions,
  isCorrectAnimalTrack,
  isCorrectColorMix,
  isCorrectDirection,
  isCorrectRecyclingBin,
  isCorrectSeedOrigin,
} from "./montessori-garden-pack";

describe("montessori-garden-pack domain datasets and helpers", () => {
  describe("1. Del campo a la mesa (SeedToTable)", () => {
    it("provides 2 progressive levels with 4 and 6 foods", () => {
      expect(SEED_TO_TABLE_LEVELS).toHaveLength(2);
      expect(getSeedToTableLevel(0).label).toBe("Fácil");
      expect(getSeedToTableLevel(0).items).toHaveLength(4);
      expect(getSeedToTableLevel(1).label).toBe("Medio");
      expect(getSeedToTableLevel(1).items).toHaveLength(6);
      expect(getSeedToTableLevel(99).id).toBe("seed-easy");
    });

    it("includes valid origin options containing the correct answer for every food", () => {
      expect(FOOD_ORIGINS).toHaveLength(6);
      for (const item of SEED_TO_TABLE_ITEMS) {
        const options = getSeedToTableOptions(item);
        expect(options).toHaveLength(3);
        expect(options.some((opt) => opt.id === item.originId)).toBe(true);
        expect(isCorrectSeedOrigin(item.id, item.originId)).toBe(true);
      }
      expect(isCorrectSeedOrigin("pan", "abejas")).toBe(false);
      expect(isCorrectSeedOrigin("unknown", "trigo")).toBe(false);
    });
  });

  describe("2. Cuidamos la Tierra (RecyclingSort)", () => {
    it("provides 3 bins and 2 levels with 6 and 9 objects", () => {
      expect(RECYCLING_BINS.map((bin) => bin.id)).toEqual(["organic", "paper", "reusable"]);
      expect(RECYCLING_LEVELS).toHaveLength(2);
      expect(getRecyclingLevel(0).items).toHaveLength(6);
      expect(getRecyclingLevel(1).items).toHaveLength(9);
      expect(getRecyclingLevel(-1).id).toBe("recycle-easy");
    });

    it("validates sorting into organic, paper, and reusable bins", () => {
      for (const item of RECYCLING_ITEMS) {
        expect(isCorrectRecyclingBin(item.id, item.binId)).toBe(true);
      }
      expect(isCorrectRecyclingBin("banana-peel", "paper")).toBe(false);
      expect(isCorrectRecyclingBin("cardboard-box", "reusable")).toBe(false);
      expect(isCorrectRecyclingBin("glass-jar", "organic")).toBe(false);
      expect(isCorrectRecyclingBin("missing-item", "organic")).toBe(false);
    });
  });

  describe("3. Huellas en el bosque (AnimalTracks)", () => {
    it("provides 2 levels with 4 and 6 forest animals", () => {
      expect(ANIMAL_TRACKS_LEVELS).toHaveLength(2);
      expect(getAnimalTracksLevel(0).tracks).toHaveLength(4);
      expect(getAnimalTracksLevel(1).tracks).toHaveLength(6);
      expect(getAnimalTracksLevel(5).id).toBe("tracks-easy");
    });

    it("offers 3 distinct options including the matching animal for every track", () => {
      for (const track of ANIMAL_TRACKS) {
        const options = getAnimalTrackOptions(track);
        expect(options).toHaveLength(3);
        expect(options.some((opt) => opt.id === track.id)).toBe(true);
        expect(isCorrectAnimalTrack(track.id, track.id)).toBe(true);
      }
      expect(isCorrectAnimalTrack("duck", "bear")).toBe(false);
      expect(isCorrectAnimalTrack("cat", "deer")).toBe(false);
    });
  });

  describe("4. Mezcla de colores (ColorMixing)", () => {
    it("provides 2 levels with 3 primary mixes and 6 mixes with soft tones", () => {
      expect(COLOR_MIXING_LEVELS).toHaveLength(2);
      expect(getColorMixingLevel(0).rounds).toHaveLength(3);
      expect(getColorMixingLevel(1).rounds).toHaveLength(6);
      expect(getColorMixingLevel(42).id).toBe("mix-easy");
    });

    it("validates every watercolor mix and includes its result in options", () => {
      for (const round of COLOR_MIX_ROUNDS) {
        const options = getColorMixOptions(round);
        expect(options).toHaveLength(3);
        expect(options.some((opt) => opt.id === round.id)).toBe(true);
        expect(isCorrectColorMix(round.id, round.id)).toBe(true);
      }
      expect(isCorrectColorMix("orange", "green")).toBe(false);
      expect(isCorrectColorMix("pink", "gray")).toBe(false);
    });
  });

  describe("5. Arriba, abajo, izquierda y derecha (CompassDirections)", () => {
    it("provides 3 levels: up/down, left/right, and all 4 directions", () => {
      expect(COMPASS_LEVELS).toHaveLength(3);
      expect(getCompassLevel(0).directions.map((d) => d.id)).toEqual(["up", "down"]);
      expect(getCompassLevel(1).directions.map((d) => d.id)).toEqual(["left", "right"]);
      expect(getCompassLevel(2).directions.map((d) => d.id)).toEqual([
        "up",
        "down",
        "left",
        "right",
      ]);
      expect(getCompassLevel(99).id).toBe("compass-easy");
    });

    it("ensures every round direction belongs to its level directions and validates choices", () => {
      for (const level of COMPASS_LEVELS) {
        const allowed = new Set(level.directions.map((d) => d.id));
        for (const round of level.rounds) {
          expect(allowed.has(round.direction)).toBe(true);
          expect(isCorrectDirection(round, round.direction)).toBe(true);
          const wrong = level.directions.find((d) => d.id !== round.direction);
          expect(wrong).toBeDefined();
          if (wrong) {
            expect(isCorrectDirection(round, wrong.id)).toBe(false);
          }
        }
      }
    });
  });
});
