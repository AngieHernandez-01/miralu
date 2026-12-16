import { describe, expect, it } from "vitest";
import {
  COLOR_SORTING_BOWLS,
  createColorSortingState,
  createShapeInsetState,
  isColorSortingComplete,
  isShapeInsetComplete,
  placeShapeInSlot,
  SHAPE_INSET_ITEMS,
  sortTokenIntoBowl,
} from "./montessori-activities";

describe("Montessori shape inset (isolation of shape)", () => {
  it("starts with all four wooden shapes unplaced and places matching shapes gently", () => {
    let state = createShapeInsetState();
    expect(state.placedIds).toEqual([]);
    expect(isShapeInsetComplete(state)).toBe(false);

    const mismatch = placeShapeInSlot(state, "circle", "square");
    expect(mismatch.outcome).toBe("mismatch");
    expect(mismatch.state.placedIds).toEqual([]);

    for (const item of SHAPE_INSET_ITEMS) {
      const match = placeShapeInSlot(state, item.id, item.id);
      expect(match.outcome).toBe("matched");
      state = match.state;
    }

    expect(isShapeInsetComplete(state)).toBe(true);
    expect(state.placedIds).toHaveLength(SHAPE_INSET_ITEMS.length);
  });
});

describe("Montessori color sorting (isolation of color)", () => {
  it("sorts identical tokens into matching calm bowls with gentle control of error", () => {
    let state = createColorSortingState();
    expect(isColorSortingComplete(state)).toBe(false);
    expect(COLOR_SORTING_BOWLS).toHaveLength(3);

    const firstToken = state.remaining[0];
    const wrongBowl = COLOR_SORTING_BOWLS.find((b) => b.id !== firstToken.color)!;
    const mismatch = sortTokenIntoBowl(state, firstToken.id, wrongBowl.id);
    expect(mismatch.outcome).toBe("mismatch");
    expect(mismatch.state.remaining).toHaveLength(state.remaining.length);

    while (state.remaining.length > 0) {
      const token = state.remaining[0];
      const match = sortTokenIntoBowl(state, token.id, token.color);
      expect(match.outcome).toBe("matched");
      state = match.state;
    }

    expect(isColorSortingComplete(state)).toBe(true);
  });
});
