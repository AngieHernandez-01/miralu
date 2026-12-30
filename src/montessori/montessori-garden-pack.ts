/**
 * Pure domain datasets and validation helpers for the Garden & Sensorial Montessori Pack:
 * 1. Del campo a la mesa (Seed to table — natural food origins)
 * 2. Cuidamos la Tierra (Recycling & earth care sorting)
 * 3. Huellas en el bosque (Forest animal tracks)
 * 4. Mezcla de colores (Montessori watercolor mixing)
 * 5. Arriba, abajo, izquierda y derecha (Calm nature spatial orientation)
 *
 * Pure domain module: zero React or UI component imports.
 */

/* -------------------------------------------------------------------------- */
/* 1. Del campo a la mesa (Seed to Table)                                     */
/* -------------------------------------------------------------------------- */

export type FoodOriginId = "trigo" | "arbol" | "tierra" | "abejas" | "vaca" | "huerta";

export interface FoodOriginOption {
  id: FoodOriginId;
  label: string;
  emoji: string;
}

export interface SeedToTableItem {
  id: string;
  foodLabel: string;
  foodEmoji: string;
  originId: FoodOriginId;
  clue: string;
  fact: string;
  optionIds: readonly FoodOriginId[];
}

export interface SeedToTableLevel {
  id: string;
  index: number;
  label: string;
  items: readonly SeedToTableItem[];
}

export const FOOD_ORIGINS: readonly FoodOriginOption[] = [
  { id: "trigo", label: "Espigas de trigo", emoji: "🌾" },
  { id: "arbol", label: "Árbol manzano", emoji: "🌳" },
  { id: "tierra", label: "Bajo la tierra", emoji: "🌱" },
  { id: "abejas", label: "Abejas y flores", emoji: "🐝" },
  { id: "vaca", label: "Vaca en el prado", emoji: "🐄" },
  { id: "huerta", label: "Planta de huerta", emoji: "🪴" },
];

export const SEED_TO_TABLE_ITEMS: readonly SeedToTableItem[] = [
  {
    id: "pan",
    foodLabel: "Pan tibio",
    foodEmoji: "🍞",
    originId: "trigo",
    clue: "Se hornea con harina molida de espigas doradas.",
    fact: "El pan nace de las espigas de trigo que crecen al sol.",
    optionIds: ["trigo", "arbol", "abejas"],
  },
  {
    id: "manzana",
    foodLabel: "Manzana",
    foodEmoji: "🍎",
    originId: "arbol",
    clue: "Crece redondita colgando de ramas altas.",
    fact: "Las manzanas maduran en las ramas del árbol manzano.",
    optionIds: ["tierra", "arbol", "trigo"],
  },
  {
    id: "zanahoria",
    foodLabel: "Zanahoria",
    foodEmoji: "🥕",
    originId: "tierra",
    clue: "Es una raíz dulce que se esconde debajo del suelo.",
    fact: "La zanahoria crece escondida bajo la tierra suave de la huerta.",
    optionIds: ["abejas", "tierra", "arbol"],
  },
  {
    id: "miel",
    foodLabel: "Miel dorada",
    foodEmoji: "🍯",
    originId: "abejas",
    clue: "Es dulce y se guarda en panales con néctar de flores.",
    fact: "Las abejas elaboran la miel con el néctar de las flores.",
    optionIds: ["trigo", "tierra", "abejas"],
  },
  {
    id: "leche",
    foodLabel: "Leche fresca",
    foodEmoji: "🥛",
    originId: "vaca",
    clue: "Viene de un animal tranquilo que come pasto verde.",
    fact: "La leche fresca viene de las vacas que pastan en el campo.",
    optionIds: ["vaca", "huerta", "trigo"],
  },
  {
    id: "tomate",
    foodLabel: "Tomate rojo",
    foodEmoji: "🍅",
    originId: "huerta",
    clue: "Madura brillante en una planta verde que regamos cada día.",
    fact: "Los tomates crecen en la planta de la huerta con agua y sol.",
    optionIds: ["vaca", "abejas", "huerta"],
  },
];

export const SEED_TO_TABLE_LEVELS: readonly SeedToTableLevel[] = [
  {
    id: "seed-easy",
    index: 0,
    label: "Fácil",
    items: SEED_TO_TABLE_ITEMS.slice(0, 4),
  },
  {
    id: "seed-medium",
    index: 1,
    label: "Medio",
    items: SEED_TO_TABLE_ITEMS,
  },
];

export function getSeedToTableLevel(levelIndex: number): SeedToTableLevel {
  return SEED_TO_TABLE_LEVELS[levelIndex] ?? SEED_TO_TABLE_LEVELS[0];
}

export function getFoodOriginById(originId: FoodOriginId): FoodOriginOption | undefined {
  return FOOD_ORIGINS.find((origin) => origin.id === originId);
}

export function getSeedToTableOptions(item: SeedToTableItem): readonly FoodOriginOption[] {
  return item.optionIds
    .map((id) => getFoodOriginById(id))
    .filter((option): option is FoodOriginOption => option !== undefined);
}

export function isCorrectSeedOrigin(itemId: string, originId: FoodOriginId): boolean {
  const item = SEED_TO_TABLE_ITEMS.find((entry) => entry.id === itemId);
  return item !== undefined && item.originId === originId;
}

/* -------------------------------------------------------------------------- */
/* 2. Cuidamos la Tierra (Recycling & Earth Care)                             */
/* -------------------------------------------------------------------------- */

export type RecyclingBinId = "organic" | "paper" | "reusable";

export interface RecyclingBin {
  id: RecyclingBinId;
  label: string;
  subtitle: string;
  emoji: string;
  tint: string;
}

export interface RecyclingItem {
  id: string;
  label: string;
  emoji: string;
  binId: RecyclingBinId;
  fact: string;
}

export interface RecyclingLevel {
  id: string;
  index: number;
  label: string;
  bins: readonly RecyclingBin[];
  items: readonly RecyclingItem[];
}

export const RECYCLING_BINS: readonly RecyclingBin[] = [
  {
    id: "organic",
    label: "Orgánico",
    subtitle: "Composta",
    emoji: "🌿",
    tint: "#EAF3EC",
  },
  {
    id: "paper",
    label: "Papel y cartón",
    subtitle: "Limpio y seco",
    emoji: "📦",
    tint: "#FCF2DA",
  },
  {
    id: "reusable",
    label: "Reutilizable",
    subtitle: "Vidrio y botellas",
    emoji: "🫙",
    tint: "#E7F1F6",
  },
];

export const RECYCLING_ITEMS: readonly RecyclingItem[] = [
  {
    id: "banana-peel",
    label: "Cáscara de banano",
    emoji: "🍌",
    binId: "organic",
    fact: "Las cáscaras de fruta se transforman en abono para la tierra.",
  },
  {
    id: "cardboard-box",
    label: "Caja de cartón",
    emoji: "📦",
    binId: "paper",
    fact: "El cartón limpio y doblado puede volver a ser papel nuevo.",
  },
  {
    id: "glass-jar",
    label: "Frasco de vidrio limpio",
    emoji: "🫙",
    binId: "reusable",
    fact: "Un frasco de vidrio lavado sirve para guardar semillas o agua.",
  },
  {
    id: "apple-core",
    label: "Corazón de manzana",
    emoji: "🍎",
    binId: "organic",
    fact: "Los restos de manzana nutren la composta del jardín.",
  },
  {
    id: "notebook-sheet",
    label: "Hoja de papel",
    emoji: "📄",
    binId: "paper",
    fact: "Reciclar hojas de papel ayuda a cuidar muchos árboles.",
  },
  {
    id: "clean-bottle",
    label: "Botella limpia",
    emoji: "🧴",
    binId: "reusable",
    fact: "Las botellas limpias se lavan y pueden tener una nueva vida.",
  },
  {
    id: "dry-leaves",
    label: "Hojas secas",
    emoji: "🍂",
    binId: "organic",
    fact: "Las hojas secas abrigan y alimentan la tierra de las plantas.",
  },
  {
    id: "folded-newspaper",
    label: "Periódico doblado",
    emoji: "📰",
    binId: "paper",
    fact: "El periódico seco se convierte otra vez en pulpa de papel.",
  },
  {
    id: "cloth-bag",
    label: "Bolsa de tela",
    emoji: "🛍️",
    binId: "reusable",
    fact: "La bolsa de tela acompaña muchas visitas al mercado sin desecharse.",
  },
];

export const RECYCLING_LEVELS: readonly RecyclingLevel[] = [
  {
    id: "recycle-easy",
    index: 0,
    label: "Fácil",
    bins: RECYCLING_BINS,
    items: RECYCLING_ITEMS.slice(0, 6),
  },
  {
    id: "recycle-medium",
    index: 1,
    label: "Medio",
    bins: RECYCLING_BINS,
    items: RECYCLING_ITEMS,
  },
];

export function getRecyclingLevel(levelIndex: number): RecyclingLevel {
  return RECYCLING_LEVELS[levelIndex] ?? RECYCLING_LEVELS[0];
}

export function isCorrectRecyclingBin(itemId: string, binId: RecyclingBinId): boolean {
  const item = RECYCLING_ITEMS.find((entry) => entry.id === itemId);
  return item !== undefined && item.binId === binId;
}

/* -------------------------------------------------------------------------- */
/* 3. Huellas en el bosque (Animal Tracks)                                    */
/* -------------------------------------------------------------------------- */

export type AnimalTrackId = "duck" | "bear" | "rabbit" | "bird" | "deer" | "cat";

export interface AnimalTrackItem {
  id: AnimalTrackId;
  label: string;
  emoji: string;
  clue: string;
  fact: string;
  optionIds: readonly AnimalTrackId[];
}

export interface AnimalTracksLevel {
  id: string;
  index: number;
  label: string;
  tracks: readonly AnimalTrackItem[];
}

export const ANIMAL_TRACKS: readonly AnimalTrackItem[] = [
  {
    id: "duck",
    label: "Pato",
    emoji: "🦆",
    clue: "Huella ancha con membrana entre los dedos para nadar.",
    fact: "El pato tiene patas palmeadas que lo ayudan a nadar en el estanque.",
    optionIds: ["duck", "bear", "bird"],
  },
  {
    id: "bear",
    label: "Oso",
    emoji: "🐻",
    clue: "Almohadilla grande con cinco deditos juntos al frente.",
    fact: "El oso camina con pasos tranquilos y deja huellas amplias en el bosque.",
    optionIds: ["rabbit", "bear", "duck"],
  },
  {
    id: "rabbit",
    label: "Conejo",
    emoji: "🐰",
    clue: "Dos huellas alargadas atrás y dos pequeñitas adelante.",
    fact: "El conejo salta ligero apoyando sus largas patas traseras.",
    optionIds: ["bird", "duck", "rabbit"],
  },
  {
    id: "bird",
    label: "Pajarito",
    emoji: "🐦",
    clue: "Tres rayitas finas adelante y una hacia atrás, como una ramita.",
    fact: "Los pajaritos dejan huellas delicadas sobre la arena húmeda.",
    optionIds: ["bird", "bear", "rabbit"],
  },
  {
    id: "deer",
    label: "Venado",
    emoji: "🦌",
    clue: "Dos medias lunas juntas que forman casi un corazón.",
    fact: "El venado camina con paso ligero sobre sus pezuñas partidas.",
    optionIds: ["deer", "cat", "bear"],
  },
  {
    id: "cat",
    label: "Gato",
    emoji: "🐱",
    clue: "Almohadilla redonda y cuatro deditos suaves sin uñas.",
    fact: "El gato guarda sus uñas al caminar para desplazarse en silencio.",
    optionIds: ["rabbit", "cat", "deer"],
  },
];

export const ANIMAL_TRACKS_LEVELS: readonly AnimalTracksLevel[] = [
  {
    id: "tracks-easy",
    index: 0,
    label: "Fácil",
    tracks: ANIMAL_TRACKS.slice(0, 4),
  },
  {
    id: "tracks-medium",
    index: 1,
    label: "Medio",
    tracks: ANIMAL_TRACKS,
  },
];

export function getAnimalTracksLevel(levelIndex: number): AnimalTracksLevel {
  return ANIMAL_TRACKS_LEVELS[levelIndex] ?? ANIMAL_TRACKS_LEVELS[0];
}

export function getAnimalTrackById(trackId: AnimalTrackId): AnimalTrackItem | undefined {
  return ANIMAL_TRACKS.find((track) => track.id === trackId);
}

export function getAnimalTrackOptions(track: AnimalTrackItem): readonly AnimalTrackItem[] {
  return track.optionIds
    .map((id) => getAnimalTrackById(id))
    .filter((entry): entry is AnimalTrackItem => entry !== undefined);
}

export function isCorrectAnimalTrack(trackId: AnimalTrackId, candidateId: AnimalTrackId): boolean {
  const exists = ANIMAL_TRACKS.some((entry) => entry.id === trackId);
  return exists && trackId === candidateId;
}

/* -------------------------------------------------------------------------- */
/* 4. Mezcla de colores (Montessori Watercolor Mixing)                        */
/* -------------------------------------------------------------------------- */

export type ColorMixId = "orange" | "green" | "purple" | "pink" | "sky" | "gray";

export interface PaintSwatch {
  id: string;
  label: string;
  hex: string;
}

export interface ColorMixRound {
  id: ColorMixId;
  first: PaintSwatch;
  second: PaintSwatch;
  result: PaintSwatch;
  fact: string;
  optionIds: readonly ColorMixId[];
}

export interface ColorMixingLevel {
  id: string;
  index: number;
  label: string;
  rounds: readonly ColorMixRound[];
}

export const COLOR_MIX_RESULTS: readonly (PaintSwatch & { id: ColorMixId })[] = [
  { id: "orange", label: "Naranja", hex: "#E58A3C" },
  { id: "green", label: "Verde", hex: "#5C9B68" },
  { id: "purple", label: "Morado", hex: "#8561A3" },
  { id: "pink", label: "Rosa", hex: "#E7A3AD" },
  { id: "sky", label: "Celeste", hex: "#9CC7E4" },
  { id: "gray", label: "Gris", hex: "#9A9894" },
];

export const COLOR_MIX_ROUNDS: readonly ColorMixRound[] = [
  {
    id: "orange",
    first: { id: "red", label: "Rojo", hex: "#D95B43" },
    second: { id: "yellow", label: "Amarillo", hex: "#E9C44C" },
    result: { id: "orange", label: "Naranja", hex: "#E58A3C" },
    fact: "El rojo cálido y el amarillo del sol se mezclan en naranja.",
    optionIds: ["orange", "green", "purple"],
  },
  {
    id: "green",
    first: { id: "blue", label: "Azul", hex: "#4A7EB5" },
    second: { id: "yellow", label: "Amarillo", hex: "#E9C44C" },
    result: { id: "green", label: "Verde", hex: "#5C9B68" },
    fact: "El azul y el amarillo crean el verde fresco de las hojas.",
    optionIds: ["purple", "green", "orange"],
  },
  {
    id: "purple",
    first: { id: "red", label: "Rojo", hex: "#D95B43" },
    second: { id: "blue", label: "Azul", hex: "#4A7EB5" },
    result: { id: "purple", label: "Morado", hex: "#8561A3" },
    fact: "El rojo y el azul se unen suavemente para formar morado.",
    optionIds: ["green", "orange", "purple"],
  },
  {
    id: "pink",
    first: { id: "red", label: "Rojo", hex: "#D95B43" },
    second: { id: "white", label: "Blanco", hex: "#FAF6F0" },
    result: { id: "pink", label: "Rosa", hex: "#E7A3AD" },
    fact: "Al añadir blanco al rojo aparece un rosa suave como pétalos.",
    optionIds: ["pink", "sky", "gray"],
  },
  {
    id: "sky",
    first: { id: "blue", label: "Azul", hex: "#4A7EB5" },
    second: { id: "white", label: "Blanco", hex: "#FAF6F0" },
    result: { id: "sky", label: "Celeste", hex: "#9CC7E4" },
    fact: "El azul aclarado con blanco se vuelve celeste como el cielo.",
    optionIds: ["gray", "sky", "pink"],
  },
  {
    id: "gray",
    first: { id: "black", label: "Negro", hex: "#3E3C3A" },
    second: { id: "white", label: "Blanco", hex: "#FAF6F0" },
    result: { id: "gray", label: "Gris", hex: "#9A9894" },
    fact: "El negro y el blanco forman un gris sereno como piedras de río.",
    optionIds: ["sky", "pink", "gray"],
  },
];

export const COLOR_MIXING_LEVELS: readonly ColorMixingLevel[] = [
  {
    id: "mix-easy",
    index: 0,
    label: "Fácil",
    rounds: COLOR_MIX_ROUNDS.slice(0, 3),
  },
  {
    id: "mix-medium",
    index: 1,
    label: "Medio",
    rounds: COLOR_MIX_ROUNDS,
  },
];

export function getColorMixingLevel(levelIndex: number): ColorMixingLevel {
  return COLOR_MIXING_LEVELS[levelIndex] ?? COLOR_MIXING_LEVELS[0];
}

export function getColorMixOptions(round: ColorMixRound): readonly (PaintSwatch & { id: ColorMixId })[] {
  return round.optionIds
    .map((id) => COLOR_MIX_RESULTS.find((swatch) => swatch.id === id))
    .filter((swatch): swatch is PaintSwatch & { id: ColorMixId } => swatch !== undefined);
}

export function isCorrectColorMix(mixId: ColorMixId, candidateId: ColorMixId): boolean {
  const exists = COLOR_MIX_ROUNDS.some((round) => round.id === mixId);
  return exists && mixId === candidateId;
}

/* -------------------------------------------------------------------------- */
/* 5. Arriba, abajo, izquierda y derecha (Spatial Orientation)                */
/* -------------------------------------------------------------------------- */

export type DirectionId = "up" | "down" | "left" | "right";

export interface DirectionOption {
  id: DirectionId;
  label: string;
}

export interface CompassRound {
  id: string;
  subjectLabel: string;
  subjectEmoji: string;
  prompt: string;
  direction: DirectionId;
  fact: string;
}

export interface CompassLevel {
  id: string;
  index: number;
  label: string;
  directions: readonly DirectionOption[];
  rounds: readonly CompassRound[];
}

export const DIRECTION_OPTIONS: readonly DirectionOption[] = [
  { id: "up", label: "Arriba" },
  { id: "down", label: "Abajo" },
  { id: "left", label: "Izquierda" },
  { id: "right", label: "Derecha" },
];

const UP_DOWN_ROUNDS: readonly CompassRound[] = [
  {
    id: "ud-sun",
    subjectLabel: "el sol",
    subjectEmoji: "☀️",
    prompt: "¿Dónde brilla el sol respecto al árbol?",
    direction: "up",
    fact: "El sol brilla arriba, en lo alto del cielo.",
  },
  {
    id: "ud-root",
    subjectLabel: "la raíz",
    subjectEmoji: "🌱",
    prompt: "¿Dónde crece la raíz bajo el árbol?",
    direction: "down",
    fact: "La raíz crece abajo, abrazando la tierra tibia.",
  },
  {
    id: "ud-cloud",
    subjectLabel: "la nube",
    subjectEmoji: "☁️",
    prompt: "¿Dónde flota la nube suave?",
    direction: "up",
    fact: "La nube flota arriba, viajando despacio por el cielo.",
  },
  {
    id: "ud-mushroom",
    subjectLabel: "el honguito",
    subjectEmoji: "🍄",
    prompt: "¿Dónde descansa el honguito del bosque?",
    direction: "down",
    fact: "El honguito descansa abajo, sobre la hierba húmeda.",
  },
];

const LEFT_RIGHT_ROUNDS: readonly CompassRound[] = [
  {
    id: "lr-butterfly",
    subjectLabel: "la mariposa",
    subjectEmoji: "🦋",
    prompt: "¿De qué lado del árbol vuela la mariposa?",
    direction: "left",
    fact: "La mariposa revolotea a la izquierda del árbol.",
  },
  {
    id: "lr-flower",
    subjectLabel: "la flor",
    subjectEmoji: "🌼",
    prompt: "¿De qué lado del árbol abrió la flor?",
    direction: "right",
    fact: "La flor amarilla abrió a la derecha del árbol.",
  },
  {
    id: "lr-bird",
    subjectLabel: "el pajarito",
    subjectEmoji: "🐦",
    prompt: "¿De qué lado del árbol canta el pajarito?",
    direction: "left",
    fact: "El pajarito canta tranquilo a la izquierda del árbol.",
  },
  {
    id: "lr-bee",
    subjectLabel: "la abejita",
    subjectEmoji: "🐝",
    prompt: "¿De qué lado del árbol visita la abejita?",
    direction: "right",
    fact: "La abejita zumba suave a la derecha del árbol.",
  },
];

const ALL_FOUR_ROUNDS: readonly CompassRound[] = [
  {
    id: "all-sun",
    subjectLabel: "el sol",
    subjectEmoji: "☀️",
    prompt: "¿Dónde está el sol en el paisaje?",
    direction: "up",
    fact: "El sol ilumina desde arriba del árbol.",
  },
  {
    id: "all-butterfly",
    subjectLabel: "la mariposa",
    subjectEmoji: "🦋",
    prompt: "¿Dónde vuela la mariposa?",
    direction: "left",
    fact: "La mariposa vuela a la izquierda del árbol.",
  },
  {
    id: "all-root",
    subjectLabel: "el honguito",
    subjectEmoji: "🍄",
    prompt: "¿Dónde crece el honguito?",
    direction: "down",
    fact: "El honguito crece abajo, junto a las raíces.",
  },
  {
    id: "all-flower",
    subjectLabel: "la flor",
    subjectEmoji: "🌸",
    prompt: "¿Dónde floreció la flor rosada?",
    direction: "right",
    fact: "La flor rosada floreció a la derecha del árbol.",
  },
  {
    id: "all-cloud",
    subjectLabel: "la nube",
    subjectEmoji: "☁️",
    prompt: "¿Dónde pasa la nube blanca?",
    direction: "up",
    fact: "La nube pasa arriba, sobre la copa del árbol.",
  },
  {
    id: "all-snail",
    subjectLabel: "el caracol",
    subjectEmoji: "🐌",
    prompt: "¿Dónde camina despacito el caracol?",
    direction: "down",
    fact: "El caracol camina abajo, sobre el pasto fresco.",
  },
];

export const COMPASS_LEVELS: readonly CompassLevel[] = [
  {
    id: "compass-easy",
    index: 0,
    label: "Fácil",
    directions: [
      { id: "up", label: "Arriba" },
      { id: "down", label: "Abajo" },
    ],
    rounds: UP_DOWN_ROUNDS,
  },
  {
    id: "compass-medium",
    index: 1,
    label: "Medio",
    directions: [
      { id: "left", label: "Izquierda" },
      { id: "right", label: "Derecha" },
    ],
    rounds: LEFT_RIGHT_ROUNDS,
  },
  {
    id: "compass-advanced",
    index: 2,
    label: "Avanzado",
    directions: DIRECTION_OPTIONS,
    rounds: ALL_FOUR_ROUNDS,
  },
];

export function getCompassLevel(levelIndex: number): CompassLevel {
  return COMPASS_LEVELS[levelIndex] ?? COMPASS_LEVELS[0];
}

export function isCorrectDirection(round: CompassRound, directionId: DirectionId): boolean {
  return round.direction === directionId;
}
