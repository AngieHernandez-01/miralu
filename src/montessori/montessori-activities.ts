export type ShapeId = "circle" | "triangle" | "square" | "semicircle";
export type SortingColorId = "sage" | "honey" | "terracotta";
export type MontessoriActivityId = "shape-inset" | "color-sorting" | "calm-canvas";

export interface ShapeInsetItem {
  id: ShapeId;
  label: string;
}

export interface ShapeInsetState {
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

export interface ColorSortingState {
  remaining: readonly ColorToken[];
  sortedByBowl: Readonly<Record<SortingColorId, number>>;
}

export interface CrayonColor {
  id: string;
  label: string;
  hex: string;
}

export const SHAPE_INSET_ITEMS: readonly ShapeInsetItem[] = [
  { id: "circle", label: "Círculo" },
  { id: "triangle", label: "Triángulo" },
  { id: "square", label: "Cuadrado" },
  { id: "semicircle", label: "Semicírculo" },
];

export const COLOR_SORTING_BOWLS: readonly ColorBowl[] = [
  { id: "sage", label: "Verde bosque", fill: "#4E826D", surface: "#E3EFE8" },
  { id: "honey", label: "Amarillo miel", fill: "#E3B252", surface: "#FCF1D6" },
  { id: "terracotta", label: "Terracota", fill: "#D47555", surface: "#FCECE4" },
];

export const CALM_CRAYONS: readonly CrayonColor[] = [
  { id: "forest", label: "Bosque", hex: "#2F5D50" },
  { id: "terracotta", label: "Terracota", hex: "#D47555" },
  { id: "honey", label: "Miel", hex: "#E3B252" },
  { id: "sky", label: "Cielo", hex: "#6792AC" },
  { id: "plum", label: "Lavanda", hex: "#8B6A9C" },
  { id: "earth", label: "Tierra", hex: "#6B5242" },
];

export function createShapeInsetState(): ShapeInsetState {
  return { placedIds: [] };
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
    state: { placedIds: [...state.placedIds, shapeId] },
  };
}

export function isShapeInsetComplete(state: ShapeInsetState): boolean {
  return SHAPE_INSET_ITEMS.every((item) => state.placedIds.includes(item.id));
}

export function createColorSortingState(): ColorSortingState {
  return {
    remaining: [
      { id: "tok-1", color: "terracotta" },
      { id: "tok-2", color: "sage" },
      { id: "tok-3", color: "honey" },
      { id: "tok-4", color: "sage" },
      { id: "tok-5", color: "terracotta" },
      { id: "tok-6", color: "honey" },
    ],
    sortedByBowl: { sage: 0, honey: 0, terracotta: 0 },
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
