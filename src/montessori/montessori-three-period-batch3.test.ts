import { describe, expect, it } from "vitest";
import { THREE_PERIOD_COLLECTIONS } from "./three-period-data";
import { EXTRA_THREE_PERIOD_DECKS } from "./montessori-three-period-extra";
import { BATCH2_THREE_PERIOD_DECKS } from "./montessori-three-period-batch2";
import { BATCH3_THREE_PERIOD_DECKS } from "./montessori-three-period-batch3";

describe("BATCH3_THREE_PERIOD_DECKS", () => {
  it("provides 6 new 4-card decks with globally unique IDs", () => {
    expect(BATCH3_THREE_PERIOD_DECKS).toHaveLength(6);
    const existing = new Set([
      ...THREE_PERIOD_COLLECTIONS.map((c) => c.id),
      ...EXTRA_THREE_PERIOD_DECKS.map((c) => c.id),
      ...BATCH2_THREE_PERIOD_DECKS.map((c) => c.id),
    ]);
    for (const deck of BATCH3_THREE_PERIOD_DECKS) {
      expect(existing.has(deck.id)).toBe(false);
      expect(deck.cards).toHaveLength(4);
    }
  });
});
