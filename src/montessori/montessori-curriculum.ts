export interface CountingRound {
  id: string;
  target: number;
  prompt: string;
  addendA?: number;
  addendB?: number;
}

export const COUNTING_LEVEL_TITLES = [
  "Nivel 1 · Del 1 al 5",
  "Nivel 2 · Del 6 al 10",
  "Nivel 3 · Primeras sumas",
] as const;

export const COUNTING_ROUNDS: readonly (readonly CountingRound[])[] = [
  [
    { id: "c1-2", target: 2, prompt: "Pon 2 semillas en la bandeja" },
    { id: "c1-3", target: 3, prompt: "Pon 3 semillas en la bandeja" },
    { id: "c1-4", target: 4, prompt: "Pon 4 semillas en la bandeja" },
    { id: "c1-5", target: 5, prompt: "Pon 5 semillas en la bandeja" },
  ],
  [
    { id: "c2-6", target: 6, prompt: "Pon 6 semillas en la bandeja" },
    { id: "c2-7", target: 7, prompt: "Pon 7 semillas en la bandeja" },
    { id: "c2-8", target: 8, prompt: "Pon 8 semillas en la bandeja" },
    { id: "c2-10", target: 10, prompt: "Pon 10 semillas (dos filas de 5)" },
  ],
  [
    { id: "c3-2-1", target: 3, addendA: 2, addendB: 1, prompt: "¿Cuántas semillas son 2 + 1?" },
    { id: "c3-2-2", target: 4, addendA: 2, addendB: 2, prompt: "¿Cuántas semillas son 2 + 2?" },
    { id: "c3-3-2", target: 5, addendA: 3, addendB: 2, prompt: "¿Cuántas semillas son 3 + 2?" },
    { id: "c3-4-2", target: 6, addendA: 4, addendB: 2, prompt: "¿Cuántas semillas son 4 + 2?" },
  ],
];

export type PatternSymbol = "sun" | "leaf" | "flower" | "cloud" | "star" | "drop";

export interface PatternRound {
  id: string;
  sequence: readonly PatternSymbol[];
  answer: PatternSymbol;
  choices: readonly PatternSymbol[];
}

export interface PatternLevel {
  index: number;
  title: string;
  rounds: readonly PatternRound[];
}

export const PATTERN_LEVELS: readonly PatternLevel[] = [
  {
    index: 0,
    title: "Nivel 1 · Patrón A-B",
    rounds: [
      { id: "p1-1", sequence: ["leaf", "flower", "leaf"], answer: "flower", choices: ["leaf", "flower", "sun"] },
      { id: "p1-2", sequence: ["sun", "cloud", "sun"], answer: "cloud", choices: ["sun", "cloud", "star"] },
      { id: "p1-3", sequence: ["star", "drop", "star"], answer: "drop", choices: ["drop", "star", "leaf"] },
    ],
  },
  {
    index: 1,
    title: "Nivel 2 · Patrón A-A-B",
    rounds: [
      { id: "p2-1", sequence: ["sun", "sun", "cloud", "sun", "sun"], answer: "cloud", choices: ["sun", "cloud", "flower"] },
      { id: "p2-2", sequence: ["leaf", "leaf", "star", "leaf", "leaf"], answer: "star", choices: ["leaf", "star", "drop"] },
      { id: "p2-3", sequence: ["flower", "flower", "drop", "flower", "flower"], answer: "drop", choices: ["flower", "drop", "sun"] },
    ],
  },
  {
    index: 2,
    title: "Nivel 3 · Patrón A-B-C",
    rounds: [
      { id: "p3-1", sequence: ["sun", "leaf", "flower", "sun", "leaf"], answer: "flower", choices: ["sun", "leaf", "flower"] },
      { id: "p3-2", sequence: ["cloud", "star", "drop", "cloud", "star"], answer: "drop", choices: ["cloud", "star", "drop"] },
      { id: "p3-3", sequence: ["flower", "sun", "cloud", "flower", "sun"], answer: "cloud", choices: ["flower", "sun", "cloud"] },
    ],
  },
];

export function checkPatternAnswer(round: PatternRound, symbol: PatternSymbol): boolean {
  return round.answer === symbol;
}

export type PhonicsWordArt =
  | "bee"
  | "star"
  | "island"
  | "bear"
  | "grapes"
  | "butterfly"
  | "fish"
  | "sun"
  | "moon"
  | "turtle";

export interface PhonicsRound {
  id: string;
  word: string;
  rest: string;
  letter: string;
  art: PhonicsWordArt;
  choices: readonly string[];
}

export interface PhonicsLevel {
  index: number;
  title: string;
  rounds: readonly PhonicsRound[];
}

export const PHONICS_LEVELS: readonly PhonicsLevel[] = [
  {
    index: 0,
    title: "Nivel 1 · Las 5 vocales",
    rounds: [
      { id: "ph-a", word: "ABEJA", rest: "BEJA", letter: "A", art: "bee", choices: ["A", "E", "O"] },
      { id: "ph-e", word: "ESTRELLA", rest: "STRELLA", letter: "E", art: "star", choices: ["I", "E", "U"] },
      { id: "ph-i", word: "ISLA", rest: "SLA", letter: "I", art: "island", choices: ["A", "I", "O"] },
      { id: "ph-o", word: "OSO", rest: "SO", letter: "O", art: "bear", choices: ["O", "E", "U"] },
      { id: "ph-u", word: "UVAS", rest: "VAS", letter: "U", art: "grapes", choices: ["A", "I", "U"] },
    ],
  },
  {
    index: 1,
    title: "Nivel 2 · Sonidos iniciales",
    rounds: [
      { id: "ph-m", word: "MARIPOSA", rest: "ARIPOSA", letter: "M", art: "butterfly", choices: ["M", "S", "L"] },
      { id: "ph-p", word: "PEZ", rest: "EZ", letter: "P", art: "fish", choices: ["T", "P", "M"] },
      { id: "ph-s", word: "SOL", rest: "OL", letter: "S", art: "sun", choices: ["L", "S", "P"] },
      { id: "ph-l", word: "LUNA", rest: "UNA", letter: "L", art: "moon", choices: ["M", "T", "L"] },
      { id: "ph-t", word: "TORTUGA", rest: "ORTUGA", letter: "T", art: "turtle", choices: ["T", "S", "P"] },
    ],
  },
];

export function checkPhonicsAnswer(round: PhonicsRound, letter: string): boolean {
  return round.letter === letter;
}

export interface MemoryCard {
  id: string;
  symbol: PatternSymbol;
}

export interface MemoryState {
  levelIndex: number;
  cards: readonly MemoryCard[];
  flippedIds: readonly string[];
  matchedSymbols: readonly PatternSymbol[];
  pendingMismatch: boolean;
}

export const MEMORY_LEVEL_TITLES = [
  "Nivel 1 · 3 pares",
  "Nivel 2 · 4 pares",
  "Nivel 3 · 6 pares",
] as const;

const MEMORY_SYMBOLS: readonly PatternSymbol[] = [
  "sun",
  "flower",
  "leaf",
  "cloud",
  "star",
  "drop",
];

export function createMemoryState(levelIndex = 0): MemoryState {
  const pairCount = levelIndex === 0 ? 3 : levelIndex === 1 ? 4 : 6;
  const chosen = MEMORY_SYMBOLS.slice(0, pairCount);
  const deck: MemoryCard[] = [];
  chosen.forEach((symbol, idx) => {
    deck.push({ id: `a-${idx}-${symbol}`, symbol });
    deck.push({ id: `b-${idx}-${symbol}`, symbol });
  });
  // Deterministic calm shuffle so tests and kids get a balanced spread
  const ordered = deck
    .map((card, index) => ({ card, sortKey: (index * 7 + 3) % deck.length }))
    .sort((a, b) => a.sortKey - b.sortKey)
    .map((entry) => entry.card);

  return {
    levelIndex,
    cards: ordered,
    flippedIds: [],
    matchedSymbols: [],
    pendingMismatch: false,
  };
}

export function flipMemoryCard(state: MemoryState, cardId: string): MemoryState {
  if (state.pendingMismatch) return state;
  const card = state.cards.find((c) => c.id === cardId);
  if (!card) return state;
  if (state.matchedSymbols.includes(card.symbol)) return state;
  if (state.flippedIds.includes(cardId)) return state;

  const nextFlipped = [...state.flippedIds, cardId];
  if (nextFlipped.length < 2) {
    return { ...state, flippedIds: nextFlipped };
  }

  const first = state.cards.find((c) => c.id === nextFlipped[0])!;
  const second = state.cards.find((c) => c.id === nextFlipped[1])!;
  if (first.symbol === second.symbol) {
    return {
      ...state,
      flippedIds: [],
      matchedSymbols: [...state.matchedSymbols, first.symbol],
      pendingMismatch: false,
    };
  }
  return {
    ...state,
    flippedIds: nextFlipped,
    pendingMismatch: true,
  };
}

export function resolveMemoryMismatch(state: MemoryState): MemoryState {
  return { ...state, flippedIds: [], pendingMismatch: false };
}

export function isMemoryComplete(state: MemoryState): boolean {
  const totalPairs = state.cards.length / 2;
  return state.matchedSymbols.length >= totalPairs;
}
