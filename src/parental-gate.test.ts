import { describe, expect, it } from "vitest";
import { createMathChallenge, verifyMathAnswer } from "./parental-gate";

describe("parental math gate", () => {
  it("generates a single-digit multiplication question suitable for adults", () => {
    const challenge = createMathChallenge(() => 0.5);
    expect(challenge.a).toBeGreaterThanOrEqual(2);
    expect(challenge.a).toBeLessThanOrEqual(9);
    expect(challenge.b).toBeGreaterThanOrEqual(2);
    expect(challenge.b).toBeLessThanOrEqual(9);
    expect(challenge.answer).toBe(challenge.a * challenge.b);
    expect(challenge.question).toBe(`¿Cuánto es ${challenge.a} × ${challenge.b}?`);
  });

  it("accepts only the exact numeric product and rejects wrong or blank answers", () => {
    const challenge = { a: 4, b: 3, answer: 12, question: "¿Cuánto es 4 × 3?" };
    expect(verifyMathAnswer(challenge, "12")).toBe(true);
    expect(verifyMathAnswer(challenge, " 12 ")).toBe(true);
    expect(verifyMathAnswer(challenge, "11")).toBe(false);
    expect(verifyMathAnswer(challenge, "")).toBe(false);
    expect(verifyMathAnswer(challenge, "doce")).toBe(false);
  });
});
