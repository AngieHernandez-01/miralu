/**
 * Pure domain datasets and validation helpers for Phase 3 (Science & Nature pack):
 * 1. Cadena suave de la naturaleza (Gentle nature food chains)
 * 2. Vertebrados e invertebrados (Backbone classification)
 * 3. Planetas cercanos y lejanos (Solar System order)
 * 4. El ciclo del agua interactivo (Interactive water cycle)
 * 5. Partes de la flor y el árbol (Botanical parts of tree and flower)
 */

// ---------------------------------------------------------------------------
// 1. Cadena suave de la naturaleza
// ---------------------------------------------------------------------------

export interface FoodChainStep {
  id: string;
  order: number;
  label: string;
  emoji: string;
  explanation: string;
}

export interface FoodChain {
  id: string;
  title: string;
  subtitle: string;
  steps: readonly FoodChainStep[];
  scrambledIds: readonly string[];
}

export const FOOD_CHAINS: readonly FoodChain[] = [
  {
    id: "honey-chain",
    title: "El camino de la miel",
    subtitle: "Sol → Planta → Abeja → Miel",
    steps: [
      {
        id: "sun-honey",
        order: 1,
        label: "Sol tibio",
        emoji: "☀️",
        explanation: "El sol entrega luz tibia para que las plantas crezcan fuertes.",
      },
      {
        id: "plant-flower",
        order: 2,
        label: "Planta con flor",
        emoji: "🌼",
        explanation: "La planta abre sus flores con néctar dulce gracias al sol.",
      },
      {
        id: "bee",
        order: 3,
        label: "Abeja amable",
        emoji: "🐝",
        explanation: "La abeja visita la flor con suavidad y recoge néctar.",
      },
      {
        id: "honey",
        order: 4,
        label: "Miel dorada",
        emoji: "🍯",
        explanation: "En la colmena, el néctar se transforma en miel dulce.",
      },
    ],
    scrambledIds: ["bee", "sun-honey", "honey", "plant-flower"],
  },
  {
    id: "meadow-chain",
    title: "El prado del conejo",
    subtitle: "Sol → Pasto → Conejo → Madriguera",
    steps: [
      {
        id: "sun-meadow",
        order: 1,
        label: "Sol de mañana",
        emoji: "☀️",
        explanation: "La luz del sol despierta y abriga toda la pradera.",
      },
      {
        id: "grass",
        order: 2,
        label: "Pasto verde",
        emoji: "🌿",
        explanation: "El pasto bebe agua y sol para crecer fresco y tierno.",
      },
      {
        id: "rabbit",
        order: 3,
        label: "Conejo curioso",
        emoji: "🐰",
        explanation: "El conejo mastica hojas verdes y salta por el jardín.",
      },
      {
        id: "burrow",
        order: 4,
        label: "Madriguera tibia",
        emoji: "🏡",
        explanation: "Al descansar, el conejo vuelve a su madriguera segura.",
      },
    ],
    scrambledIds: ["rabbit", "sun-meadow", "burrow", "grass"],
  },
];

export function getScrambledFoodChainSteps(chain: FoodChain): readonly FoodChainStep[] {
  return chain.scrambledIds
    .map((id) => chain.steps.find((step) => step.id === id))
    .filter((step): step is FoodChainStep => step !== undefined);
}

export function isNextFoodChainStep(
  chainId: string,
  placedCount: number,
  stepId: string,
): boolean {
  const chain = FOOD_CHAINS.find((c) => c.id === chainId);
  if (!chain) return false;
  const expected = chain.steps.find((step) => step.order === placedCount + 1);
  return expected !== undefined && expected.id === stepId;
}

// ---------------------------------------------------------------------------
// 2. Vertebrados e invertebrados
// ---------------------------------------------------------------------------

export type BackboneGroup = "vertebrate" | "invertebrate";

export interface BackboneCategory {
  id: BackboneGroup;
  label: string;
  subtitle: string;
  emoji: string;
}

export interface AnimalClassificationItem {
  id: string;
  label: string;
  emoji: string;
  group: BackboneGroup;
  fact: string;
}

export const BACKBONE_CATEGORIES: readonly BackboneCategory[] = [
  {
    id: "vertebrate",
    label: "Con columna (vertebrados)",
    subtitle: "Tienen huesitos por dentro",
    emoji: "🦴",
  },
  {
    id: "invertebrate",
    label: "Sin columna (invertebrados)",
    subtitle: "Cuerpo blando o caparazón",
    emoji: "🐚",
  },
];

export const BACKBONE_ANIMALS: readonly AnimalClassificationItem[] = [
  {
    id: "dog",
    label: "Perro",
    emoji: "🐶",
    group: "vertebrate",
    fact: "El perro tiene columna vertebral y huesitos que lo ayudan a correr.",
  },
  {
    id: "butterfly",
    label: "Mariposa",
    emoji: "🦋",
    group: "invertebrate",
    fact: "La mariposa no tiene huesos por dentro; sus alas son muy ligeras.",
  },
  {
    id: "fish",
    label: "Pez",
    emoji: "🐟",
    group: "vertebrate",
    fact: "El pez tiene una columna flexible que le permite nadar con suavidad.",
  },
  {
    id: "snail",
    label: "Caracol",
    emoji: "🐌",
    group: "invertebrate",
    fact: "El caracol tiene cuerpo blando sin columna y lleva su casita encima.",
  },
  {
    id: "bird",
    label: "Pájaro",
    emoji: "🐦",
    group: "vertebrate",
    fact: "El pájaro tiene columna y huesitos livianos para volar por el cielo.",
  },
  {
    id: "earthworm",
    label: "Lombriz",
    emoji: "🪱",
    group: "invertebrate",
    fact: "La lombriz no tiene huesos y se desliza despacito cuidando la tierra.",
  },
  {
    id: "frog",
    label: "Rana",
    emoji: "🐸",
    group: "vertebrate",
    fact: "La rana tiene columna y patas fuertes para saltar cerca del estanque.",
  },
  {
    id: "octopus",
    label: "Pulpo",
    emoji: "🐙",
    group: "invertebrate",
    fact: "El pulpo no tiene huesos; sus ocho brazos son flexibles y suaves.",
  },
];

export function isCorrectBackboneGroup(
  animalId: string,
  group: BackboneGroup,
): boolean {
  const animal = BACKBONE_ANIMALS.find((item) => item.id === animalId);
  return animal !== undefined && animal.group === group;
}

// ---------------------------------------------------------------------------
// 3. Planetas cercanos y lejanos
// ---------------------------------------------------------------------------

export type PlanetLevelId = "inner" | "all";

export interface PlanetItem {
  id: string;
  order: number;
  label: string;
  emoji: string;
  note: string;
  isInner: boolean;
}

export const SOLAR_SYSTEM_PLANETS: readonly PlanetItem[] = [
  {
    id: "mercury",
    order: 1,
    label: "Mercurio",
    emoji: "🪨",
    note: "Mercurio es el planeta más cercano al sol y es pequeñito.",
    isInner: true,
  },
  {
    id: "venus",
    order: 2,
    label: "Venus",
    emoji: "🌕",
    note: "Venus brilla mucho en el cielo y está envuelto en nubes espesas.",
    isInner: true,
  },
  {
    id: "earth",
    order: 3,
    label: "Tierra",
    emoji: "🌍",
    note: "La Tierra es nuestro hogar azul con océanos, bosques y aire.",
    isInner: true,
  },
  {
    id: "mars",
    order: 4,
    label: "Marte",
    emoji: "🔴",
    note: "Marte tiene tierra rojiza y montañas muy altas.",
    isInner: true,
  },
  {
    id: "jupiter",
    order: 5,
    label: "Júpiter",
    emoji: "🟠",
    note: "Júpiter es el planeta más grande y tiene nubes de colores.",
    isInner: false,
  },
  {
    id: "saturn",
    order: 6,
    label: "Saturno",
    emoji: "🪐",
    note: "Saturno tiene anillos hermosos hechos de hielo y piedritas.",
    isInner: false,
  },
  {
    id: "uranus",
    order: 7,
    label: "Urano",
    emoji: "🩵",
    note: "Urano es un gigante celeste muy frío que gira inclinado.",
    isInner: false,
  },
  {
    id: "neptune",
    order: 8,
    label: "Neptuno",
    emoji: "🔵",
    note: "Neptuno es un planeta azul profundo, el más lejano del sol.",
    isInner: false,
  },
];

const INNER_SCRAMBLED_IDS: readonly string[] = ["earth", "mercury", "mars", "venus"];
const ALL_SCRAMBLED_IDS: readonly string[] = [
  "mars",
  "mercury",
  "saturn",
  "earth",
  "neptune",
  "venus",
  "uranus",
  "jupiter",
];

export function getPlanetsForLevel(level: PlanetLevelId): readonly PlanetItem[] {
  return level === "inner"
    ? SOLAR_SYSTEM_PLANETS.filter((planet) => planet.isInner)
    : SOLAR_SYSTEM_PLANETS;
}

export function getScrambledPlanetsForLevel(level: PlanetLevelId): readonly PlanetItem[] {
  const ids = level === "inner" ? INNER_SCRAMBLED_IDS : ALL_SCRAMBLED_IDS;
  const pool = getPlanetsForLevel(level);
  return ids
    .map((id) => pool.find((planet) => planet.id === id))
    .filter((planet): planet is PlanetItem => planet !== undefined);
}

export function isNextPlanetInOrder(
  level: PlanetLevelId,
  placedCount: number,
  planetId: string,
): boolean {
  const planets = getPlanetsForLevel(level);
  const expected = planets[placedCount];
  return expected !== undefined && expected.id === planetId;
}

// ---------------------------------------------------------------------------
// 4. El ciclo del agua interactivo
// ---------------------------------------------------------------------------

export interface WaterCycleStage {
  id: string;
  order: number;
  label: string;
  emoji: string;
  description: string;
  journeyText: string;
}

export const WATER_CYCLE_STAGES: readonly WaterCycleStage[] = [
  {
    id: "sun-warms",
    order: 1,
    label: "Sol calienta",
    emoji: "☀️",
    description: "El sol entibia el agua de los ríos, lagos y mares.",
    journeyText: "El agua se entibia bajo la luz suave del sol.",
  },
  {
    id: "vapor-rises",
    order: 2,
    label: "Vapor sube",
    emoji: "💨",
    description: "El agua tibia se vuelve vapor liviano y sube hacia el cielo.",
    journeyText: "Gotitas invisibles flotan despacio hacia lo alto.",
  },
  {
    id: "cloud-rain",
    order: 3,
    label: "Nube y lluvia",
    emoji: "🌧️",
    description: "El vapor se junta en nubes suaves y cae como lluvia fresca.",
    journeyText: "Las nubes regalan gotitas de lluvia a las plantas.",
  },
  {
    id: "river-sea",
    order: 4,
    label: "Río y mar",
    emoji: "🌊",
    description: "La lluvia corre por los ríos y regresa al mar para empezar otra vez.",
    journeyText: "El agua viaja por el río y vuelve a abrazar el mar.",
  },
];

const WATER_CYCLE_SCRAMBLED_IDS: readonly string[] = [
  "cloud-rain",
  "sun-warms",
  "river-sea",
  "vapor-rises",
];

export function getScrambledWaterCycleStages(): readonly WaterCycleStage[] {
  return WATER_CYCLE_SCRAMBLED_IDS.map((id) =>
    WATER_CYCLE_STAGES.find((stage) => stage.id === id),
  ).filter((stage): stage is WaterCycleStage => stage !== undefined);
}

export function isNextWaterCycleStage(placedCount: number, stageId: string): boolean {
  const expected = WATER_CYCLE_STAGES.find((stage) => stage.order === placedCount + 1);
  return expected !== undefined && expected.id === stageId;
}

// ---------------------------------------------------------------------------
// 5. Partes de la flor y el árbol
// ---------------------------------------------------------------------------

export interface BotanicalPart {
  id: string;
  label: string;
  emoji: string;
  clue: string;
  fact: string;
  plantType: "tree" | "flower";
}

export const BOTANICAL_PARTS: readonly BotanicalPart[] = [
  {
    id: "roots",
    label: "Raíces",
    emoji: "🌱",
    clue: "Viven bajo la tierra y beben agua fresca para alimentar la planta.",
    fact: "Las raíces sostienen con firmeza al árbol y absorben agua del suelo.",
    plantType: "tree",
  },
  {
    id: "trunk",
    label: "Tronco",
    emoji: "🪵",
    clue: "Es el tallo fuerte de madera que sostiene al árbol bien erguido.",
    fact: "El tronco lleva el agua desde las raíces hasta lo más alto.",
    plantType: "tree",
  },
  {
    id: "branches",
    label: "Ramas",
    emoji: "🌿",
    clue: "Salen del tronco como brazos abiertos donde descansan los pajaritos.",
    fact: "Las ramas extienden las hojas para que reciban la luz del sol.",
    plantType: "tree",
  },
  {
    id: "leaves",
    label: "Hojas",
    emoji: "🍃",
    clue: "Son verdes, reciben el sol y ayudan al árbol a respirar.",
    fact: "Las hojas transforman la luz del sol en alimento para la planta.",
    plantType: "tree",
  },
  {
    id: "crown",
    label: "Copa",
    emoji: "🌳",
    clue: "Es la parte alta y frondosa del árbol que regala sombra fresca.",
    fact: "La copa reúne ramas y hojas formando un techo verde.",
    plantType: "tree",
  },
  {
    id: "petals",
    label: "Pétalos",
    emoji: "🌸",
    clue: "Son las hojitas de colores suaves que adornan la flor y llaman a las abejas.",
    fact: "Los pétalos protegen el centro de la flor con colores y aromas dulces.",
    plantType: "flower",
  },
];

export function isCorrectBotanicalPart(targetId: string, chosenId: string): boolean {
  return (
    BOTANICAL_PARTS.some((part) => part.id === targetId) && targetId === chosenId
  );
}

export function getBotanicalPartById(id: string): BotanicalPart | undefined {
  return BOTANICAL_PARTS.find((part) => part.id === id);
}
