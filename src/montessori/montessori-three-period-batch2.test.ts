import { describe, expect, it } from "vitest";
import { BATCH2_THREE_PERIOD_DECKS } from "./montessori-three-period-batch2";
import { EXTRA_THREE_PERIOD_DECKS } from "./montessori-three-period-extra";
import { THREE_PERIOD_COLLECTIONS } from "./three-period-data";

const FORBIDDEN_WORDS = /\b(puntos|racha|tiempo|sparkle|sparkles)\b|✨/i;

describe("BATCH2_THREE_PERIOD_DECKS", () => {
  it("provides 6 new Montessori vocabulary decks with 4 real-world cards each", () => {
    expect(BATCH2_THREE_PERIOD_DECKS).toHaveLength(6);

    for (const deck of BATCH2_THREE_PERIOD_DECKS) {
      expect(deck.id.trim().length).toBeGreaterThan(0);
      expect(deck.title.trim().length).toBeGreaterThan(0);
      expect(deck.subtitle.trim().length).toBeGreaterThan(0);
      expect(deck.cards).toHaveLength(4);

      for (const card of deck.cards) {
        expect(card.id.trim().length).toBeGreaterThan(0);
        expect(card.label.trim().length).toBeGreaterThan(0);
        expect(["el", "la"]).toContain(card.article);
        expect(card.spokenIntro.trim().length).toBeGreaterThan(0);
        expect(card.emoji.trim().length).toBeGreaterThan(0);
        expect(card.bgTint).toMatch(/^#[0-9A-Fa-f]{6}$/);
        expect(card.accent).toMatch(/^#[0-9A-Fa-f]{6}$/);
      }
    }
  });

  it("uses unique deck IDs and card IDs with zero collisions against base and extra collections", () => {
    const existingCollections = [
      ...THREE_PERIOD_COLLECTIONS,
      ...EXTRA_THREE_PERIOD_DECKS,
    ];
    const existingDeckIds = new Set(existingCollections.map((d) => d.id));
    const existingCardIds = new Set(
      existingCollections.flatMap((d) => d.cards.map((c) => c.id)),
    );

    const batch2DeckIds = BATCH2_THREE_PERIOD_DECKS.map((d) => d.id);
    const batch2CardIds = BATCH2_THREE_PERIOD_DECKS.flatMap((d) =>
      d.cards.map((c) => c.id),
    );

    expect(new Set(batch2DeckIds).size).toBe(batch2DeckIds.length);
    expect(new Set(batch2CardIds).size).toBe(batch2CardIds.length);

    for (const deckId of batch2DeckIds) {
      expect(existingDeckIds.has(deckId)).toBe(false);
    }
    for (const cardId of batch2CardIds) {
      expect(existingCardIds.has(cardId)).toBe(false);
    }
  });

  it("contains zero forbidden gamification or sparkle words", () => {
    for (const deck of BATCH2_THREE_PERIOD_DECKS) {
      expect(deck.title).not.toMatch(FORBIDDEN_WORDS);
      expect(deck.subtitle).not.toMatch(FORBIDDEN_WORDS);
      for (const card of deck.cards) {
        expect(card.label).not.toMatch(FORBIDDEN_WORDS);
        expect(card.spokenIntro).not.toMatch(FORBIDDEN_WORDS);
        expect(card.emoji).not.toMatch(FORBIDDEN_WORDS);
      }
    }
  });
});
