import { describe, expect, it } from "vitest";
import { SAMPLE_FAMILY_GAMES } from "../games-repository";
import { EXTRA_SAMPLE_FAMILY_GAMES } from "./family-games-extra";

const FORBIDDEN_WORDS = /\b(puntos|racha|tiempo|sparkle|sparkles)\b|✨/i;

describe("EXTRA_SAMPLE_FAMILY_GAMES", () => {
  it("provides 10 starter family games covering quiz, pairs, and baskets", () => {
    expect(EXTRA_SAMPLE_FAMILY_GAMES).toHaveLength(10);

    const kinds = new Set(EXTRA_SAMPLE_FAMILY_GAMES.map((g) => g.kind));
    expect(kinds).toEqual(new Set(["quiz", "pairs", "baskets"]));

    expect(EXTRA_SAMPLE_FAMILY_GAMES.filter((g) => g.kind === "quiz")).toHaveLength(3);
    expect(EXTRA_SAMPLE_FAMILY_GAMES.filter((g) => g.kind === "pairs")).toHaveLength(3);
    expect(EXTRA_SAMPLE_FAMILY_GAMES.filter((g) => g.kind === "baskets")).toHaveLength(4);
  });

  it("uses unique sample-extra-* IDs, sequential createdAt from 100, and valid metadata", () => {
    const allIds = new Set(SAMPLE_FAMILY_GAMES.map((g) => g.id));
    const extraIds = EXTRA_SAMPLE_FAMILY_GAMES.map((g) => g.id);

    expect(allIds.size).toBe(SAMPLE_FAMILY_GAMES.length);
    expect(new Set(extraIds).size).toBe(extraIds.length);

    EXTRA_SAMPLE_FAMILY_GAMES.forEach((game, index) => {
      expect(game.id.startsWith("sample-extra-")).toBe(true);
      expect(allIds.has(game.id)).toBe(true);
      expect(game.origin).toBe("sample");
      expect(game.profileIds).toEqual([]);
      expect(game.createdAt).toBe(100 + index);
      expect(game.title.trim().length).toBeGreaterThan(0);
    });
  });

  it("includes story tie-in quizzes for lunita, tina, and bosque-numeros", () => {
    const videoIds = EXTRA_SAMPLE_FAMILY_GAMES.filter((g) => g.kind === "quiz").map(
      (g) => g.relatedVideoId,
    );
    expect(videoIds).toEqual([
      "miralu-story-lunita",
      "miralu-story-tina",
      "miralu-story-bosque-numeros",
    ]);
  });

  it("validates quiz correctOptionId, pairs >= 2, and baskets >= 2 items", () => {
    for (const game of EXTRA_SAMPLE_FAMILY_GAMES) {
      if (game.kind === "quiz") {
        expect(game.questions.length).toBeGreaterThanOrEqual(2);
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
        expect(game.items.some((item) => item.basket === "A")).toBe(true);
        expect(game.items.some((item) => item.basket === "B")).toBe(true);
      }
    }
  });

  it("contains zero forbidden gamification or sparkle words", () => {
    const serialized = JSON.stringify(EXTRA_SAMPLE_FAMILY_GAMES);
    expect(serialized).not.toMatch(FORBIDDEN_WORDS);
  });
});
