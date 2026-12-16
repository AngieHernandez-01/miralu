export interface MathChallenge {
  a: number;
  b: number;
  answer: number;
  question: string;
}

/**
 * Generates a simple multiplication challenge (2..9 x 2..9) to help prevent
 * children under age 6 from accidentally exiting Child Mode or opening external links.
 */
export function createMathChallenge(random: () => number = Math.random): MathChallenge {
  const pick = () => Math.min(9, Math.max(2, Math.floor(random() * 8) + 2));
  const a = pick();
  const b = pick();
  return {
    a,
    b,
    answer: a * b,
    question: `¿Cuánto es ${a} × ${b}?`,
  };
}

export function verifyMathAnswer(challenge: MathChallenge, rawAnswer: string): boolean {
  const trimmed = rawAnswer.trim();
  if (!/^\d+$/.test(trimmed)) return false;
  return Number.parseInt(trimmed, 10) === challenge.answer;
}
