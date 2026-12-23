export type ShapeId =
  | "circle"
  | "triangle"
  | "square"
  | "semicircle"
  | "star"
  | "heart"
  | "leaf"
  | "diamond"
  | "pentagon"
  | "oval";

export type SortingColorId =
  | "sage"
  | "honey"
  | "terracotta"
  | "sky"
  | "plum";

export type MontessoriActivityId =
  | "shape-inset"
  | "color-sorting"
  | "wooden-puzzle"
  | "calm-canvas";

export interface ShapeInsetItem {
  id: ShapeId;
  label: string;
}

export interface ShapeLevel {
  index: number;
  title: string;
  shapes: readonly ShapeInsetItem[];
}

export interface ShapeInsetState {
  levelIndex: number;
  shapes: readonly ShapeInsetItem[];
  placedIds: readonly ShapeId[];
}

export interface ColorBowl {
  id: SortingColorId;
  label: string;
  fill: string;
  surface: string;
}

export interface ColorToken {
  id: string;
  color: SortingColorId;
}

export interface ColorLevel {
  index: number;
  title: string;
  bowls: readonly ColorBowl[];
  tokensPerBowl: number;
}

export interface ColorSortingState {
  levelIndex: number;
  bowls: readonly ColorBowl[];
  remaining: readonly ColorToken[];
  sortedByBowl: Readonly<Record<SortingColorId, number>>;
}

export interface CrayonColor {
  id: string;
  label: string;
  hex: string;
}

export type StampId = "flower" | "leaf" | "star" | "butterfly" | "cloud";
export type CanvasTemplateId = "blank" | "butterfly" | "flower" | "house";

export interface WoodenPuzzleDef {
  id: string;
  title: string;
  subtitle: string;
  theme: "butterfly" | "garden";
}

export interface WoodenPuzzleState {
  puzzleId: string;
  placedSlots: readonly number[];
  trayOrder: readonly number[];
}

const ALL_SHAPES: Record<ShapeId, ShapeInsetItem> = {
  circle: { id: "circle", label: "Círculo" },
  triangle: { id: "triangle", label: "Triángulo" },
  square: { id: "square", label: "Cuadrado" },
  semicircle: { id: "semicircle", label: "Semicírculo" },
  star: { id: "star", label: "Estrella" },
  heart: { id: "heart", label: "Corazón" },
  leaf: { id: "leaf", label: "Hoja" },
  diamond: { id: "diamond", label: "Rombo" },
  pentagon: { id: "pentagon", label: "Pentágono" },
  oval: { id: "oval", label: "Óvalo" },
};

export const SHAPE_LEVELS: readonly ShapeLevel[] = [
  {
    index: 0,
    title: "Nivel 1 · 4 formas",
    shapes: [
      ALL_SHAPES.circle,
      ALL_SHAPES.triangle,
      ALL_SHAPES.square,
      ALL_SHAPES.semicircle,
    ],
  },
  {
    index: 1,
    title: "Nivel 2 · 6 formas",
    shapes: [
      ALL_SHAPES.star,
      ALL_SHAPES.heart,
      ALL_SHAPES.leaf,
      ALL_SHAPES.diamond,
      ALL_SHAPES.pentagon,
      ALL_SHAPES.oval,
    ],
  },
  {
    index: 2,
    title: "Nivel 3 · 8 formas",
    shapes: [
      ALL_SHAPES.circle,
      ALL_SHAPES.triangle,
      ALL_SHAPES.square,
      ALL_SHAPES.star,
      ALL_SHAPES.heart,
      ALL_SHAPES.leaf,
      ALL_SHAPES.diamond,
      ALL_SHAPES.semicircle,
    ],
  },
];

export const ALL_COLOR_BOWLS: Record<SortingColorId, ColorBowl> = {
  sage: { id: "sage", label: "Bosque", fill: "#4E826D", surface: "#E3EFE8" },
  honey: { id: "honey", label: "Miel", fill: "#E3B252", surface: "#FCF1D6" },
  terracotta: { id: "terracotta", label: "Terracota", fill: "#D47555", surface: "#FCECE4" },
  sky: { id: "sky", label: "Cielo", fill: "#5F92AE", surface: "#E3EFF5" },
  plum: { id: "plum", label: "Lavanda", fill: "#8C6B9E", surface: "#F0E8F5" },
};

export const COLOR_LEVELS: readonly ColorLevel[] = [
  {
    index: 0,
    title: "Nivel 1 · 3 colores",
    bowls: [ALL_COLOR_BOWLS.sage, ALL_COLOR_BOWLS.honey, ALL_COLOR_BOWLS.terracotta],
    tokensPerBowl: 3,
  },
  {
    index: 1,
    title: "Nivel 2 · 5 colores",
    bowls: [
      ALL_COLOR_BOWLS.sage,
      ALL_COLOR_BOWLS.honey,
      ALL_COLOR_BOWLS.terracotta,
      ALL_COLOR_BOWLS.sky,
      ALL_COLOR_BOWLS.plum,
    ],
    tokensPerBowl: 2,
  },
];

export const CALM_CRAYONS: readonly CrayonColor[] = [
  { id: "forest", label: "Bosque", hex: "#2F5D50" },
  { id: "sage", label: "Salvia", hex: "#689C84" },
  { id: "terracotta", label: "Terracota", hex: "#D47555" },
  { id: "coral", label: "Coral", hex: "#E6957A" },
  { id: "honey", label: "Miel", hex: "#E3B252" },
  { id: "sun", label: "Sol", hex: "#F2CF72" },
  { id: "sky", label: "Cielo", hex: "#6792AC" },
  { id: "ocean", label: "Lago", hex: "#3B6680" },
  { id: "plum", label: "Lavanda", hex: "#8B6A9C" },
  { id: "earth", label: "Tierra", hex: "#6B5242" },
];

export const WOODEN_PUZZLES: readonly WoodenPuzzleDef[] = [
  {
    id: "puzzle-butterfly",
    title: "Mariposa monarca",
    subtitle: "4 piezas de madera",
    theme: "butterfly",
  },
  {
    id: "puzzle-garden",
    title: "Jardín soleado",
    subtitle: "4 piezas de madera",
    theme: "garden",
  },
];

export function createShapeInsetState(levelIndex = 0): ShapeInsetState {
  const level = SHAPE_LEVELS[levelIndex] ?? SHAPE_LEVELS[0];
  return {
    levelIndex: level.index,
    shapes: level.shapes,
    placedIds: [],
  };
}

export function placeShapeInSlot(
  state: ShapeInsetState,
  shapeId: ShapeId,
  slotId: ShapeId,
): { outcome: "matched" | "mismatch"; state: ShapeInsetState } {
  if (shapeId !== slotId) {
    return { outcome: "mismatch", state };
  }
  if (state.placedIds.includes(shapeId)) {
    return { outcome: "matched", state };
  }
  return {
    outcome: "matched",
    state: { ...state, placedIds: [...state.placedIds, shapeId] },
  };
}

export function isShapeInsetComplete(state: ShapeInsetState): boolean {
  return state.shapes.every((item) => state.placedIds.includes(item.id));
}

export function createColorSortingState(levelIndex = 0): ColorSortingState {
  const level = COLOR_LEVELS[levelIndex] ?? COLOR_LEVELS[0];
  const remaining: ColorToken[] = [];
  for (let round = 0; round < level.tokensPerBowl; round += 1) {
    const order = round % 2 === 0 ? level.bowls : [...level.bowls].reverse();
    for (const bowl of order) {
      remaining.push({ id: `tok-${level.index}-${round}-${bowl.id}`, color: bowl.id });
    }
  }
  return {
    levelIndex: level.index,
    bowls: level.bowls,
    remaining,
    sortedByBowl: { sage: 0, honey: 0, terracotta: 0, sky: 0, plum: 0 },
  };
}

export function sortTokenIntoBowl(
  state: ColorSortingState,
  tokenId: string,
  bowlId: SortingColorId,
): { outcome: "matched" | "mismatch"; state: ColorSortingState } {
  const token = state.remaining.find((item) => item.id === tokenId);
  if (!token || token.color !== bowlId) {
    return { outcome: "mismatch", state };
  }
  return {
    outcome: "matched",
    state: {
      ...state,
      remaining: state.remaining.filter((item) => item.id !== tokenId),
      sortedByBowl: {
        ...state.sortedByBowl,
        [bowlId]: state.sortedByBowl[bowlId] + 1,
      },
    },
  };
}

export function isColorSortingComplete(state: ColorSortingState): boolean {
  return state.remaining.length === 0;
}

export function createWoodenPuzzleState(puzzleId: string): WoodenPuzzleState {
  const def = WOODEN_PUZZLES.find((p) => p.id === puzzleId) ?? WOODEN_PUZZLES[0];
  return {
    puzzleId: def.id,
    placedSlots: [],
    trayOrder: [2, 0, 3, 1],
  };
}

export function placePuzzlePiece(
  state: WoodenPuzzleState,
  pieceIndex: number,
  slotIndex: number,
): { outcome: "matched" | "mismatch"; state: WoodenPuzzleState } {
  if (pieceIndex !== slotIndex) {
    return { outcome: "mismatch", state };
  }
  if (state.placedSlots.includes(slotIndex)) {
    return { outcome: "matched", state };
  }
  return {
    outcome: "matched",
    state: { ...state, placedSlots: [...state.placedSlots, slotIndex] },
  };
}

export function isWoodenPuzzleComplete(state: WoodenPuzzleState): boolean {
  return [0, 1, 2, 3].every((slot) => state.placedSlots.includes(slot));
}
