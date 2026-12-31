import { describe, expect, it } from "vitest";
import { SAMPLE_FAMILY_GAMES } from "../games-repository";
import { BATCH2_SAMPLE_FAMILY_GAMES } from "./family-games-batch2";

const FORBIDDEN_WORDS = /\b(puntos|racha|tiempo|sparkle|sparkles)\b|✨/i;

describe("BATCH2_SAMPLE_FAMILY_GAMES", () => {
  it("provides 10 starter family games covering quiz, pairs, and baskets", () => {
    expect(BATCH2_SAMPLE_FAMILY_GAMES).toHaveLength(10);

    const kinds = new Set(BATCH2_SAMPLE_FAMILY_GAMES.map((g) => g.kind));
    expect(kinds).toEqual(new Set(["quiz", "pairs", "baskets"]));

    expect(BATCH2_SAMPLE_FAMILY_GAMES.filter((g) => g.kind === "quiz")).toHaveLength(2);
    expect(BATCH2_SAMPLE_FAMILY_GAMES.filter((g) => g.kind === "pairs")).toHaveLength(4);
    expect(BATCH2_SAMPLE_FAMILY_GAMES.filter((g) => g.kind === "baskets")).toHaveLength(4);
  });

  it("uses unique sample-b2-* IDs globally unique alongside SAMPLE_FAMILY_GAMES, sequential createdAt 200..209, and valid metadata", () => {
    const nonBatch2SampleIds = SAMPLE_FAMILY_GAMES.filter(
      (g) => !g.id.startsWith("sample-b2-"),
    ).map((g) => g.id);
    const batch2Ids = BATCH2_SAMPLE_FAMILY_GAMES.map((g) => g.id);

    expect(new Set(batch2Ids).size).toBe(batch2Ids.length);
    expect(new Set(SAMPLE_FAMILY_GAMES.map((g) => g.id)).size).toBe(
      SAMPLE_FAMILY_GAMES.length,
    );
    expect(new Set([...nonBatch2SampleIds, ...batch2Ids]).size).toBe(
      nonBatch2SampleIds.length + batch2Ids.length,
    );

    BATCH2_SAMPLE_FAMILY_GAMES.forEach((game, index) => {
      expect(game.id.startsWith("sample-b2-")).toBe(true);
      expect(game.origin).toBe("sample");
      expect(game.profileIds).toEqual([]);
      expect(game.createdAt).toBe(200 + index);
      expect(game.title.trim().length).toBeGreaterThan(0);
    });
  });

  it("includes story tie-in quizzes for milo and paco", () => {
    const videoIds = BATCH2_SAMPLE_FAMILY_GAMES.filter((g) => g.kind === "quiz").map(
      (g) => g.relatedVideoId,
    );
    expect(videoIds).toEqual(["miralu-story-milo", "miralu-story-paco"]);
  });

  it("validates quiz correctOptionId, pairs >= 2, and baskets >= 2 items", () => {
    for (const game of BATCH2_SAMPLE_FAMILY_GAMES) {
      if (game.kind === "quiz") {
        expect(game.questions.length).toBeGreaterThanOrEqual(2);
        const questionIds = game.questions.map((q) => q.id);
        expect(new Set(questionIds).size).toBe(questionIds.length);
        for (const q of game.questions) {
          expect(q.options.length).toBeGreaterThanOrEqual(2);
          const optionIds = q.options.map((o) => o.id);
          expect(new Set(optionIds).size).toBe(optionIds.length);
          expect(optionIds).toContain(q.correctOptionId);
        }
      } else if (game.kind === "pairs") {
        expect(game.pairs.length).toBeGreaterThanOrEqual(2);
        const pairIds = game.pairs.map((p) => p.id);
        expect(new Set(pairIds).size).toBe(pairIds.length);
      } else {
        expect(game.basketA.label.trim().length).toBeGreaterThan(0);
        expect(game.basketB.label.trim().length).toBeGreaterThan(0);
        expect(game.items.length).toBeGreaterThanOrEqual(2);
        const itemIds = game.items.map((item) => item.id);
        expect(new Set(itemIds).size).toBe(itemIds.length);
        expect(game.items.some((item) => item.basket === "A")).toBe(true);
        expect(game.items.some((item) => item.basket === "B")).toBe(true);
      }
    }
  });

  it("contains zero forbidden gamification or sparkle words", () => {
    const serialized = JSON.stringify(BATCH2_SAMPLE_FAMILY_GAMES);
    expect(serialized).not.toMatch(FORBIDDEN_WORDS);
  });
});
