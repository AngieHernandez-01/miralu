import { describe, expect, it } from "vitest";
import {
  advancePeriodTwoSelection,
  createThreePeriodState,
  THREE_PERIOD_COLLECTIONS,
} from "./three-period-data";

describe("Montessori Three-Period Lesson data & state transitions", () => {
  it("provides at least 4 calm real-world collections with 3 cards each", () => {
    expect(THREE_PERIOD_COLLECTIONS.length).toBeGreaterThanOrEqual(4);
    for (const collection of THREE_PERIOD_COLLECTIONS) {
      expect(collection.cards).toHaveLength(3);
      for (const card of collection.cards) {
        expect(card.label.length).toBeGreaterThan(0);
        expect(card.spokenIntro.length).toBeGreaterThan(0);
      }
    }
  });

  it("applies Montessori control of error in Period 2 without penalties and advances to Period 3", () => {
    const collection = THREE_PERIOD_COLLECTIONS[0];
    let state = createThreePeriodState(collection.id);
    expect(state.period).toBe(1);

    // Wrong tap gives gentle corrective naming without losing progress
    const wrongCard = collection.cards[1];
    const wrongAttempt = advancePeriodTwoSelection(
      { ...state, period: 2, targetIndex: 0 },
      wrongCard.id,
      collection,
    );
    expect(wrongAttempt.matched).toBe(false);
    expect(wrongAttempt.gentleMessage).toContain(wrongCard.label);
    expect(wrongAttempt.nextState.targetIndex).toBe(0);
    expect(wrongAttempt.nextState.period).toBe(2);

    // Matching all 3 targets moves cleanly to Period 3 (Recall)
    state = { ...state, period: 2, targetIndex: 0 };
    for (let i = 0; i < 3; i += 1) {
      const res = advancePeriodTwoSelection(state, collection.cards[i].id, collection);
      expect(res.matched).toBe(true);
      state = res.nextState;
    }
    expect(state.period).toBe(3);
    expect(state.targetIndex).toBe(0);
  });
});
