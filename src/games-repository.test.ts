import { describe, expect, it } from "vitest";
import {
  BUILTIN_DIFFICULTY_FILTERS,
  createMemoryGamesRepository,
  GameValidationError,
  MONTESSORI_GAME_CATALOG,
  SAMPLE_FAMILY_GAMES,
} from "./games-repository";

describe("GamesRepository", () => {
  it("exposes all 69 built-in Montessori activities across all 6 Montessori areas with difficulty levels", () => {
    const repo = createMemoryGamesRepository(["profile-1", "profile-2"]);
    expect(MONTESSORI_GAME_CATALOG).toHaveLength(69);
    expect(BUILTIN_DIFFICULTY_FILTERS.map((f) => f.id)).toEqual(["all", "easy", "medium", "advanced"]);
    const validDifficulties = new Set(["easy", "medium", "advanced"]);
    for (const game of MONTESSORI_GAME_CATALOG) {
      expect(validDifficulties.has(game.difficulty)).toBe(true);
    }
    expect(MONTESSORI_GAME_CATALOG.some((g) => g.difficulty === "easy")).toBe(true);
    expect(MONTESSORI_GAME_CATALOG.some((g) => g.difficulty === "medium")).toBe(true);
    expect(MONTESSORI_GAME_CATALOG.some((g) => g.difficulty === "advanced")).toBe(true);
    expect(MONTESSORI_GAME_CATALOG.some((g) => g.id === "solar-system")).toBe(true);
    expect(MONTESSORI_GAME_CATALOG.some((g) => g.id === "human-body")).toBe(true);
    expect(MONTESSORI_GAME_CATALOG.some((g) => g.id === "five-senses")).toBe(true);
    expect(MONTESSORI_GAME_CATALOG.some((g) => g.id === "rhyming-words")).toBe(true);
    expect(MONTESSORI_GAME_CATALOG.some((g) => g.id === "number-rods")).toBe(true);
    expect(MONTESSORI_GAME_CATALOG.some((g) => g.id === "food-chain")).toBe(true);
    expect(MONTESSORI_GAME_CATALOG.some((g) => g.id === "gentle-syllables")).toBe(true);
    expect(MONTESSORI_GAME_CATALOG.some((g) => g.id === "emotions-corner")).toBe(true);
    expect(MONTESSORI_GAME_CATALOG.some((g) => g.id === "continents-map")).toBe(true);
    expect(MONTESSORI_GAME_CATALOG.some((g) => g.id === "fraction-circles")).toBe(true);
    expect(repo.isBuiltinEnabled("profile-1", "pink-tower")).toBe(true);

    repo.setBuiltinEnabled("profile-1", "pink-tower", false);
    expect(repo.isBuiltinEnabled("profile-1", "pink-tower")).toBe(false);
    expect(repo.isBuiltinEnabled("profile-2", "pink-tower")).toBe(true);
  });

  it("seeds starter family games (quiz, pairs, baskets) and approves them for profiles", () => {
    const repo = createMemoryGamesRepository(["profile-1", "profile-2"]);
    const all = repo.listFamilyGames();
    expect(all).toHaveLength(SAMPLE_FAMILY_GAMES.length);
    expect(new Set(all.map((g) => g.kind))).toEqual(new Set(["quiz", "pairs", "baskets"]));
    expect(repo.listApprovedFamilyGames("profile-1")).toHaveLength(SAMPLE_FAMILY_GAMES.length);

    repo.setFamilyGameApproved("profile-1", all[0].id, false);
    expect(repo.listApprovedFamilyGames("profile-1")).toHaveLength(SAMPLE_FAMILY_GAMES.length - 1);
    expect(repo.listApprovedFamilyGames("profile-2")).toHaveLength(SAMPLE_FAMILY_GAMES.length);
  });

  it("creates, updates, and deletes a parent quiz game with strict validation", () => {
    const repo = createMemoryGamesRepository(["profile-1"]);

    expect(() =>
      repo.saveFamilyGame({
        kind: "quiz",
        title: "   ",
        profileIds: ["profile-1"],
        questions: [],
      }),
    ).toThrow(GameValidationError);

    const created = repo.saveFamilyGame({
      kind: "quiz",
      title: "Animales del cuento",
      relatedVideoId: "miralu-butterfly-2",
      profileIds: ["profile-1"],
      questions: [
        {
          id: "q1",
          prompt: "¿Qué animal voló hacia el sol?",
          options: [
            { id: "o1", label: "Mariposa", emoji: "🦋" },
            { id: "o2", label: "Perro", emoji: "🐶" },
          ],
          correctOptionId: "o1",
        },
      ],
    });

    expect(created.origin).toBe("family");
    expect(repo.listApprovedFamilyGames("profile-1").some((g) => g.id === created.id)).toBe(true);

    const updated = repo.saveFamilyGame({
      ...created,
      title: "Animales del jardín",
    });
    expect(updated.id).toBe(created.id);
    expect(updated.title).toBe("Animales del jardín");

    repo.deleteFamilyGame(created.id);
    expect(repo.listFamilyGames().some((g) => g.id === created.id)).toBe(false);
  });

  it("creates pairs and baskets family games and validates minimum items", () => {
    const repo = createMemoryGamesRepository(["profile-1"]);

    expect(() =>
      repo.saveFamilyGame({
        kind: "pairs",
        title: "Solo uno",
        profileIds: ["profile-1"],
        pairs: [{ id: "p1", leftLabel: "Sol", leftEmoji: "☀️", rightLabel: "Día", rightEmoji: "🌤️" }],
      }),
    ).toThrow(GameValidationError);

    const pairsGame = repo.saveFamilyGame({
      kind: "pairs",
      title: "Animales y sonidos",
      profileIds: ["profile-1"],
      pairs: [
        { id: "p1", leftLabel: "Vaca", leftEmoji: "🐄", rightLabel: "Muuu", rightEmoji: "🔊" },
        { id: "p2", leftLabel: "Gato", leftEmoji: "🐱", rightLabel: "Miau", rightEmoji: "💬" },
      ],
    });
    expect(pairsGame.kind).toBe("pairs");

    const basketsGame = repo.saveFamilyGame({
      kind: "baskets",
      title: "Frutas y animales",
      profileIds: ["profile-1"],
      basketA: { label: "Frutas", emoji: "🍎" },
      basketB: { label: "Animales", emoji: "🐾" },
      items: [
        { id: "i1", label: "Banano", emoji: "🍌", basket: "A" },
        { id: "i2", label: "Perro", emoji: "🐶", basket: "B" },
      ],
    });
    expect(basketsGame.kind).toBe("baskets");
  });
});
