import { describe, expect, it } from "vitest";
import {
  checkPatternAnswer,
  checkPhonicsAnswer,
  COUNTING_ROUNDS,
  createMemoryState,
  flipMemoryCard,
  isMemoryComplete,
  PATTERN_LEVELS,
  PHONICS_LEVELS,
  resolveMemoryMismatch,
} from "./montessori-curriculum";

describe("Montessori math curriculum", () => {
  it("provides progressive counting (1-5, 1-10) and visual addition rounds", () => {
    expect(COUNTING_ROUNDS[0].length).toBeGreaterThanOrEqual(4);
    expect(COUNTING_ROUNDS[1].length).toBeGreaterThanOrEqual(4);
    expect(COUNTING_ROUNDS[2].every((r) => typeof r.addendA === "number" && r.addendA + (r.addendB ?? 0) === r.target)).toBe(true);
  });
});

describe("Montessori pattern sequences", () => {
  it("validates ABAB, AABB, and ABC pattern predictions", () => {
    expect(PATTERN_LEVELS).toHaveLength(3);
    const round = PATTERN_LEVELS[0].rounds[0];
    expect(checkPatternAnswer(round, round.answer)).toBe(true);
    const wrong = round.choices.find((c) => c !== round.answer)!;
    expect(checkPatternAnswer(round, wrong)).toBe(false);
  });
});

describe("Montessori phonics letters", () => {
  it("covers Spanish vowels and initial consonants with exact letter matching", () => {
    expect(PHONICS_LEVELS).toHaveLength(2);
    expect(PHONICS_LEVELS[0].rounds.map((r) => r.letter)).toEqual(["A", "E", "I", "O", "U"]);
    const first = PHONICS_LEVELS[0].rounds[0];
    expect(checkPhonicsAnswer(first, "A")).toBe(true);
    expect(checkPhonicsAnswer(first, "O")).toBe(false);
  });
});

describe("Montessori calm memory pairs", () => {
  it("matches pairs and flips back non-matching cards cleanly", () => {
    let state = createMemoryState(0);
    expect(state.cards).toHaveLength(6);
    expect(isMemoryComplete(state)).toBe(false);

    const first = state.cards[0];
    const match = state.cards.find((c) => c.symbol === first.symbol && c.id !== first.id)!;
    const other = state.cards.find((c) => c.symbol !== first.symbol)!;

    let mismatchState = flipMemoryCard(state, first.id);
    mismatchState = flipMemoryCard(mismatchState, other.id);
    expect(mismatchState.pendingMismatch).toBe(true);
    mismatchState = resolveMemoryMismatch(mismatchState);
    expect(mismatchState.flippedIds).toEqual([]);

    state = flipMemoryCard(state, first.id);
    state = flipMemoryCard(state, match.id);
    expect(state.matchedSymbols).toContain(first.symbol);
  });
});
