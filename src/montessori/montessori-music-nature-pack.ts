/**
 * Pure domain datasets and validation helpers for Batch 3 Montessori pack:
 * 1. Mamás, papás y crías (Animal families)
 * 2. Caminos y transportes (Transport paths)
 * 3. Ritmos con palmas (Gentle musical rhythms)
 * 4. Oficios y herramientas (Community helpers & tools)
 * 5. Estrellas y constelaciones (Calm twilight star shapes)
 * 6. Respirar con formas (Mindful breathing shapes)
 *
 * Pure domain module: zero React or UI component imports.
 */

/* 1. Animal Families */
export interface AnimalFamilyItem {
  id: string;
  babyLabel: string;
  babyEmoji: string;
  adultId: string;
  adultLabel: string;
  adultEmoji: string;
  fact: string;
  optionAdultIds: readonly string[];
}

export const ANIMAL_FAMILIES: readonly AnimalFamilyItem[] = [
  {
    id: "calf",
    babyLabel: "Ternero",
    babyEmoji: "🐮",
    adultId: "cow",
    adultLabel: "Vaca",
    adultEmoji: "🐄",
    fact: "El ternero camina junto a su mamá vaca en el prado verde.",
    optionAdultIds: ["cow", "hen", "sheep"],
  },
  {
    id: "chick",
    babyLabel: "Pollito",
    babyEmoji: "🐥",
    adultId: "hen",
    adultLabel: "Gallina",
    adultEmoji: "🐔",
    fact: "El pollito nace del huevo y se abriga bajo las alas de la gallina.",
    optionAdultIds: ["duck", "hen", "cow"],
  },
  {
    id: "lamb",
    babyLabel: "Corderito",
    babyEmoji: "🐑",
    adultId: "sheep",
    adultLabel: "Oveja",
    adultEmoji: "🐑",
    fact: "El corderito tiene lana muy suave igual que la oveja.",
    optionAdultIds: ["sheep", "dog", "hen"],
  },
  {
    id: "duckling",
    babyLabel: "Patito",
    babyEmoji: "🐤",
    adultId: "duck",
    adultLabel: "Pato",
    adultEmoji: "🦆",
    fact: "El patito sigue en fila a su familia nadando en el estanque.",
    optionAdultIds: ["cow", "duck", "sheep"],
  },
  {
    id: "puppy",
    babyLabel: "Cachorro",
    babyEmoji: "🐶",
    adultId: "dog",
    adultLabel: "Perro",
    adultEmoji: "🐕",
    fact: "El cachorro juega y aprende a cuidar su hogar con su familia.",
    optionAdultIds: ["dog", "deer", "duck"],
  },
  {
    id: "fawn",
    babyLabel: "Cervatillo",
    babyEmoji: "🦌",
    adultId: "deer",
    adultLabel: "Venado",
    adultEmoji: "🦌",
    fact: "El cervatillo tiene manchitas claras que lo cuidan en el bosque.",
    optionAdultIds: ["cow", "dog", "deer"],
  },
];

export const ANIMAL_FAMILY_LEVELS = [
  { index: 0, id: "af-easy", label: "Fácil", items: ANIMAL_FAMILIES.slice(0, 4) },
  { index: 1, id: "af-medium", label: "Medio", items: ANIMAL_FAMILIES },
] as const;

export function isCorrectAnimalFamily(item: AnimalFamilyItem, adultId: string): boolean {
  return item.adultId === adultId;
}

/* 2. Transport Paths */
export type PathKindId = "rails" | "sea" | "bikeway" | "sky" | "river" | "road";

export interface TransportPathOption {
  id: PathKindId;
  label: string;
  emoji: string;
}

export interface TransportPathItem {
  id: string;
  vehicleLabel: string;
  vehicleEmoji: string;
  pathId: PathKindId;
  fact: string;
  optionIds: readonly PathKindId[];
}

export const TRANSPORT_PATH_OPTIONS: readonly TransportPathOption[] = [
  { id: "rails", label: "Rieles del tren", emoji: "🛤️" },
  { id: "sea", label: "Olas del mar", emoji: "🌊" },
  { id: "bikeway", label: "Ciclorruta", emoji: "🌳" },
  { id: "sky", label: "Cielo abierto", emoji: "☁️" },
  { id: "river", label: "Río tranquilo", emoji: "🏞️" },
  { id: "road", label: "Carretera", emoji: "🛣️" },
];

export const TRANSPORT_PATH_ITEMS: readonly TransportPathItem[] = [
  {
    id: "train",
    vehicleLabel: "Tren",
    vehicleEmoji: "🚂",
    pathId: "rails",
    fact: "El tren viaja suavemente sobre los rieles uniendo pueblos y ciudades.",
    optionIds: ["rails", "sea", "sky"],
  },
  {
    id: "ship",
    vehicleLabel: "Barco de vela",
    vehicleEmoji: "⛵",
    pathId: "sea",
    fact: "El barco de vela navega sobre el mar impulsado por el viento.",
    optionIds: ["road", "sea", "rails"],
  },
  {
    id: "bicycle",
    vehicleLabel: "Bicicleta",
    vehicleEmoji: "🚲",
    pathId: "bikeway",
    fact: "La bicicleta avanza con la fuerza de las piernas por la ciclorruta.",
    optionIds: ["bikeway", "sky", "sea"],
  },
  {
    id: "plane",
    vehicleLabel: "Avión",
    vehicleEmoji: "✈️",
    pathId: "sky",
    fact: "El avión vuela muy alto por el cielo sobre las nubes.",
    optionIds: ["rails", "bikeway", "sky"],
  },
  {
    id: "canoe",
    vehicleLabel: "Canoa",
    vehicleEmoji: "🛶",
    pathId: "river",
    fact: "La canoa se desliza en silencio con remos sobre el río tranquilo.",
    optionIds: ["river", "road", "sky"],
  },
  {
    id: "bus",
    vehicleLabel: "Autobús",
    vehicleEmoji: "🚌",
    pathId: "road",
    fact: "El autobús lleva a muchas personas por la carretera.",
    optionIds: ["sea", "river", "road"],
  },
];

export const TRANSPORT_PATH_LEVELS = [
  { index: 0, id: "tp-easy", label: "Fácil", items: TRANSPORT_PATH_ITEMS.slice(0, 4) },
  { index: 1, id: "tp-medium", label: "Medio", items: TRANSPORT_PATH_ITEMS },
] as const;

export function isCorrectTransportPath(item: TransportPathItem, pathId: PathKindId): boolean {
  return item.pathId === pathId;
}

/* 3. Rhythm Clap */
export type BeatSymbol = "clap" | "soft";

export interface RhythmPattern {
  id: string;
  title: string;
  beats: readonly BeatSymbol[];
  note: string;
}

export const RHYTHM_LEVELS = [
  {
    index: 0,
    id: "rhythm-easy",
    label: "Fácil",
    patterns: [
      { id: "r-e1", title: "Palma, suave, palma", beats: ["clap", "soft", "clap"] as const, note: "Escuchaste un ritmo de tres pulsos tranquilos." },
      { id: "r-e2", title: "Suave, palma, palma", beats: ["soft", "clap", "clap"] as const, note: "Qué buen pulso llevas con tus manos." },
    ],
  },
  {
    index: 1,
    id: "rhythm-medium",
    label: "Medio",
    patterns: [
      { id: "r-m1", title: "Palma, suave, palma, suave", beats: ["clap", "soft", "clap", "soft"] as const, note: "Un compás parejo como caminar despacito." },
      { id: "r-m2", title: "Palma, palma, suave, palma", beats: ["clap", "clap", "soft", "clap"] as const, note: "Seguiste los cuatro pulsos con atención." },
    ],
  },
  {
    index: 2,
    id: "rhythm-adv",
    label: "Avanzado",
    patterns: [
      { id: "r-a1", title: "Palma, suave, palma, palma, suave", beats: ["clap", "soft", "clap", "clap", "soft"] as const, note: "Dominaste un ritmo musical de cinco pulsos." },
      { id: "r-a2", title: "Suave, palma, suave, palma, palma", beats: ["soft", "clap", "soft", "clap", "clap"] as const, note: "Excelente oído para los sonidos y silencios." },
    ],
  },
] as const;

export function isMatchingRhythmPrefix(
  target: readonly BeatSymbol[],
  attempt: readonly BeatSymbol[],
): boolean {
  if (attempt.length > target.length) return false;
  return attempt.every((b, idx) => target[idx] === b);
}

/* 4. Community Helpers & Tools */
export interface HelperToolItem {
  id: string;
  helperLabel: string;
  helperEmoji: string;
  toolId: string;
  toolLabel: string;
  toolEmoji: string;
  fact: string;
  optionToolIds: readonly string[];
}

export const HELPER_TOOLS: readonly HelperToolItem[] = [
  {
    id: "gardener",
    helperLabel: "Jardinero",
    helperEmoji: "🧑‍🌾",
    toolId: "watering-can",
    toolLabel: "Regadera",
    toolEmoji: "🪴",
    fact: "El jardinero riega y cuida las plantas con su regadera.",
    optionToolIds: ["watering-can", "rolling-pin", "stethoscope"],
  },
  {
    id: "baker",
    helperLabel: "Panadera",
    helperEmoji: "👩‍🍳",
    toolId: "rolling-pin",
    toolLabel: "Rodillo y masa",
    toolEmoji: "🥖",
    fact: "La panadera amasa con cariño para hornear pan tibio.",
    optionToolIds: ["hammer", "rolling-pin", "watering-can"],
  },
  {
    id: "doctor",
    helperLabel: "Doctora",
    helperEmoji: "👩‍⚕️",
    toolId: "stethoscope",
    toolLabel: "Estetoscopio",
    toolEmoji: "🩺",
    fact: "La doctora escucha el latido suave del corazón con el estetoscopio.",
    optionToolIds: ["stethoscope", "books", "guitar"],
  },
  {
    id: "carpenter",
    helperLabel: "Carpintero",
    helperEmoji: "🧑‍🔧",
    toolId: "hammer",
    toolLabel: "Martillo de madera",
    toolEmoji: "🔨",
    fact: "El carpintero construye mesas y juguetes de madera con sus herramientas.",
    optionToolIds: ["watering-can", "hammer", "books"],
  },
  {
    id: "librarian",
    helperLabel: "Bibliotecaria",
    helperEmoji: "👩‍🏫",
    toolId: "books",
    toolLabel: "Libros de cuentos",
    toolEmoji: "📚",
    fact: "La bibliotecaria cuida los libros y recomienda historias maravillosas.",
    optionToolIds: ["books", "guitar", "rolling-pin"],
  },
  {
    id: "musician",
    helperLabel: "Música",
    helperEmoji: "🧑‍🎤",
    toolId: "guitar",
    toolLabel: "Guitarra",
    toolEmoji: "🎸",
    fact: "La música compone melodías dulces tocando su guitarra.",
    optionToolIds: ["stethoscope", "hammer", "guitar"],
  },
];

export const HELPER_TOOL_LEVELS = [
  { index: 0, id: "ht-easy", label: "Fácil", items: HELPER_TOOLS.slice(0, 4) },
  { index: 1, id: "ht-medium", label: "Medio", items: HELPER_TOOLS },
] as const;

export function isCorrectHelperTool(item: HelperToolItem, toolId: string): boolean {
  return item.toolId === toolId;
}

/* 5. Night Sky Constellations */
export interface ConstellationItem {
  id: string;
  label: string;
  clue: string;
  fact: string;
  stars: readonly { x: number; y: number }[];
  edges: readonly [number, number][];
  options: readonly string[];
}

export const CONSTELLATIONS: readonly ConstellationItem[] = [
  {
    id: "triangle",
    label: "Triángulo de verano",
    clue: "Tres estrellas brillantes unidas formando tres esquinas.",
    fact: "Tres estrellas luminosas forman un gran triángulo en el cielo nocturno.",
    stars: [{ x: 100, y: 26 }, { x: 38, y: 120 }, { x: 162, y: 120 }],
    edges: [[0, 1], [1, 2], [2, 0]],
    options: ["Triángulo de verano", "Barquito de estrellas", "Casita nocturna"],
  },
  {
    id: "house",
    label: "Casita nocturna",
    clue: "Un cuadrado abajo y un techito en punta arriba.",
    fact: "Al unir cinco estrellas podemos imaginar una casita tibia en el cielo.",
    stars: [{ x: 100, y: 24 }, { x: 52, y: 66 }, { x: 148, y: 66 }, { x: 52, y: 124 }, { x: 148, y: 124 }],
    edges: [[0, 1], [0, 2], [1, 2], [1, 3], [2, 4], [3, 4]],
    options: ["Corona celeste", "Casita nocturna", "Triángulo de verano"],
  },
  {
    id: "boat",
    label: "Barquito de estrellas",
    clue: "Una base ancha con una velita en el centro.",
    fact: "Las constelaciones han guiado a los navegantes durante siglos.",
    stars: [{ x: 100, y: 28 }, { x: 100, y: 92 }, { x: 40, y: 92 }, { x: 160, y: 92 }, { x: 64, y: 124 }, { x: 136, y: 124 }],
    edges: [[0, 1], [0, 3], [2, 3], [2, 4], [4, 5], [5, 3]],
    options: ["Cometa suave", "Triángulo de verano", "Barquito de estrellas"],
  },
  {
    id: "crown",
    label: "Corona celeste",
    clue: "Un arco suave de cinco estrellas como una sonrisa en el cielo.",
    fact: "La Corona Boreal forma un pequeño arco brillante en la noche clara.",
    stars: [{ x: 34, y: 68 }, { x: 62, y: 104 }, { x: 100, y: 118 }, { x: 138, y: 104 }, { x: 166, y: 68 }],
    edges: [[0, 1], [1, 2], [2, 3], [3, 4]],
    options: ["Corona celeste", "Barquito de estrellas", "Cometa suave"],
  },
  {
    id: "kite",
    label: "Cometa suave",
    clue: "Un rombo brillante con una colita larga hacia abajo.",
    fact: "Mirar el cielo despejado invita a imaginar figuras con calma.",
    stars: [{ x: 100, y: 22 }, { x: 60, y: 62 }, { x: 140, y: 62 }, { x: 100, y: 102 }, { x: 100, y: 136 }],
    edges: [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4]],
    options: ["Casita nocturna", "Cometa suave", "Corona celeste"],
  },
];

export const CONSTELLATION_LEVELS = [
  { index: 0, id: "const-easy", label: "Fácil", items: CONSTELLATIONS.slice(0, 3) },
  { index: 1, id: "const-medium", label: "Medio", items: CONSTELLATIONS },
] as const;

export function isCorrectConstellation(item: ConstellationItem, chosenLabel: string): boolean {
  return item.label === chosenLabel;
}

/* 6. Calm Breathing Shapes */
export interface BreathingShape {
  id: "triangle" | "square" | "star";
  label: string;
  subtitle: string;
  steps: readonly string[];
}

export const BREATHING_SHAPES: readonly BreathingShape[] = [
  {
    id: "triangle",
    label: "Triángulo suave",
    subtitle: "3 lados tranquilos",
    steps: ["Inhala despacito subiendo", "Pausa suave en la punta", "Exhala lento bajando"],
  },
  {
    id: "square",
    label: "Cuadrado tranquilo",
    subtitle: "4 lados parejos",
    steps: ["Inhala suave hacia arriba", "Sostén con calma arriba", "Exhala lento hacia abajo", "Descansa abajo en paz"],
  },
  {
    id: "star",
    label: "Estrella de la calma",
    subtitle: "5 puntas serenas",
    steps: [
      "Inhala subiendo la primera punta",
      "Exhala bajando muy despacio",
      "Inhala profundo llenando la barriguita",
      "Exhala soltando los hombros",
      "Sonríe en calma al llegar al centro",
    ],
  },
];
