import { describe, expect, it } from "vitest";
import {
  createPinkTowerState,
  createPracticalLifeState,
  expectedNextTowerSize,
  isPinkTowerComplete,
  isPracticalLifeComplete,
  PINK_TOWER_LEVELS,
  placePinkTowerBlock,
  placePracticalItem,
  PRACTICAL_ROOMS,
  SANDPAPER_SETS,
} from "./montessori-advanced";

describe("Montessori Pink Tower (seriation by size)", () => {
  it("builds from largest block at the base to smallest at the top with 3 progressive levels (4, 6, 8 blocks)", () => {
    expect(PINK_TOWER_LEVELS).toHaveLength(3);
    expect(createPinkTowerState(2).totalBlocks).toBe(8);

    let state = createPinkTowerState(0);
    expect(expectedNextTowerSize(state)).toBe(4);
    expect(placePinkTowerBlock(state, 1).outcome).toBe("mismatch");

    for (const size of [4, 3, 2, 1]) {
      const res = placePinkTowerBlock(state, size);
      expect(res.outcome).toBe("matched");
      state = res.state;
    }

    expect(isPinkTowerComplete(state)).toBe(true);
    expect(expectedNextTowerSize(state)).toBeNull();
  });
});

describe("Montessori Practical Life sorting", () => {
  it("sorts everyday objects into kitchen, garden, and bedroom baskets", () => {
    expect(PRACTICAL_ROOMS).toHaveLength(3);
    let state = createPracticalLifeState();
    expect(isPracticalLifeComplete(state)).toBe(false);

    const first = state.remaining[0];
    const wrongRoom = PRACTICAL_ROOMS.find((r) => r.id !== first.room)!.id;
    expect(placePracticalItem(state, first.id, wrongRoom).outcome).toBe("mismatch");

    while (state.remaining.length > 0) {
      const item = state.remaining[0];
      const res = placePracticalItem(state, item.id, item.room);
      expect(res.outcome).toBe("matched");
      state = res.state;
    }

    expect(isPracticalLifeComplete(state)).toBe(true);
    expect(SANDPAPER_SETS).toHaveLength(2);
  });
});
