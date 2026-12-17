export interface NatureCycleStep {
  id: string;
  order: number;
  label: string;
  art:
    | "seed"
    | "sprout"
    | "plant"
    | "flower"
    | "egg"
    | "caterpillar"
    | "chrysalis"
    | "butterfly"
    | "cloud"
    | "rain"
    | "puddle"
    | "sun";
}

export interface NatureCycleDefinition {
  index: number;
  title: string;
  subtitle: string;
  steps: readonly NatureCycleStep[];
  trayOrder: readonly string[];
}

export interface NatureCycleState {
  cycleIndex: number;
  placedIds: readonly string[];
  remainingIds: readonly string[];
}

export const NATURE_CYCLES: readonly NatureCycleDefinition[] = [
  {
    index: 0,
    title: "La semilla y la flor",
    subtitle: "Ordena cómo crece una planta poco a poco.",
    steps: [
      { id: "seed-1", order: 1, label: "Semilla", art: "seed" },
      { id: "seed-2", order: 2, label: "Brote", art: "sprout" },
      { id: "seed-3", order: 3, label: "Planta", art: "plant" },
      { id: "seed-4", order: 4, label: "Flor", art: "flower" },
    ],
    trayOrder: ["seed-3", "seed-1", "seed-4", "seed-2"],
  },
  {
    index: 1,
    title: "La oruga y la mariposa",
    subtitle: "Descubre las cuatro etapas de la mariposa.",
    steps: [
      { id: "bfly-1", order: 1, label: "Huevo", art: "egg" },
      { id: "bfly-2", order: 2, label: "Oruga", art: "caterpillar" },
      { id: "bfly-3", order: 3, label: "Crisálida", art: "chrysalis" },
      { id: "bfly-4", order: 4, label: "Mariposa", art: "butterfly" },
    ],
    trayOrder: ["bfly-2", "bfly-4", "bfly-1", "bfly-3"],
  },
  {
    index: 2,
    title: "El viaje del agua",
    subtitle: "Sigue el camino suave de la lluvia y el sol.",
    steps: [
      { id: "water-1", order: 1, label: "Nube", art: "cloud" },
      { id: "water-2", order: 2, label: "Lluvia", art: "rain" },
      { id: "water-3", order: 3, label: "Charco", art: "puddle" },
      { id: "water-4", order: 4, label: "Sol", art: "sun" },
    ],
    trayOrder: ["water-4", "water-2", "water-1", "water-3"],
  },
];

export function createNatureCycleState(cycleIndex = 0): NatureCycleState {
  const cycle = NATURE_CYCLES[cycleIndex] ?? NATURE_CYCLES[0];
  return {
    cycleIndex: cycle.index,
    placedIds: [],
    remainingIds: [...cycle.trayOrder],
  };
}

export function placeNatureStep(
  state: NatureCycleState,
  stepId: string,
): { outcome: "matched" | "mismatch"; state: NatureCycleState } {
  const cycle = NATURE_CYCLES[state.cycleIndex] ?? NATURE_CYCLES[0];
  const expectedStep = cycle.steps[state.placedIds.length];
  if (!expectedStep || stepId !== expectedStep.id) {
    return { outcome: "mismatch", state };
  }
  return {
    outcome: "matched",
    state: {
      ...state,
      placedIds: [...state.placedIds, stepId],
      remainingIds: state.remainingIds.filter((id) => id !== stepId),
    },
  };
}

export function isNatureCycleComplete(state: NatureCycleState): boolean {
  const cycle = NATURE_CYCLES[state.cycleIndex] ?? NATURE_CYCLES[0];
  return state.placedIds.length === cycle.steps.length;
}

/* ── Montessori Color Box III (shade grading) ── */

export interface ColorShadeTablet {
  rank: number; // 1 = lightest, N = darkest
  hex: string;
  label: string;
}

export interface ColorGradingLevel {
  index: number;
  title: string;
  shades: readonly ColorShadeTablet[];
  trayOrder: readonly number[];
}

export interface ColorGradingState {
  levelIndex: number;
  placedRanks: readonly number[];
  remainingRanks: readonly number[];
}

export const COLOR_GRADING_LEVELS: readonly ColorGradingLevel[] = [
  {
    index: 0,
    title: "Nivel 1 · Verde salvia (4 tonos)",
    shades: [
      { rank: 1, hex: "#DFECE5", label: "Verde muy claro" },
      { rank: 2, hex: "#A7C8B7", label: "Verde claro" },
      { rank: 3, hex: "#679A82", label: "Verde medio" },
      { rank: 4, hex: "#2F5D50", label: "Verde oscuro" },
    ],
    trayOrder: [3, 1, 4, 2],
  },
  {
    index: 1,
    title: "Nivel 2 · Terracota (5 tonos)",
    shades: [
      { rank: 1, hex: "#F7E2D8", label: "Terracota muy claro" },
      { rank: 2, hex: "#EBBBA7", label: "Terracota claro" },
      { rank: 3, hex: "#DC9275", label: "Terracota medio" },
      { rank: 4, hex: "#C46B4C", label: "Terracota profundo" },
      { rank: 5, hex: "#8E432C", label: "Terracota oscuro" },
    ],
    trayOrder: [4, 2, 5, 1, 3],
  },
  {
    index: 2,
    title: "Nivel 3 · Azul cielo (5 tonos)",
    shades: [
      { rank: 1, hex: "#E1EEF5", label: "Azul muy claro" },
      { rank: 2, hex: "#B5D3E4", label: "Azul claro" },
      { rank: 3, hex: "#7FA9C2", label: "Azul medio" },
      { rank: 4, hex: "#4E7E9C", label: "Azul profundo" },
      { rank: 5, hex: "#2D5670", label: "Azul oscuro" },
    ],
    trayOrder: [2, 5, 3, 1, 4],
  },
];

export function createColorGradingState(levelIndex = 0): ColorGradingState {
  const level = COLOR_GRADING_LEVELS[levelIndex] ?? COLOR_GRADING_LEVELS[0];
  return {
    levelIndex: level.index,
    placedRanks: [],
    remainingRanks: [...level.trayOrder],
  };
}

export function placeColorShade(
  state: ColorGradingState,
  rank: number,
): { outcome: "matched" | "mismatch"; state: ColorGradingState } {
  const level = COLOR_GRADING_LEVELS[state.levelIndex] ?? COLOR_GRADING_LEVELS[0];
  const expectedRank = state.placedRanks.length + 1;
  if (expectedRank > level.shades.length || rank !== expectedRank) {
    return { outcome: "mismatch", state };
  }
  return {
    outcome: "matched",
    state: {
      ...state,
      placedRanks: [...state.placedRanks, rank],
      remainingRanks: state.remainingRanks.filter((item) => item !== rank),
    },
  };
}

export function isColorGradingComplete(state: ColorGradingState): boolean {
  const level = COLOR_GRADING_LEVELS[state.levelIndex] ?? COLOR_GRADING_LEVELS[0];
  return state.placedRanks.length === level.shades.length;
}

/* ── Montessori Bells (auditory discrimination) ── */

export interface BellNote {
  id: string;
  name: string;
  frequencyHz: number;
  toneColor: string;
}

export const MONTESSORI_BELL_NOTES: readonly BellNote[] = [
  { id: "do", name: "Do", frequencyHz: 261.63, toneColor: "#DF896B" },
  { id: "re", name: "Re", frequencyHz: 293.66, toneColor: "#E5B567" },
  { id: "mi", name: "Mi", frequencyHz: 329.63, toneColor: "#6B9B82" },
  { id: "sol", name: "Sol", frequencyHz: 392.0, toneColor: "#6F9AB3" },
  { id: "la", name: "La", frequencyHz: 440.0, toneColor: "#9B81A8" },
];

export interface BellItem {
  id: string;
  noteId: string;
  frequencyHz: number;
  label: string;
}

export interface BellMatchState {
  levelIndex: number;
  bells: readonly BellItem[];
  selectedBellId: string | null;
  matchedNoteIds: readonly string[];
}

export const BELL_MATCH_LEVELS = [
  { index: 0, title: "Nivel 1 · 3 pares", noteIds: ["do", "mi", "sol"], order: [0, 3, 2, 1, 5, 4] },
  { index: 1, title: "Nivel 2 · 4 pares", noteIds: ["do", "re", "mi", "sol"], order: [1, 4, 0, 6, 3, 7, 2, 5] },
] as const;

export function createBellMatchState(levelIndex = 0): BellMatchState {
  const level = BELL_MATCH_LEVELS[levelIndex] ?? BELL_MATCH_LEVELS[0];
  const rawBells: BellItem[] = [];
  level.noteIds.forEach((noteId, idx) => {
    const note = MONTESSORI_BELL_NOTES.find((n) => n.id === noteId)!;
    rawBells.push(
      { id: `bell-${noteId}-a`, noteId, frequencyHz: note.frequencyHz, label: `Campana ${idx * 2 + 1}` },
      { id: `bell-${noteId}-b`, noteId, frequencyHz: note.frequencyHz, label: `Campana ${idx * 2 + 2}` },
    );
  });
  const bells = level.order.map((pos, displayIdx) => ({
    ...rawBells[pos],
    label: `Campana ${displayIdx + 1}`,
  }));
  return {
    levelIndex: level.index,
    bells,
    selectedBellId: null,
    matchedNoteIds: [],
  };
}

export function pickBellForMatch(
  state: BellMatchState,
  bellId: string,
): { outcome: "selected" | "matched" | "mismatch" | "ignored"; state: BellMatchState } {
  const bell = state.bells.find((item) => item.id === bellId);
  if (!bell || state.matchedNoteIds.includes(bell.noteId)) {
    return { outcome: "ignored", state };
  }
  if (state.selectedBellId === null || state.selectedBellId === bellId) {
    return {
      outcome: "selected",
      state: { ...state, selectedBellId: bellId },
    };
  }
  const first = state.bells.find((item) => item.id === state.selectedBellId);
  if (first && first.noteId === bell.noteId) {
    return {
      outcome: "matched",
      state: {
        ...state,
        selectedBellId: null,
        matchedNoteIds: [...state.matchedNoteIds, bell.noteId],
      },
    };
  }
  return {
    outcome: "mismatch",
    state: { ...state, selectedBellId: null },
  };
}

export function isBellMatchComplete(state: BellMatchState): boolean {
  const level = BELL_MATCH_LEVELS[state.levelIndex] ?? BELL_MATCH_LEVELS[0];
  return state.matchedNoteIds.length === level.noteIds.length;
}
