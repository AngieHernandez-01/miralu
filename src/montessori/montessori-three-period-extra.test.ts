import { describe, expect, it } from "vitest";
import { EXTRA_THREE_PERIOD_DECKS } from "./montessori-three-period-extra";
import { THREE_PERIOD_COLLECTIONS } from "./three-period-data";

const FORBIDDEN_WORDS = /\b(puntos|racha|tiempo|sparkle|sparkles)\b|✨/i;

describe("EXTRA_THREE_PERIOD_DECKS", () => {
  it("provides 6 new Montessori vocabulary decks with 4 real-world cards each", () => {
    expect(EXTRA_THREE_PERIOD_DECKS).toHaveLength(6);

    for (const deck of EXTRA_THREE_PERIOD_DECKS) {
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

  it("uses unique deck IDs and card IDs that do not collide with base collections", () => {
    const baseDeckIds = new Set(THREE_PERIOD_COLLECTIONS.map((d) => d.id));
    const baseCardIds = new Set(
      THREE_PERIOD_COLLECTIONS.flatMap((d) => d.cards.map((c) => c.id)),
    );

    const extraDeckIds = EXTRA_THREE_PERIOD_DECKS.map((d) => d.id);
    const extraCardIds = EXTRA_THREE_PERIOD_DECKS.flatMap((d) =>
      d.cards.map((c) => c.id),
    );

    expect(new Set(extraDeckIds).size).toBe(extraDeckIds.length);
    expect(new Set(extraCardIds).size).toBe(extraCardIds.length);

    for (const deckId of extraDeckIds) {
      expect(baseDeckIds.has(deckId)).toBe(false);
    }
    for (const cardId of extraCardIds) {
      expect(baseCardIds.has(cardId)).toBe(false);
    }
  });

  it("contains zero forbidden gamification or sparkle words", () => {
    for (const deck of EXTRA_THREE_PERIOD_DECKS) {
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
