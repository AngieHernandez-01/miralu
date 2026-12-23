import { describe, expect, it } from "vitest";
import {
  DAILY_ROUTINE_STEPS,
  FIVE_SENSES,
  HEALTHY_FOODS,
  HUMAN_BODY_PARTS,
  isCorrectRhyme,
  isCorrectSenseMatch,
  RHYME_ROUNDS,
  SENSE_EXPERIENCES,
  SYMMETRY_ITEMS,
} from "./montessori-batch-extra";

describe("montessori extra batch (body, senses, nutrition, rhymes, symmetry, daily routine)", () => {
  it("validates body parts, five senses, and nutrition items", () => {
    expect(HUMAN_BODY_PARTS).toHaveLength(5);
    expect(FIVE_SENSES).toHaveLength(5);
    expect(SENSE_EXPERIENCES).toHaveLength(5);
    expect(isCorrectSenseMatch("rainbow", "sight")).toBe(true);
    expect(isCorrectSenseMatch("bell", "smell")).toBe(false);
    expect(HEALTHY_FOODS).toHaveLength(4);
  });

  it("validates Spanish rhyming rounds, symmetry items, and ordered daily routine", () => {
    expect(RHYME_ROUNDS).toHaveLength(4);
    expect(isCorrectRhyme("r1", "pato")).toBe(true);
    expect(isCorrectRhyme("r2", "caracol")).toBe(true);
    expect(isCorrectRhyme("r1", "sol")).toBe(false);
    expect(SYMMETRY_ITEMS).toHaveLength(4);
    expect(DAILY_ROUTINE_STEPS.map((s) => s.order)).toEqual([1, 2, 3, 4]);
  });
});
