import { describe, expect, it } from "vitest";
import {
  COLOR_LEVELS,
  createColorSortingState,
  createShapeInsetState,
  createWoodenPuzzleState,
  isColorSortingComplete,
  isShapeInsetComplete,
  isWoodenPuzzleComplete,
  placePuzzlePiece,
  placeShapeInSlot,
  SHAPE_LEVELS,
  sortTokenIntoBowl,
  WOODEN_PUZZLES,
} from "./montessori-activities";

describe("Montessori shape inset levels", () => {
  it("supports progressive levels with up to 8 shapes and gentle control of error", () => {
    expect(SHAPE_LEVELS).toHaveLength(3);
    expect(SHAPE_LEVELS[2].shapes.length).toBeGreaterThanOrEqual(8);

    let state = createShapeInsetState(1);
    expect(state.shapes).toHaveLength(6);
    expect(isShapeInsetComplete(state)).toBe(false);

    const mismatch = placeShapeInSlot(state, state.shapes[0].id, state.shapes[1].id);
    expect(mismatch.outcome).toBe("mismatch");
    expect(mismatch.state.placedIds).toEqual([]);

    for (const shape of state.shapes) {
      const match = placeShapeInSlot(state, shape.id, shape.id);
      expect(match.outcome).toBe("matched");
      state = match.state;
    }

    expect(isShapeInsetComplete(state)).toBe(true);
  });
});

describe("Montessori color sorting levels", () => {
  it("supports 3-bowl and 5-bowl levels with identical tokens per color", () => {
    expect(COLOR_LEVELS).toHaveLength(2);
    expect(COLOR_LEVELS[0].bowls).toHaveLength(3);
    expect(COLOR_LEVELS[1].bowls).toHaveLength(5);

    let state = createColorSortingState(1);
    expect(state.remaining.length).toBeGreaterThanOrEqual(10);

    const first = state.remaining[0];
    const wrongBowl = state.bowls.find((b) => b.id !== first.color)!;
    expect(sortTokenIntoBowl(state, first.id, wrongBowl.id).outcome).toBe("mismatch");

    while (state.remaining.length > 0) {
      const token = state.remaining[0];
      const match = sortTokenIntoBowl(state, token.id, token.color);
      expect(match.outcome).toBe("matched");
      state = match.state;
    }

    expect(isColorSortingComplete(state)).toBe(true);
  });
});

describe("Montessori wooden puzzle", () => {
  it("places 4-piece nature puzzle tiles into matching slots until complete", () => {
    expect(WOODEN_PUZZLES.length).toBeGreaterThanOrEqual(2);
    let state = createWoodenPuzzleState(WOODEN_PUZZLES[0].id);
    expect(isWoodenPuzzleComplete(state)).toBe(false);

    expect(placePuzzlePiece(state, 0, 2).outcome).toBe("mismatch");

    for (const slot of [0, 1, 2, 3]) {
      const match = placePuzzlePiece(state, slot, slot);
      expect(match.outcome).toBe("matched");
      state = match.state;
    }

    expect(isWoodenPuzzleComplete(state)).toBe(true);
  });
});
