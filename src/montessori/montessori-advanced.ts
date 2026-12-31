export interface PinkTowerState {
  levelIndex: number;
  totalBlocks: number;
  /** Sizes placed from bottom (largest = totalBlocks) to top (smallest = 1) */
  placedSizes: readonly number[];
  /** Remaining unplaced sizes in a calm scrambled tray order */
  remainingSizes: readonly number[];
}

export const PINK_TOWER_LEVELS = [
  { index: 0, title: "Fácil · 4 bloques", count: 4, tray: [2, 4, 1, 3] },
  { index: 1, title: "Medio · 6 bloques", count: 6, tray: [3, 6, 1, 5, 2, 4] },
  { index: 2, title: "Avanzado · 8 bloques", count: 8, tray: [4, 8, 2, 6, 1, 7, 3, 5] },
] as const;

export function createPinkTowerState(levelIndex = 0): PinkTowerState {
  const level = PINK_TOWER_LEVELS[levelIndex] ?? PINK_TOWER_LEVELS[0];
  return {
    levelIndex: level.index,
    totalBlocks: level.count,
    placedSizes: [],
    remainingSizes: [...level.tray],
  };
}

export function expectedNextTowerSize(state: PinkTowerState): number | null {
  const next = state.totalBlocks - state.placedSizes.length;
  return next >= 1 ? next : null;
}

export function placePinkTowerBlock(
  state: PinkTowerState,
  blockSize: number,
): { outcome: "matched" | "mismatch"; state: PinkTowerState } {
  const expected = expectedNextTowerSize(state);
  if (expected === null || blockSize !== expected) {
    return { outcome: "mismatch", state };
  }
  return {
    outcome: "matched",
    state: {
      ...state,
      placedSizes: [...state.placedSizes, blockSize],
      remainingSizes: state.remainingSizes.filter((s) => s !== blockSize),
    },
  };
}

export function isPinkTowerComplete(state: PinkTowerState): boolean {
  return state.placedSizes.length === state.totalBlocks;
}

export type PracticalRoomId = "kitchen" | "garden" | "bedroom";

export interface PracticalRoom {
  id: PracticalRoomId;
  label: string;
  tone: string;
}

export interface PracticalItem {
  id: string;
  label: string;
  room: PracticalRoomId;
  art: "spoon" | "cup" | "apple" | "watering-can" | "flower" | "shovel" | "pillow" | "book" | "bear";
}

export interface PracticalLifeState {
  remaining: readonly PracticalItem[];
  sortedByRoom: Readonly<Record<PracticalRoomId, readonly PracticalItem[]>>;
}

export const PRACTICAL_ROOMS: readonly PracticalRoom[] = [
  { id: "kitchen", label: "Cocina", tone: "honey" },
  { id: "garden", label: "Jardín", tone: "sage" },
  { id: "bedroom", label: "Habitación", tone: "sky" },
];

const ALL_PRACTICAL_ITEMS: readonly PracticalItem[] = [
  { id: "pl-1", label: "Cuchara", room: "kitchen", art: "spoon" },
  { id: "pl-2", label: "Regadera", room: "garden", art: "watering-can" },
  { id: "pl-3", label: "Libro", room: "bedroom", art: "book" },
  { id: "pl-4", label: "Manzana", room: "kitchen", art: "apple" },
  { id: "pl-5", label: "Almohada", room: "bedroom", art: "pillow" },
  { id: "pl-6", label: "Flor", room: "garden", art: "flower" },
  { id: "pl-7", label: "Taza", room: "kitchen", art: "cup" },
  { id: "pl-8", label: "Pala", room: "garden", art: "shovel" },
  { id: "pl-9", label: "Osito", room: "bedroom", art: "bear" },
];

export function createPracticalLifeState(): PracticalLifeState {
  return {
    remaining: [...ALL_PRACTICAL_ITEMS],
    sortedByRoom: { kitchen: [], garden: [], bedroom: [] },
  };
}

export function placePracticalItem(
  state: PracticalLifeState,
  itemId: string,
  roomId: PracticalRoomId,
): { outcome: "matched" | "mismatch"; state: PracticalLifeState } {
  const item = state.remaining.find((entry) => entry.id === itemId);
  if (!item || item.room !== roomId) {
    return { outcome: "mismatch", state };
  }
  return {
    outcome: "matched",
    state: {
      remaining: state.remaining.filter((entry) => entry.id !== itemId),
      sortedByRoom: {
        ...state.sortedByRoom,
        [roomId]: [...state.sortedByRoom[roomId], item],
      },
    },
  };
}

export function isPracticalLifeComplete(state: PracticalLifeState): boolean {
  return state.remaining.length === 0;
}

export const SANDPAPER_SETS = [
  { index: 0, title: "Nivel 1 · Vocales", glyphs: ["A", "E", "I", "O", "U"] },
  { index: 1, title: "Nivel 2 · Números", glyphs: ["1", "2", "3", "4", "5"] },
] as const;
