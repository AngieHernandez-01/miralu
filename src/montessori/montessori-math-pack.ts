/**
 * Pure domain datasets and helpers for the Montessori Math & Logic pack:
 * 1. Barras rojas y azules (Number Rods, 1–10)
 * 2. Perlas doradas: unidades y decenas (Golden Beads decimal system)
 * 3. Sumas con manzanas (Apple Basket Addition)
 * 4. ¿Qué sigue en la historia? (Story Sequencing)
 * 5. Clasificar por tamaño y peso (Size Ordering & Weight Sorting)
 */

export type MathLevel = "facil" | "medio" | "avanzado";

export interface MathLevelMeta {
  id: MathLevel;
  label: string;
}

export const MATH_LEVELS: readonly MathLevelMeta[] = [
  { id: "facil", label: "Fácil" },
  { id: "medio", label: "Medio" },
  { id: "avanzado", label: "Avanzado" },
];

// ---------------------------------------------------------------------------
// 1. Barras rojas y azules (Montessori Number Rods 1–10)
// ---------------------------------------------------------------------------

export type RodSegmentColor = "red" | "blue";

export interface NumberRod {
  length: number;
  word: string;
  segments: readonly RodSegmentColor[];
}

export interface NumberRodRound {
  id: string;
  targetLength: number;
  options: readonly number[];
}

const SPANISH_NUMBERS_1_TO_10: readonly string[] = [
  "Uno",
  "Dos",
  "Tres",
  "Cuatro",
  "Cinco",
  "Seis",
  "Siete",
  "Ocho",
  "Nueve",
  "Diez",
];

export function buildNumberRodSegments(length: number): readonly RodSegmentColor[] {
  const safeLength = Math.max(1, Math.min(10, Math.floor(length)));
  const segments: RodSegmentColor[] = [];
  for (let i = 0; i < safeLength; i += 1) {
    segments.push(i % 2 === 0 ? "red" : "blue");
  }
  return segments;
}

export const NUMBER_RODS: readonly NumberRod[] = SPANISH_NUMBERS_1_TO_10.map((word, index) => {
  const length = index + 1;
  return {
    length,
    word,
    segments: buildNumberRodSegments(length),
  };
});

export const NUMBER_ROD_LEVEL_MAX: Record<MathLevel, number> = {
  facil: 4,
  medio: 7,
  avanzado: 10,
};

export const NUMBER_ROD_ROUNDS: Record<MathLevel, readonly NumberRodRound[]> = {
  facil: [
    { id: "rod-f1", targetLength: 2, options: [1, 2, 4] },
    { id: "rod-f2", targetLength: 4, options: [2, 3, 4] },
    { id: "rod-f3", targetLength: 1, options: [1, 3, 4] },
    { id: "rod-f4", targetLength: 3, options: [1, 2, 3] },
  ],
  medio: [
    { id: "rod-m1", targetLength: 5, options: [3, 5, 7] },
    { id: "rod-m2", targetLength: 7, options: [4, 6, 7] },
    { id: "rod-m3", targetLength: 4, options: [2, 4, 6] },
    { id: "rod-m4", targetLength: 6, options: [3, 5, 6] },
  ],
  avanzado: [
    { id: "rod-a1", targetLength: 8, options: [6, 8, 10] },
    { id: "rod-a2", targetLength: 10, options: [7, 9, 10] },
    { id: "rod-a3", targetLength: 7, options: [5, 7, 9] },
    { id: "rod-a4", targetLength: 9, options: [6, 8, 9] },
  ],
};

export function getRodsForLevel(level: MathLevel): readonly NumberRod[] {
  const max = NUMBER_ROD_LEVEL_MAX[level];
  return NUMBER_RODS.filter((rod) => rod.length <= max);
}

export function getNumberRodByLength(length: number): NumberRod | undefined {
  return NUMBER_RODS.find((rod) => rod.length === length);
}

export function isMatchingRod(targetLength: number, chosenLength: number): boolean {
  return targetLength === chosenLength && targetLength >= 1 && targetLength <= 10;
}

// ---------------------------------------------------------------------------
// 2. Perlas doradas: unidades y decenas (Golden Beads)
// ---------------------------------------------------------------------------

export interface GoldenBeadChallenge {
  id: string;
  target: number;
  word: string;
  hint: string;
}

export const GOLDEN_BEAD_CHALLENGES: Record<MathLevel, readonly GoldenBeadChallenge[]> = {
  facil: [
    { id: "gb-f1", target: 12, word: "Doce", hint: "Una barra de diez y dos perlas sueltas." },
    { id: "gb-f2", target: 14, word: "Catorce", hint: "Una barra de diez y cuatro perlas sueltas." },
    { id: "gb-f3", target: 16, word: "Dieciséis", hint: "Una barra de diez y seis perlas sueltas." },
    { id: "gb-f4", target: 19, word: "Diecinueve", hint: "Una barra de diez y nueve perlas sueltas." },
  ],
  medio: [
    { id: "gb-m1", target: 23, word: "Veintitrés", hint: "Dos barras de diez y tres perlas sueltas." },
    { id: "gb-m2", target: 25, word: "Veinticinco", hint: "Dos barras de diez y cinco perlas sueltas." },
    { id: "gb-m3", target: 31, word: "Treinta y uno", hint: "Tres barras de diez y una perla suelta." },
    { id: "gb-m4", target: 35, word: "Treinta y cinco", hint: "Tres barras de diez y cinco perlas sueltas." },
  ],
  avanzado: [
    { id: "gb-a1", target: 42, word: "Cuarenta y dos", hint: "Cuatro barras de diez y dos perlas sueltas." },
    { id: "gb-a2", target: 47, word: "Cuarenta y siete", hint: "Cuatro barras de diez y siete perlas sueltas." },
    { id: "gb-a3", target: 54, word: "Cincuenta y cuatro", hint: "Cinco barras de diez y cuatro perlas sueltas." },
    { id: "gb-a4", target: 63, word: "Sesenta y tres", hint: "Seis barras de diez y tres perlas sueltas." },
  ],
};

export function decomposeTensAndUnits(value: number): { tens: number; units: number } {
  const safe = Math.max(0, Math.floor(value));
  return {
    tens: Math.floor(safe / 10),
    units: safe % 10,
  };
}

export function composeTensAndUnits(tens: number, units: number): number {
  return Math.max(0, Math.floor(tens)) * 10 + Math.max(0, Math.floor(units));
}

export function isMatchingGoldenBeads(target: number, tens: number, units: number): boolean {
  if (tens < 0 || units < 0 || units > 9) return false;
  return composeTensAndUnits(tens, units) === target;
}

// ---------------------------------------------------------------------------
// 3. Sumas con manzanas (Apple Basket Addition)
// ---------------------------------------------------------------------------

export interface AppleAdditionRound {
  id: string;
  left: number;
  right: number;
  options: readonly number[];
}

export const APPLE_ADDITION_ROUNDS: Record<MathLevel, readonly AppleAdditionRound[]> = {
  facil: [
    { id: "app-f1", left: 1, right: 1, options: [2, 3, 4] },
    { id: "app-f2", left: 2, right: 1, options: [2, 3, 5] },
    { id: "app-f3", left: 2, right: 2, options: [3, 4, 5] },
    { id: "app-f4", left: 3, right: 2, options: [4, 5, 6] },
  ],
  medio: [
    { id: "app-m1", left: 3, right: 3, options: [5, 6, 7] },
    { id: "app-m2", left: 4, right: 2, options: [5, 6, 8] },
    { id: "app-m3", left: 4, right: 3, options: [6, 7, 8] },
    { id: "app-m4", left: 5, right: 3, options: [7, 8, 9] },
  ],
  avanzado: [
    { id: "app-a1", left: 5, right: 4, options: [8, 9, 10] },
    { id: "app-a2", left: 6, right: 4, options: [9, 10, 11] },
    { id: "app-a3", left: 6, right: 5, options: [10, 11, 12] },
    { id: "app-a4", left: 7, right: 5, options: [11, 12, 13] },
  ],
};

export function sumAppleBaskets(left: number, right: number): number {
  return left + right;
}

export function isCorrectAppleSum(roundId: string, answer: number): boolean {
  const allRounds = [
    ...APPLE_ADDITION_ROUNDS.facil,
    ...APPLE_ADDITION_ROUNDS.medio,
    ...APPLE_ADDITION_ROUNDS.avanzado,
  ];
  const round = allRounds.find((item) => item.id === roundId);
  return round !== undefined && sumAppleBaskets(round.left, round.right) === answer;
}

// ---------------------------------------------------------------------------
// 4. ¿Qué sigue en la historia? (Story Sequencing)
// ---------------------------------------------------------------------------

export interface StoryStep {
  id: string;
  order: number;
  label: string;
  emoji: string;
  narration: string;
}

export interface StorySequence {
  id: string;
  title: string;
  emoji: string;
  steps: readonly StoryStep[];
  scrambledIds: readonly string[];
}

export const STORY_SEQUENCES: readonly StorySequence[] = [
  {
    id: "plant-flower",
    title: "Sembrar una flor",
    emoji: "🌻",
    steps: [
      {
        id: "pf-1",
        order: 1,
        label: "Sembrar la semilla",
        emoji: "🌱",
        narration: "Primero guardamos la semilla en la tierra tibia.",
      },
      {
        id: "pf-2",
        order: 2,
        label: "Regar con agua y sol",
        emoji: "🚿",
        narration: "Después regamos con cuidado y llega la luz del sol.",
      },
      {
        id: "pf-3",
        order: 3,
        label: "La flor florece",
        emoji: "🌻",
        narration: "Al final, la flor abre sus pétalos alegres.",
      },
    ],
    scrambledIds: ["pf-2", "pf-3", "pf-1"],
  },
  {
    id: "bake-bread",
    title: "Hornear pan en casa",
    emoji: "🍞",
    steps: [
      {
        id: "bb-1",
        order: 1,
        label: "Mezclar harina y agua",
        emoji: "🥣",
        narration: "Primero mezclamos la harina y el agua tibia en un tazón.",
      },
      {
        id: "bb-2",
        order: 2,
        label: "Amasar con calma",
        emoji: "👐",
        narration: "Luego amasamos suavemente con las manos limpias.",
      },
      {
        id: "bb-3",
        order: 3,
        label: "Hornear el pan",
        emoji: "🔥",
        narration: "Después el pan se hornea y llena la casa de aroma rico.",
      },
      {
        id: "bb-4",
        order: 4,
        label: "Compartir en la mesa",
        emoji: "🍞",
        narration: "Al final compartimos el pan tibio en familia.",
      },
    ],
    scrambledIds: ["bb-3", "bb-1", "bb-4", "bb-2"],
  },
  {
    id: "rainy-walk",
    title: "Un paseo bajo la lluvia",
    emoji: "☔",
    steps: [
      {
        id: "rw-1",
        order: 1,
        label: "Llegan las nubes",
        emoji: "🌧️",
        narration: "Primero el cielo se llena de nubes suaves y caen gotitas.",
      },
      {
        id: "rw-2",
        order: 2,
        label: "Botas y paraguas",
        emoji: "☔",
        narration: "Luego nos ponemos las botas y abrimos el paraguas.",
      },
      {
        id: "rw-3",
        order: 3,
        label: "Caminar mirando charcos",
        emoji: "💧",
        narration: "Después caminamos despacio escuchando la lluvia.",
      },
      {
        id: "rw-4",
        order: 4,
        label: "Bebida tibia en casa",
        emoji: "☕",
        narration: "Al final volvemos a casa a descansar con algo tibio.",
      },
    ],
    scrambledIds: ["rw-2", "rw-4", "rw-1", "rw-3"],
  },
];

export function getScrambledStorySteps(story: StorySequence): readonly StoryStep[] {
  return story.scrambledIds
    .map((id) => story.steps.find((step) => step.id === id))
    .filter((step): step is StoryStep => step !== undefined);
}

export function isNextStoryStep(
  story: StorySequence,
  placedStepIds: readonly string[],
  candidateStepId: string,
): boolean {
  if (placedStepIds.includes(candidateStepId)) return false;
  const expectedOrder = placedStepIds.length + 1;
  const candidate = story.steps.find((step) => step.id === candidateStepId);
  return candidate !== undefined && candidate.order === expectedOrder;
}

// ---------------------------------------------------------------------------
// 5. Clasificar por tamaño y peso (Size Ordering & Weight Sorting)
// ---------------------------------------------------------------------------

export type SizeRank = "grande" | "mediano" | "pequeno";

export interface SizeObjectItem {
  id: string;
  label: string;
  sizeLabel: string;
  rank: SizeRank;
  order: 1 | 2 | 3; // 1 = grande, 2 = mediano, 3 = pequeño
  emoji: string;
  scaleRem: number;
}

export interface SizeOrderSet {
  id: string;
  title: string;
  items: readonly SizeObjectItem[];
  scrambledIds: readonly string[];
}

export const SIZE_ORDER_SETS: readonly SizeOrderSet[] = [
  {
    id: "leaves",
    title: "Hojas del bosque",
    items: [
      { id: "leaf-g", label: "Hoja grande", sizeLabel: "Grande", rank: "grande", order: 1, emoji: "🍃", scaleRem: 3.1 },
      { id: "leaf-m", label: "Hoja mediana", sizeLabel: "Mediano", rank: "mediano", order: 2, emoji: "🍃", scaleRem: 2.2 },
      { id: "leaf-p", label: "Hoja pequeña", sizeLabel: "Pequeño", rank: "pequeno", order: 3, emoji: "🍃", scaleRem: 1.4 },
    ],
    scrambledIds: ["leaf-p", "leaf-g", "leaf-m"],
  },
  {
    id: "pumpkins",
    title: "Calabazas de la huerta",
    items: [
      { id: "pump-g", label: "Calabaza grande", sizeLabel: "Grande", rank: "grande", order: 1, emoji: "🎃", scaleRem: 3.1 },
      { id: "pump-m", label: "Calabaza mediana", sizeLabel: "Mediano", rank: "mediano", order: 2, emoji: "🎃", scaleRem: 2.2 },
      { id: "pump-p", label: "Calabaza pequeña", sizeLabel: "Pequeño", rank: "pequeno", order: 3, emoji: "🎃", scaleRem: 1.4 },
    ],
    scrambledIds: ["pump-m", "pump-p", "pump-g"],
  },
  {
    id: "apples",
    title: "Manzanas del árbol",
    items: [
      { id: "app-g", label: "Manzana grande", sizeLabel: "Grande", rank: "grande", order: 1, emoji: "🍎", scaleRem: 3.1 },
      { id: "app-m", label: "Manzana mediana", sizeLabel: "Mediano", rank: "mediano", order: 2, emoji: "🍎", scaleRem: 2.2 },
      { id: "app-p", label: "Manzana pequeña", sizeLabel: "Pequeño", rank: "pequeno", order: 3, emoji: "🍎", scaleRem: 1.4 },
    ],
    scrambledIds: ["app-p", "app-m", "app-g"],
  },
];

export type WeightBucket = "ligero" | "pesado";

export interface WeightObjectItem {
  id: string;
  label: string;
  emoji: string;
  bucket: WeightBucket;
  note: string;
}

export const WEIGHT_OBJECTS: readonly WeightObjectItem[] = [
  { id: "feather", label: "Pluma", emoji: "🪶", bucket: "ligero", note: "Una pluma flota suave en el aire porque es ligera." },
  { id: "rock", label: "Piedra grande", emoji: "🪨", bucket: "pesado", note: "Una piedra grande es pesada y firme en el suelo." },
  { id: "dry-leaf", label: "Hoja seca", emoji: "🍂", bucket: "ligero", note: "La hoja seca es muy ligera y el viento la lleva." },
  { id: "log", label: "Tronco de madera", emoji: "🪵", bucket: "pesado", note: "Un tronco de madera es pesado para cargarlo con dos manos." },
  { id: "flower", label: "Flor", emoji: "🌸", bucket: "ligero", note: "Una flor es ligera y delicada." },
  { id: "watermelon", label: "Sandía", emoji: "🍉", bucket: "pesado", note: "Una sandía entera es pesada y llena de agua." },
];

export function getScrambledSizeItems(set: SizeOrderSet): readonly SizeObjectItem[] {
  return set.scrambledIds
    .map((id) => set.items.find((item) => item.id === id))
    .filter((item): item is SizeObjectItem => item !== undefined);
}

export function isCorrectSizeOrderStep(
  setId: string,
  placedIds: readonly string[],
  candidateId: string,
): boolean {
  const set = SIZE_ORDER_SETS.find((entry) => entry.id === setId);
  if (!set || placedIds.includes(candidateId)) return false;
  const expectedOrder = placedIds.length + 1;
  const candidate = set.items.find((item) => item.id === candidateId);
  return candidate !== undefined && candidate.order === expectedOrder;
}

export function isCorrectWeightSort(itemId: string, bucket: WeightBucket): boolean {
  const item = WEIGHT_OBJECTS.find((entry) => entry.id === itemId);
  return item !== undefined && item.bucket === bucket;
}
