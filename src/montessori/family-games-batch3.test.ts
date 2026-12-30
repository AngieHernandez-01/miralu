import { describe, expect, it } from "vitest";
import { BATCH3_SAMPLE_FAMILY_GAMES } from "./family-games-batch3";

describe("BATCH3_SAMPLE_FAMILY_GAMES", () => {
  it("provides 10 valid starter family games across quiz, pairs, and baskets", () => {
    expect(BATCH3_SAMPLE_FAMILY_GAMES).toHaveLength(10);
    expect(new Set(BATCH3_SAMPLE_FAMILY_GAMES.map((g) => g.id)).size).toBe(10);
    expect(BATCH3_SAMPLE_FAMILY_GAMES.filter((g) => g.kind === "quiz")).toHaveLength(2);
    expect(BATCH3_SAMPLE_FAMILY_GAMES.filter((g) => g.kind === "pairs")).toHaveLength(4);
    expect(BATCH3_SAMPLE_FAMILY_GAMES.filter((g) => g.kind === "baskets")).toHaveLength(4);
  });
});
