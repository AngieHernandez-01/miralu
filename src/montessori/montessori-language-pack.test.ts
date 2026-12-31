import { describe, expect, it } from "vitest";
import {
  BELL_ECHO_LEVELS,
  ECHO_BELL_NOTES,
  evaluateBellEchoInput,
  GENTLE_SYLLABLE_WORDS,
  getEchoBellById,
  getSyllableChoices,
  getTextureCategory,
  isCorrectOpposite,
  isCorrectSecondSyllable,
  isCorrectSyllablePair,
  isCorrectTextureMatch,
  OPPOSITE_ROUNDS,
  WORLD_TEXTURE_ITEMS,
  WORLD_TEXTURES,
} from "./montessori-language-pack";

describe("Sílabas suaves dataset and helpers", () => {
  it("contains all 8 two-syllable Spanish words with matching syllable joins", () => {
    expect(GENTLE_SYLLABLE_WORDS.map((w) => w.word)).toEqual([
      "MANO",
      "LUNA",
      "SOPA",
      "CASA",
      "PATO",
      "NUBE",
      "GATO",
      "ROSA",
    ]);

    for (const entry of GENTLE_SYLLABLE_WORDS) {
      expect(entry.firstSyllable + entry.secondSyllable).toBe(entry.word);
      expect(entry.distractors).not.toContain(entry.firstSyllable);
      expect(entry.distractors).not.toContain(entry.secondSyllable);
    }
  });

  it("builds unique choices for easy and medium levels", () => {
    for (const entry of GENTLE_SYLLABLE_WORDS) {
      const easy = getSyllableChoices(entry, "easy");
      expect(easy).toHaveLength(3);
      expect(new Set(easy).size).toBe(3);
      expect(easy).toContain(entry.secondSyllable);

      const medium = getSyllableChoices(entry, "medium");
      expect(medium).toHaveLength(4);
      expect(new Set(medium).size).toBe(4);
      expect(medium).toContain(entry.firstSyllable);
      expect(medium).toContain(entry.secondSyllable);
    }
  });

  it("validates second syllable and full syllable pairs accurately", () => {
    expect(isCorrectSecondSyllable("mano", "NO")).toBe(true);
    expect(isCorrectSecondSyllable("mano", "no")).toBe(true);
    expect(isCorrectSecondSyllable("mano", "SA")).toBe(false);
    expect(isCorrectSecondSyllable("unknown", "NO")).toBe(false);

    expect(isCorrectSyllablePair("luna", "LU", "NA")).toBe(true);
    expect(isCorrectSyllablePair("luna", "NA", "LU")).toBe(false);
    expect(isCorrectSyllablePair("rosa", "RO", "SA")).toBe(true);
    expect(isCorrectSyllablePair("unknown", "RO", "SA")).toBe(false);
  });
});

describe("Eco de campanas dataset and helpers", () => {
  it("provides 5 ascending pentatonic notes and 3 progressive levels (2, 3, 4 notes)", () => {
    expect(ECHO_BELL_NOTES).toHaveLength(5);
    for (let i = 1; i < ECHO_BELL_NOTES.length; i += 1) {
      expect(ECHO_BELL_NOTES[i].frequencyHz).toBeGreaterThan(
        ECHO_BELL_NOTES[i - 1].frequencyHz,
      );
    }

    expect(BELL_ECHO_LEVELS.map((lvl) => lvl.noteCount)).toEqual([2, 3, 4]);
    for (const level of BELL_ECHO_LEVELS) {
      expect(level.sequences.length).toBeGreaterThanOrEqual(2);
      for (const seq of level.sequences) {
        expect(seq).toHaveLength(level.noteCount);
        for (const noteId of seq) {
          expect(getEchoBellById(noteId)).toBeDefined();
        }
      }
    }
  });

  it("evaluates sequential auditory memory input step by step", () => {
    const target = ["do", "mi", "sol"] as const;
    expect(evaluateBellEchoInput(target, [])).toBe("in_progress");
    expect(evaluateBellEchoInput(target, ["do"])).toBe("in_progress");
    expect(evaluateBellEchoInput(target, ["do", "mi"])).toBe("in_progress");
    expect(evaluateBellEchoInput(target, ["do", "mi", "sol"])).toBe("completed");
    expect(evaluateBellEchoInput(target, ["do", "la"])).toBe("mismatch");
    expect(evaluateBellEchoInput(target, ["do", "mi", "sol", "la"])).toBe("mismatch");
  });
});

describe("Texturas del mundo dataset and helpers", () => {
  it("defines 4 real textures and 8 balanced real-world objects", () => {
    expect(WORLD_TEXTURES.map((t) => t.id)).toEqual(["suave", "aspero", "duro", "blando"]);
    expect(WORLD_TEXTURE_ITEMS).toHaveLength(8);

    for (const texture of WORLD_TEXTURES) {
      expect(getTextureCategory(texture.id)?.label).toBe(texture.label);
      const count = WORLD_TEXTURE_ITEMS.filter((i) => i.textureId === texture.id).length;
      expect(count).toBe(2);
    }
  });

  it("validates sensory texture matches", () => {
    expect(isCorrectTextureMatch("algodon", "suave")).toBe(true);
    expect(isCorrectTextureMatch("corteza", "aspero")).toBe(true);
    expect(isCorrectTextureMatch("piedra", "duro")).toBe(true);
    expect(isCorrectTextureMatch("almohada", "blando")).toBe(true);
    expect(isCorrectTextureMatch("piedra", "suave")).toBe(false);
    expect(isCorrectTextureMatch("unknown", "duro")).toBe(false);
  });
});

describe("Opuestos ilustrados dataset and helpers", () => {
  it("contains 6 everyday opposite pairs with valid option targets", () => {
    expect(OPPOSITE_ROUNDS).toHaveLength(6);
    expect(OPPOSITE_ROUNDS.map((r) => r.id)).toEqual([
      "lleno-vacio",
      "abierto-cerrado",
      "rapido-lento",
      "grande-pequeno",
      "dia-noche",
      "caliente-frio",
    ]);

    for (const round of OPPOSITE_ROUNDS) {
      expect(round.options).toHaveLength(3);
      expect(round.options.some((opt) => opt.id === round.oppositeId)).toBe(true);
    }
  });

  it("validates opposite selections accurately", () => {
    expect(isCorrectOpposite("lleno-vacio", "vacio")).toBe(true);
    expect(isCorrectOpposite("abierto-cerrado", "cerrado")).toBe(true);
    expect(isCorrectOpposite("rapido-lento", "lento")).toBe(true);
    expect(isCorrectOpposite("grande-pequeno", "pequeno")).toBe(true);
    expect(isCorrectOpposite("dia-noche", "noche")).toBe(true);
    expect(isCorrectOpposite("caliente-frio", "frio")).toBe(true);
    expect(isCorrectOpposite("dia-noche", "manzana")).toBe(false);
    expect(isCorrectOpposite("unknown", "vacio")).toBe(false);
  });
});
