import { describe, expect, it } from "vitest";
import {
  COLOR_GRADING_LEVELS,
  createBellMatchState,
  createColorGradingState,
  createNatureCycleState,
  isBellMatchComplete,
  isColorGradingComplete,
  isNatureCycleComplete,
  NATURE_CYCLES,
  pickBellForMatch,
  placeColorShade,
  placeNatureStep,
} from "./montessori-expansion";

describe("Montessori expansion activities (pure state & control of error)", () => {
  it("guides nature cycles step by step from step 1 to 4 with gentle control of error", () => {
    expect(NATURE_CYCLES).toHaveLength(3);
    let state = createNatureCycleState(0);
    expect(isNatureCycleComplete(state)).toBe(false);

    // Out-of-order step is gently rejected without mutating placed steps.
    const wrong = placeNatureStep(state, "seed-4");
    expect(wrong.outcome).toBe("mismatch");
    expect(wrong.state.placedIds).toEqual([]);

    for (const step of NATURE_CYCLES[0].steps) {
      const res = placeNatureStep(state, step.id);
      expect(res.outcome).toBe("matched");
      state = res.state;
    }
    expect(isNatureCycleComplete(state)).toBe(true);
  });

  it("grades Montessori Color Box III tablets from lightest to darkest shade", () => {
    expect(COLOR_GRADING_LEVELS).toHaveLength(3);
    let state = createColorGradingState(0);

    // Selecting darkest shade first is a mismatch.
    expect(placeColorShade(state, 4).outcome).toBe("mismatch");

    for (let rank = 1; rank <= COLOR_GRADING_LEVELS[0].shades.length; rank++) {
      const res = placeColorShade(state, rank);
      expect(res.outcome).toBe("matched");
      state = res.state;
    }
    expect(isColorGradingComplete(state)).toBe(true);
  });

  it("matches Montessori bell pairs by note frequency without scores or penalties", () => {
    let state = createBellMatchState(0);
    expect(isBellMatchComplete(state)).toBe(false);

    // Group bell IDs by noteId and match each pair cleanly.
    const byNote = new Map<string, string[]>();
    for (const bell of state.bells) {
      const list = byNote.get(bell.noteId) ?? [];
      list.push(bell.id);
      byNote.set(bell.noteId, list);
    }

    for (const [firstId, secondId] of byNote.values()) {
      const r1 = pickBellForMatch(state, firstId);
      expect(r1.outcome).toBe("selected");
      state = r1.state;

      const r2 = pickBellForMatch(state, secondId);
      expect(r2.outcome).toBe("matched");
      state = r2.state;
    }

    expect(isBellMatchComplete(state)).toBe(true);
  });
});
