/**
 * Pure domain 3-level progressive datasets (Fácil, Medio, Avanzado) and helpers
 * for 6 Montessori activities:
 * 1. Palabras que riman (RhymingWordsGame)
 * 2. ¿Dónde vive cada animal? (AnimalHomesGame)
 * 3. ¿Vivo o no vivo? (LivingNonlivingGame)
 * 4. ¿Flota o se hunde? (FloatSinkGame)
 * 5. Simetría en la naturaleza (SymmetryArtGame)
 * 6. Mi plato de colores (HealthyPlateGame)
 */

export type ProgressiveLevelId = "easy" | "medium" | "advanced";
export type ProgressiveLevelLabel = "Fácil" | "Medio" | "Avanzado";

export interface ProgressiveLevelMeta {
  index: number;
  id: ProgressiveLevelId;
  label: ProgressiveLevelLabel;
  subtitle: string;
}

/* -------------------------------------------------------------------------- */
/* 1. RhymingWordsGame                                                        */
/* -------------------------------------------------------------------------- */

export interface RhymeOption {
  id: string;
  label: string;
  emoji: string;
}

export interface ProgressiveRhymeRound {
  id: string;
  word: string;
  emoji: string;
  matchId: string;
  options: readonly RhymeOption[];
}

export interface RhymeLevel extends ProgressiveLevelMeta {
  rounds: readonly ProgressiveRhymeRound[];
}

export const RHYME_LEVELS: readonly RhymeLevel[] = [
  {
    index: 0,
    id: "easy",
    label: "Fácil",
    subtitle: "4 rimas claras con 2 opciones",
    rounds: [
      {
        id: "re1",
        word: "Gato",
        emoji: "🐱",
        matchId: "pato",
        options: [
          { id: "pato", label: "Pato", emoji: "🦆" },
          { id: "sol", label: "Sol", emoji: "☀️" },
        ],
      },
      {
        id: "re2",
        word: "Sol",
        emoji: "☀️",
        matchId: "caracol",
        options: [
          { id: "luna", label: "Luna", emoji: "🌙" },
          { id: "caracol", label: "Caracol", emoji: "🐌" },
        ],
      },
      {
        id: "re3",
        word: "Flor",
        emoji: "🌸",
        matchId: "tambor",
        options: [
          { id: "tambor", label: "Tambor", emoji: "🥁" },
          { id: "hoja", label: "Hoja", emoji: "🍃" },
        ],
      },
      {
        id: "re4",
        word: "Mano",
        emoji: "✋",
        matchId: "banano",
        options: [
          { id: "libro", label: "Libro", emoji: "📖" },
          { id: "banano", label: "Banano", emoji: "🍌" },
        ],
      },
    ],
  },
  {
    index: 1,
    id: "medium",
    label: "Medio",
    subtitle: "5 rimas con 3 opciones",
    rounds: [
      {
        id: "rm1",
        word: "Gato",
        emoji: "🐱",
        matchId: "pato",
        options: [
          { id: "pato", label: "Pato", emoji: "🦆" },
          { id: "sol", label: "Sol", emoji: "☀️" },
          { id: "flor", label: "Flor", emoji: "🌸" },
        ],
      },
      {
        id: "rm2",
        word: "Sol",
        emoji: "☀️",
        matchId: "caracol",
        options: [
          { id: "luna", label: "Luna", emoji: "🌙" },
          { id: "caracol", label: "Caracol", emoji: "🐌" },
          { id: "pez", label: "Pez", emoji: "🐟" },
        ],
      },
      {
        id: "rm3",
        word: "Flor",
        emoji: "🌸",
        matchId: "tambor",
        options: [
          { id: "tambor", label: "Tambor", emoji: "🥁" },
          { id: "hoja", label: "Hoja", emoji: "🍃" },
          { id: "nube", label: "Nube", emoji: "☁️" },
        ],
      },
      {
        id: "rm4",
        word: "Mano",
        emoji: "✋",
        matchId: "banano",
        options: [
          { id: "libro", label: "Libro", emoji: "📖" },
          { id: "banano", label: "Banano", emoji: "🍌" },
          { id: "vaso", label: "Vaso", emoji: "🥛" },
        ],
      },
      {
        id: "rm5",
        word: "Ratón",
        emoji: "🐭",
        matchId: "boton",
        options: [
          { id: "arbol", label: "Árbol", emoji: "🌳" },
          { id: "nube", label: "Nube", emoji: "☁️" },
          { id: "boton", label: "Botón", emoji: "🔘" },
        ],
      },
    ],
  },
  {
    index: 2,
    id: "advanced",
    label: "Avanzado",
    subtitle: "6 rimas largas y musicales con 3 opciones",
    rounds: [
      {
        id: "ra1",
        word: "Estrella",
        emoji: "⭐",
        matchId: "botella",
        options: [
          { id: "botella", label: "Botella", emoji: "🍼" },
          { id: "nube", label: "Nube", emoji: "☁️" },
          { id: "arbol", label: "Árbol", emoji: "🌳" },
        ],
      },
      {
        id: "ra2",
        word: "Campana",
        emoji: "🔔",
        matchId: "manzana",
        options: [
          { id: "pera", label: "Pera", emoji: "🍐" },
          { id: "manzana", label: "Manzana", emoji: "🍎" },
          { id: "tambor", label: "Tambor", emoji: "🥁" },
        ],
      },
      {
        id: "ra3",
        word: "Corazón",
        emoji: "❤️",
        matchId: "cancion",
        options: [
          { id: "libro", label: "Libro", emoji: "📖" },
          { id: "hoja", label: "Hoja", emoji: "🍃" },
          { id: "cancion", label: "Canción", emoji: "🎵" },
        ],
      },
      {
        id: "ra4",
        word: "Luna",
        emoji: "🌙",
        matchId: "cuna",
        options: [
          { id: "cuna", label: "Cuna", emoji: "🛏️" },
          { id: "flor", label: "Flor", emoji: "🌸" },
          { id: "barco", label: "Barco", emoji: "⛵" },
        ],
      },
      {
        id: "ra5",
        word: "Mariposa",
        emoji: "🦋",
        matchId: "rosa",
        options: [
          { id: "piedra", label: "Piedra", emoji: "🪨" },
          { id: "rosa", label: "Rosa", emoji: "🌹" },
          { id: "sol", label: "Sol", emoji: "☀️" },
        ],
      },
      {
        id: "ra6",
        word: "Camino",
        emoji: "🛤️",
        matchId: "molino",
        options: [
          { id: "lluvia", label: "Lluvia", emoji: "🌧️" },
          { id: "vaso", label: "Vaso", emoji: "🥛" },
          { id: "molino", label: "Molino", emoji: "🌾" },
        ],
      },
    ],
  },
];

export function getRhymeLevel(index: number): RhymeLevel {
  return RHYME_LEVELS[index] ?? RHYME_LEVELS[0];
}

export function isCorrectRhymeChoice(round: ProgressiveRhymeRound, optionId: string): boolean {
  return round.matchId === optionId;
}

/* -------------------------------------------------------------------------- */
/* 2. AnimalHomesGame                                                         */
/* -------------------------------------------------------------------------- */

export type ProgressiveHabitatId =
  | "forest"
  | "ocean"
  | "farm"
  | "nest"
  | "savanna"
  | "jungle"
  | "river";

export interface ProgressiveHabitat {
  id: ProgressiveHabitatId;
  label: string;
  emoji: string;
  tint: string;
}

export interface ProgressiveAnimalItem {
  id: string;
  label: string;
  emoji: string;
  homeId: ProgressiveHabitatId;
  fact: string;
}

export interface AnimalHomesLevel extends ProgressiveLevelMeta {
  habitats: readonly ProgressiveHabitat[];
  animals: readonly ProgressiveAnimalItem[];
}

const HABITAT_FOREST: ProgressiveHabitat = {
  id: "forest",
  label: "Bosque",
  emoji: "🌲",
  tint: "#EAF3EC",
};
const HABITAT_OCEAN: ProgressiveHabitat = {
  id: "ocean",
  label: "Mar",
  emoji: "🌊",
  tint: "#E7F1F6",
};
const HABITAT_FARM: ProgressiveHabitat = {
  id: "farm",
  label: "Granja",
  emoji: "🏡",
  tint: "#FCF2DA",
};
const HABITAT_NEST: ProgressiveHabitat = {
  id: "nest",
  label: "Árbol y nido",
  emoji: "🪺",
  tint: "#FBECE5",
};
const HABITAT_SAVANNA: ProgressiveHabitat = {
  id: "savanna",
  label: "Sabana",
  emoji: "🌾",
  tint: "#FCF2DA",
};
const HABITAT_JUNGLE: ProgressiveHabitat = {
  id: "jungle",
  label: "Selva",
  emoji: "🌴",
  tint: "#EAF3EC",
};
const HABITAT_RIVER: ProgressiveHabitat = {
  id: "river",
  label: "Río",
  emoji: "🏞️",
  tint: "#E7F1F6",
};

export const ANIMAL_HOMES_LEVELS: readonly AnimalHomesLevel[] = [
  {
    index: 0,
    id: "easy",
    label: "Fácil",
    subtitle: "4 animales entre bosque y mar",
    habitats: [HABITAT_FOREST, HABITAT_OCEAN],
    animals: [
      {
        id: "fox-e",
        label: "Zorro",
        emoji: "🦊",
        homeId: "forest",
        fact: "El zorro camina silencioso entre los árboles del bosque.",
      },
      {
        id: "whale-e",
        label: "Ballena",
        emoji: "🐋",
        homeId: "ocean",
        fact: "La ballena nada tranquila en las aguas profundas del mar.",
      },
      {
        id: "deer-e",
        label: "Venado",
        emoji: "🦌",
        homeId: "forest",
        fact: "El venado descansa bajo la sombra de los pinos del bosque.",
      },
      {
        id: "fish-e",
        label: "Pez",
        emoji: "🐟",
        homeId: "ocean",
        fact: "El pez respira bajo el agua y recorre el mar.",
      },
    ],
  },
  {
    index: 1,
    id: "medium",
    label: "Medio",
    subtitle: "8 animales en bosque, mar, granja y nido",
    habitats: [HABITAT_FOREST, HABITAT_OCEAN, HABITAT_FARM, HABITAT_NEST],
    animals: [
      {
        id: "owl-m",
        label: "Búho",
        emoji: "🦉",
        homeId: "nest",
        fact: "El búho vigila desde lo alto de su nido en el árbol.",
      },
      {
        id: "whale-m",
        label: "Ballena",
        emoji: "🐋",
        homeId: "ocean",
        fact: "La ballena recorre las corrientes azules del mar.",
      },
      {
        id: "cow-m",
        label: "Vaca",
        emoji: "🐄",
        homeId: "farm",
        fact: "La vaca pasta tranquila en los campos de la granja.",
      },
      {
        id: "fox-m",
        label: "Zorro",
        emoji: "🦊",
        homeId: "forest",
        fact: "El zorro tiene su madriguera en el bosque.",
      },
      {
        id: "fish-m",
        label: "Pez",
        emoji: "🐟",
        homeId: "ocean",
        fact: "El pez nada en bancos brillantes dentro del mar.",
      },
      {
        id: "bird-m",
        label: "Pajarito",
        emoji: "🐦",
        homeId: "nest",
        fact: "El pajarito teje ramitas suaves en su nido.",
      },
      {
        id: "deer-m",
        label: "Venado",
        emoji: "🦌",
        homeId: "forest",
        fact: "El venado busca hojas tiernas en el bosque.",
      },
      {
        id: "hen-m",
        label: "Gallina",
        emoji: "🐔",
        homeId: "farm",
        fact: "La gallina cuida sus pollitos en la granja.",
      },
    ],
  },
  {
    index: 2,
    id: "advanced",
    label: "Avanzado",
    subtitle: "10 animales de sabana, selva, río y mar",
    habitats: [HABITAT_SAVANNA, HABITAT_JUNGLE, HABITAT_RIVER, HABITAT_OCEAN],
    animals: [
      {
        id: "giraffe-a",
        label: "Jirafa",
        emoji: "🦒",
        homeId: "savanna",
        fact: "En la sabana, la jirafa alcanza las hojas altas de los árboles.",
      },
      {
        id: "monkey-a",
        label: "Mono",
        emoji: "🐒",
        homeId: "jungle",
        fact: "El mono salta de rama en rama entre los árboles altos de la selva.",
      },
      {
        id: "otter-a",
        label: "Nutria",
        emoji: "🦦",
        homeId: "river",
        fact: "La nutria nada y descansa flotando en las aguas dulces del río.",
      },
      {
        id: "dolphin-a",
        label: "Delfín",
        emoji: "🐬",
        homeId: "ocean",
        fact: "El delfín salta sobre las olas azules del mar.",
      },
      {
        id: "elephant-a",
        label: "Elefante",
        emoji: "🐘",
        homeId: "savanna",
        fact: "El elefante camina en familia por las praderas abiertas de la sabana.",
      },
      {
        id: "parrot-a",
        label: "Loro",
        emoji: "🦜",
        homeId: "jungle",
        fact: "El loro vuela entre las copas frondosas y húmedas de la selva.",
      },
      {
        id: "frog-a",
        label: "Rana",
        emoji: "🐸",
        homeId: "river",
        fact: "La rana descansa sobre hojas verdes junto a la orilla del río.",
      },
      {
        id: "octopus-a",
        label: "Pulpo",
        emoji: "🐙",
        homeId: "ocean",
        fact: "El pulpo se esconde entre rocas y corales del fondo del mar.",
      },
      {
        id: "zebra-a",
        label: "Cebra",
        emoji: "🦓",
        homeId: "savanna",
        fact: "La cebra trota con su manada por los pastos dorados de la sabana.",
      },
      {
        id: "beaver-a",
        label: "Castor",
        emoji: "🦫",
        homeId: "river",
        fact: "El castor construye refugios con ramas en la orilla del río.",
      },
    ],
  },
];

export function getAnimalHomesLevel(index: number): AnimalHomesLevel {
  return ANIMAL_HOMES_LEVELS[index] ?? ANIMAL_HOMES_LEVELS[0];
}

export function isCorrectProgressiveAnimalHome(
  animal: ProgressiveAnimalItem,
  homeId: ProgressiveHabitatId,
): boolean {
  return animal.homeId === homeId;
}

/* -------------------------------------------------------------------------- */
/* 3. LivingNonlivingGame                                                     */
/* -------------------------------------------------------------------------- */

export type LivingCategory = "living" | "nonliving";

export interface ProgressiveLivingItem {
  id: string;
  label: string;
  emoji: string;
  category: LivingCategory;
  note: string;
}

export interface LivingNonlivingLevel extends ProgressiveLevelMeta {
  items: readonly ProgressiveLivingItem[];
}

const LIVING_BASE_ITEMS: readonly ProgressiveLivingItem[] = [
  {
    id: "plant",
    label: "Planta",
    emoji: "🌱",
    category: "living",
    note: "La planta es un ser vivo: bebe agua y crece hacia la luz.",
  },
  {
    id: "stone",
    label: "Piedra",
    emoji: "🪨",
    category: "nonliving",
    note: "La piedra es un mineral de la tierra: no respira ni crece.",
  },
  {
    id: "cat",
    label: "Gatito",
    emoji: "🐱",
    category: "living",
    note: "El gatito es un ser vivo: respira, se alimenta y crece.",
  },
  {
    id: "spoon",
    label: "Cuchara",
    emoji: "🥄",
    category: "nonliving",
    note: "La cuchara es un objeto no vivo hecho para comer.",
  },
  {
    id: "flower",
    label: "Flor",
    emoji: "🌸",
    category: "living",
    note: "La flor es parte de un ser vivo que abre sus pétalos al sol.",
  },
  {
    id: "book",
    label: "Libro",
    emoji: "📖",
    category: "nonliving",
    note: "El libro es un objeto no vivo creado para leer historias.",
  },
  {
    id: "bee",
    label: "Abeja",
    emoji: "🐝",
    category: "living",
    note: "La abeja es un ser vivo que vuela y busca néctar.",
  },
  {
    id: "cloud",
    label: "Nube",
    emoji: "☁️",
    category: "nonliving",
    note: "La nube se mueve con el viento, pero está hecha de agua y no está viva.",
  },
];

const LIVING_ADVANCED_ITEMS: readonly ProgressiveLivingItem[] = [
  {
    id: "seed",
    label: "Semilla",
    emoji: "🫘",
    category: "living",
    note: "La semilla guarda vida en su interior y brota con agua y tierra.",
  },
  {
    id: "cloud-a",
    label: "Nube",
    emoji: "☁️",
    category: "nonliving",
    note: "La nube cambia de forma en el cielo, pero es vapor de agua y no está viva.",
  },
  {
    id: "mushroom",
    label: "Hongo",
    emoji: "🍄",
    category: "living",
    note: "El hongo es un ser vivo que crece en la tierra húmeda del bosque.",
  },
  {
    id: "stone-a",
    label: "Piedra",
    emoji: "🪨",
    category: "nonliving",
    note: "La piedra acompaña a los ríos y montañas, pero no respira ni crece.",
  },
  {
    id: "coral",
    label: "Coral",
    emoji: "🪸",
    category: "living",
    note: "El coral parece roca, pero está formado por pequeños seres vivos del mar.",
  },
  {
    id: "wood",
    label: "Madera seca",
    emoji: "🪵",
    category: "nonliving",
    note: "La madera vino de un árbol, pero cortada y seca ya no crece ni respira.",
  },
  {
    id: "snail",
    label: "Caracol",
    emoji: "🐌",
    category: "living",
    note: "El caracol es un ser vivo que respira y se alimenta de hojas tiernas.",
  },
  {
    id: "water-drop",
    label: "Agua de río",
    emoji: "💧",
    category: "nonliving",
    note: "El agua corre y ayuda a los seres vivos, pero ella misma no es un ser vivo.",
  },
  {
    id: "tree",
    label: "Árbol",
    emoji: "🌳",
    category: "living",
    note: "El árbol es un ser vivo que toma luz solar y agua por sus raíces.",
  },
  {
    id: "empty-shell",
    label: "Concha vacía",
    emoji: "🐚",
    category: "nonliving",
    note: "La concha vacía protegió a un animal marino, pero sola es un objeto no vivo.",
  },
  {
    id: "butterfly",
    label: "Mariposa",
    emoji: "🦋",
    category: "living",
    note: "La mariposa es un ser vivo que nace, crece y poliniza flores.",
  },
  {
    id: "glass-cup",
    label: "Vaso de vidrio",
    emoji: "🥛",
    category: "nonliving",
    note: "El vaso fue moldeado por manos humanas y no necesita alimento ni aire.",
  },
];

export const LIVING_NONLIVING_LEVELS: readonly LivingNonlivingLevel[] = [
  {
    index: 0,
    id: "easy",
    label: "Fácil",
    subtitle: "4 tarjetas muy claras",
    items: LIVING_BASE_ITEMS.slice(0, 4),
  },
  {
    index: 1,
    id: "medium",
    label: "Medio",
    subtitle: "8 tarjetas de jardín y hogar",
    items: LIVING_BASE_ITEMS,
  },
  {
    index: 2,
    id: "advanced",
    label: "Avanzado",
    subtitle: "12 observaciones Montessori de la naturaleza",
    items: LIVING_ADVANCED_ITEMS,
  },
];

export function getLivingNonlivingLevel(index: number): LivingNonlivingLevel {
  return LIVING_NONLIVING_LEVELS[index] ?? LIVING_NONLIVING_LEVELS[0];
}

export function isCorrectProgressiveLivingChoice(
  item: ProgressiveLivingItem,
  category: LivingCategory,
): boolean {
  return item.category === category;
}

/* -------------------------------------------------------------------------- */
/* 4. FloatSinkGame                                                           */
/* -------------------------------------------------------------------------- */

export type FloatSinkOutcome = "float" | "sink";

export interface ProgressiveFloatSinkItem {
  id: string;
  label: string;
  emoji: string;
  outcome: FloatSinkOutcome;
  reason: string;
}

export interface FloatSinkLevel extends ProgressiveLevelMeta {
  items: readonly ProgressiveFloatSinkItem[];
}

const FLOAT_SINK_BASE_ITEMS: readonly ProgressiveFloatSinkItem[] = [
  {
    id: "leaf",
    label: "Hoja verde",
    emoji: "🍃",
    outcome: "float",
    reason: "La hoja es muy ligera y flota sobre el agua.",
  },
  {
    id: "stone",
    label: "Piedra de río",
    emoji: "🪨",
    outcome: "sink",
    reason: "La piedra es pesada y baja despacito al fondo.",
  },
  {
    id: "feather",
    label: "Pluma suave",
    emoji: "🪶",
    outcome: "float",
    reason: "La pluma casi no pesa y descansa arriba.",
  },
  {
    id: "key",
    label: "Llave de metal",
    emoji: "🔑",
    outcome: "sink",
    reason: "El metal pesa más que el agua y se hunde.",
  },
  {
    id: "wood-block",
    label: "Bloque de madera",
    emoji: "🪵",
    outcome: "float",
    reason: "La madera flota suavemente en el agua.",
  },
  {
    id: "shell",
    label: "Caracola marina",
    emoji: "🐚",
    outcome: "sink",
    reason: "La caracola es dura y se posa en el fondo.",
  },
];

const FLOAT_SINK_ADVANCED_ITEMS: readonly ProgressiveFloatSinkItem[] = [
  {
    id: "cork",
    label: "Corcho",
    emoji: "🪵",
    outcome: "float",
    reason: "El corcho guarda pequeños espacios de aire por dentro y flota con facilidad.",
  },
  {
    id: "metal-key",
    label: "Llave metálica",
    emoji: "🔑",
    outcome: "sink",
    reason: "El metal es muy denso y compacto, por eso baja al fondo del agua.",
  },
  {
    id: "wood-boat",
    label: "Barquito de madera",
    emoji: "⛵",
    outcome: "float",
    reason: "La madera es menos densa que el agua y la forma del barquito lo sostiene arriba.",
  },
  {
    id: "coin",
    label: "Moneda",
    emoji: "🪙",
    outcome: "sink",
    reason: "La moneda es de metal pesado para su tamaño y se hunde enseguida.",
  },
  {
    id: "sponge",
    label: "Esponja seca",
    emoji: "🧽",
    outcome: "float",
    reason: "La esponja seca tiene muchos poros llenos de aire y descansa en la superficie.",
  },
  {
    id: "river-stone",
    label: "Piedra de río",
    emoji: "🪨",
    outcome: "sink",
    reason: "La piedra tiene minerales muy juntos y pesa más que el agua.",
  },
  {
    id: "dry-leaf",
    label: "Hoja seca",
    emoji: "🍂",
    outcome: "float",
    reason: "La hoja seca es delgada y liviana, así que el agua la sostiene arriba.",
  },
  {
    id: "metal-spoon",
    label: "Cuchara de metal",
    emoji: "🥄",
    outcome: "sink",
    reason: "El metal de la cuchara es más denso que el agua y baja hacia el fondo.",
  },
  {
    id: "apple",
    label: "Manzana fresca",
    emoji: "🍎",
    outcome: "float",
    reason: "Aunque parece firme, la manzana guarda aire en su pulpa y logra flotar.",
  },
  {
    id: "glass-marble",
    label: "Canica de vidrio",
    emoji: "🔵",
    outcome: "sink",
    reason: "El vidrio sólido es más denso que el agua y se posa en el fondo.",
  },
];

export const FLOAT_SINK_LEVELS: readonly FloatSinkLevel[] = [
  {
    index: 0,
    id: "easy",
    label: "Fácil",
    subtitle: "4 objetos cotidianos",
    items: FLOAT_SINK_BASE_ITEMS.slice(0, 4),
  },
  {
    index: 1,
    id: "medium",
    label: "Medio",
    subtitle: "6 objetos para explorar",
    items: FLOAT_SINK_BASE_ITEMS,
  },
  {
    index: 2,
    id: "advanced",
    label: "Avanzado",
    subtitle: "10 objetos con pistas de densidad y flotación",
    items: FLOAT_SINK_ADVANCED_ITEMS,
  },
];

export function getFloatSinkLevel(index: number): FloatSinkLevel {
  return FLOAT_SINK_LEVELS[index] ?? FLOAT_SINK_LEVELS[0];
}

export function isCorrectProgressiveFloatSinkChoice(
  item: ProgressiveFloatSinkItem,
  choice: FloatSinkOutcome,
): boolean {
  return item.outcome === choice;
}

/* -------------------------------------------------------------------------- */
/* 5. SymmetryArtGame                                                         */
/* -------------------------------------------------------------------------- */

export interface ProgressiveSymmetryFigure {
  id: string;
  label: string;
  emoji: string;
  tint: string;
}

export interface ProgressiveSymmetryRound {
  id: string;
  target: ProgressiveSymmetryFigure;
  choices: readonly ProgressiveSymmetryFigure[];
}

export interface SymmetryLevel extends ProgressiveLevelMeta {
  rounds: readonly ProgressiveSymmetryRound[];
}

const SYM_BUTTERFLY: ProgressiveSymmetryFigure = {
  id: "butterfly",
  label: "Mariposa",
  emoji: "🦋",
  tint: "#E7F1F6",
};
const SYM_FLOWER: ProgressiveSymmetryFigure = {
  id: "flower",
  label: "Flor",
  emoji: "🌸",
  tint: "#FBECE5",
};
const SYM_LEAF: ProgressiveSymmetryFigure = {
  id: "leaf",
  label: "Trébol",
  emoji: "🍀",
  tint: "#EAF3EC",
};
const SYM_STAR: ProgressiveSymmetryFigure = {
  id: "star",
  label: "Estrella",
  emoji: "⭐",
  tint: "#FCF2DA",
};
const SYM_DIAMOND: ProgressiveSymmetryFigure = {
  id: "diamond",
  label: "Rombo",
  emoji: "🔷",
  tint: "#E7F1F6",
};
const SYM_MAPLE: ProgressiveSymmetryFigure = {
  id: "maple",
  label: "Hoja de arce",
  emoji: "🍁",
  tint: "#FBECE5",
};
const SYM_SNOWFLAKE: ProgressiveSymmetryFigure = {
  id: "snowflake",
  label: "Copo de nieve",
  emoji: "❄️",
  tint: "#E7F1F6",
};
const SYM_TULIP: ProgressiveSymmetryFigure = {
  id: "tulip",
  label: "Tulipán",
  emoji: "🌷",
  tint: "#FBECE5",
};
const SYM_TRIANGLE: ProgressiveSymmetryFigure = {
  id: "triangle",
  label: "Triángulo",
  emoji: "🔺",
  tint: "#FCF2DA",
};

export const SYMMETRY_LEVELS: readonly SymmetryLevel[] = [
  {
    index: 0,
    id: "easy",
    label: "Fácil",
    subtitle: "4 espejos de la naturaleza con 2 opciones",
    rounds: [
      { id: "se1", target: SYM_BUTTERFLY, choices: [SYM_BUTTERFLY, SYM_LEAF] },
      { id: "se2", target: SYM_FLOWER, choices: [SYM_STAR, SYM_FLOWER] },
      { id: "se3", target: SYM_LEAF, choices: [SYM_LEAF, SYM_BUTTERFLY] },
      { id: "se4", target: SYM_STAR, choices: [SYM_FLOWER, SYM_STAR] },
    ],
  },
  {
    index: 1,
    id: "medium",
    label: "Medio",
    subtitle: "4 espejos de la naturaleza con 3 opciones",
    rounds: [
      { id: "sm1", target: SYM_BUTTERFLY, choices: [SYM_FLOWER, SYM_BUTTERFLY, SYM_LEAF] },
      { id: "sm2", target: SYM_FLOWER, choices: [SYM_FLOWER, SYM_STAR, SYM_BUTTERFLY] },
      { id: "sm3", target: SYM_LEAF, choices: [SYM_STAR, SYM_FLOWER, SYM_LEAF] },
      { id: "sm4", target: SYM_STAR, choices: [SYM_LEAF, SYM_STAR, SYM_BUTTERFLY] },
    ],
  },
  {
    index: 2,
    id: "advanced",
    label: "Avanzado",
    subtitle: "6 espejos geométricos y botánicos con 3 opciones",
    rounds: [
      { id: "sa1", target: SYM_DIAMOND, choices: [SYM_TRIANGLE, SYM_DIAMOND, SYM_SNOWFLAKE] },
      { id: "sa2", target: SYM_MAPLE, choices: [SYM_MAPLE, SYM_LEAF, SYM_TULIP] },
      { id: "sa3", target: SYM_SNOWFLAKE, choices: [SYM_STAR, SYM_DIAMOND, SYM_SNOWFLAKE] },
      { id: "sa4", target: SYM_TULIP, choices: [SYM_FLOWER, SYM_TULIP, SYM_MAPLE] },
      { id: "sa5", target: SYM_TRIANGLE, choices: [SYM_TRIANGLE, SYM_DIAMOND, SYM_STAR] },
      { id: "sa6", target: SYM_BUTTERFLY, choices: [SYM_LEAF, SYM_BUTTERFLY, SYM_TULIP] },
    ],
  },
];

export function getSymmetryLevel(index: number): SymmetryLevel {
  return SYMMETRY_LEVELS[index] ?? SYMMETRY_LEVELS[0];
}

export function isCorrectSymmetryChoice(
  round: ProgressiveSymmetryRound,
  choiceId: string,
): boolean {
  return round.target.id === choiceId;
}

/* -------------------------------------------------------------------------- */
/* 6. HealthyPlateGame                                                        */
/* -------------------------------------------------------------------------- */

export type ProgressiveFoodGroupId = "fruit" | "veggie" | "grain" | "protein" | "water";

export interface ProgressiveHealthyFood {
  id: string;
  label: string;
  emoji: string;
  group: ProgressiveFoodGroupId;
  groupLabel: string;
  note: string;
}

export interface HealthyPlateLevel extends ProgressiveLevelMeta {
  prompt: string;
  completionTitle: string;
  completionText: string;
  foods: readonly ProgressiveHealthyFood[];
}

export const HEALTHY_PLATE_LEVELS: readonly HealthyPlateLevel[] = [
  {
    index: 0,
    id: "easy",
    label: "Fácil",
    subtitle: "3 grupos: fruta, verdura y agua",
    prompt: "Arma una merienda sencilla tocando fruta, verdura y agua fresca.",
    completionTitle: "¡Qué merienda tan fresca!",
    completionText: "Fruta, verdura y agua fresca llenan tu día de colores naturales.",
    foods: [
      {
        id: "apple-e",
        label: "Manzana",
        emoji: "🍎",
        group: "fruit",
        groupLabel: "Fruta",
        note: "La fruta da energía dulce y vitaminas.",
      },
      {
        id: "carrot-e",
        label: "Zanahoria",
        emoji: "🥕",
        group: "veggie",
        groupLabel: "Verdura",
        note: "Las verduras cuidan los ojos y hacen crecer fuerte.",
      },
      {
        id: "water-e",
        label: "Agua fresca",
        emoji: "💧",
        group: "water",
        groupLabel: "Agua",
        note: "El agua hidrata y refresca todo el cuerpo.",
      },
    ],
  },
  {
    index: 1,
    id: "medium",
    label: "Medio",
    subtitle: "4 grupos: fruta, verdura, cereal y agua",
    prompt: "Arma una merienda equilibrada tocando fruta, verdura, cereal y agua fresca.",
    completionTitle: "¡Qué merienda tan colorida!",
    completionText: "Fruta, verdura, cereal y agua fresca ayudan a crecer sanos y fuertes.",
    foods: [
      {
        id: "apple-m",
        label: "Manzana",
        emoji: "🍎",
        group: "fruit",
        groupLabel: "Fruta",
        note: "La fruta da energía dulce y vitaminas.",
      },
      {
        id: "carrot-m",
        label: "Zanahoria",
        emoji: "🥕",
        group: "veggie",
        groupLabel: "Verdura",
        note: "Las verduras cuidan los ojos y hacen crecer fuerte.",
      },
      {
        id: "bread-m",
        label: "Pan integral",
        emoji: "🍞",
        group: "grain",
        groupLabel: "Cereal",
        note: "Los cereales dan fuerza para jugar y caminar.",
      },
      {
        id: "water-m",
        label: "Agua fresca",
        emoji: "💧",
        group: "water",
        groupLabel: "Agua",
        note: "El agua hidrata y refresca todo el cuerpo.",
      },
    ],
  },
  {
    index: 2,
    id: "advanced",
    label: "Avanzado",
    subtitle: "5 grupos para armar un almuerzo completo",
    prompt:
      "Arma un almuerzo completo tocando fruta, verdura, cereal, proteína suave y agua fresca.",
    completionTitle: "¡Un almuerzo completo y nutritivo!",
    completionText:
      "Fruta, verdura, cereal, proteína suave y agua fresca acompañan todo tu crecimiento.",
    foods: [
      {
        id: "pear-a",
        label: "Pera dulce",
        emoji: "🍐",
        group: "fruit",
        groupLabel: "Fruta",
        note: "La fruta aporta vitaminas y dulzura natural.",
      },
      {
        id: "broccoli-a",
        label: "Brócoli tierno",
        emoji: "🥦",
        group: "veggie",
        groupLabel: "Verdura",
        note: "Las verduras verdes llenan el plato de frescura y fibra.",
      },
      {
        id: "rice-a",
        label: "Arroz integral",
        emoji: "🍚",
        group: "grain",
        groupLabel: "Cereal",
        note: "Los cereales brindan energía tranquila para explorar y jugar.",
      },
      {
        id: "lentils-a",
        label: "Lentejas suaves",
        emoji: "🫘",
        group: "protein",
        groupLabel: "Proteína suave",
        note: "La proteína suave ayuda a fortalecer los músculos y huesos.",
      },
      {
        id: "water-a",
        label: "Agua fresca",
        emoji: "💧",
        group: "water",
        groupLabel: "Agua",
        note: "El agua hidrata y acompaña todo el almuerzo.",
      },
    ],
  },
];

export function getHealthyPlateLevel(index: number): HealthyPlateLevel {
  return HEALTHY_PLATE_LEVELS[index] ?? HEALTHY_PLATE_LEVELS[0];
}

export function isHealthyPlateComplete(
  level: HealthyPlateLevel,
  servedIds: readonly string[],
): boolean {
  const unique = new Set(servedIds);
  return level.foods.every((food) => unique.has(food.id));
}
