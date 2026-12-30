/**
 * Pure domain 3-level progressive datasets (Fácil, Medio, Avanzado) and helpers
 * for Batch 2 of Montessori activities:
 * 1. Tierra, agua o aire (LandWaterAirGame)
 * 2. Las cuatro estaciones (SeasonsWheelGame)
 * 3. Pelo, plumas o escamas (AnimalCoveringsGame)
 * 4. Tesoros de la Tierra (EarthTreasuresGame)
 * 5. Nuestro cuerpo (HumanBodyGame)
 * 6. Los cinco sentidos (FiveSensesGame)
 */

export type Batch2LevelId = "easy" | "medium" | "advanced";
export type Batch2LevelLabel = "Fácil" | "Medio" | "Avanzado";

export interface Batch2LevelMeta {
  index: number;
  id: Batch2LevelId;
  label: Batch2LevelLabel;
  subtitle: string;
}

/* -------------------------------------------------------------------------- */
/* 1. LandWaterAirGame                                                        */
/* -------------------------------------------------------------------------- */

export type Batch2HabitatKind = "land" | "water" | "air";

export interface ProgressiveHabitatItem {
  id: string;
  label: string;
  emoji: string;
  habitat: Batch2HabitatKind;
  note: string;
}

export interface LandWaterAirLevel extends Batch2LevelMeta {
  items: readonly ProgressiveHabitatItem[];
}

const LAND_WATER_AIR_BASE: readonly ProgressiveHabitatItem[] = [
  {
    id: "rabbit",
    label: "Conejo",
    emoji: "🐇",
    habitat: "land",
    note: "El conejo salta sobre la hierba y vive en la tierra.",
  },
  {
    id: "fish",
    label: "Pez",
    emoji: "🐟",
    habitat: "water",
    note: "El pez respira y nada tranquilo bajo el agua.",
  },
  {
    id: "butterfly",
    label: "Mariposa",
    emoji: "🦋",
    habitat: "air",
    note: "La mariposa abre sus alas y vuela suave por el aire.",
  },
  {
    id: "snail",
    label: "Caracol",
    emoji: "🐌",
    habitat: "land",
    note: "El caracol camina muy despacito sobre la tierra húmeda.",
  },
  {
    id: "whale",
    label: "Ballena",
    emoji: "🐋",
    habitat: "water",
    note: "La ballena recorre las aguas profundas del mar.",
  },
  {
    id: "bird",
    label: "Pajarito",
    emoji: "🐦",
    habitat: "air",
    note: "El pajarito extiende sus alas y cruza el aire.",
  },
  {
    id: "turtle",
    label: "Tortuga",
    emoji: "🐢",
    habitat: "land",
    note: "La tortuga avanza con calma sobre la tierra firme.",
  },
  {
    id: "boat",
    label: "Barco",
    emoji: "⛵",
    habitat: "water",
    note: "El barco navega impulsado por el viento sobre el agua.",
  },
  {
    id: "balloon",
    label: "Globo",
    emoji: "🎈",
    habitat: "air",
    note: "El globo se eleva ligero y flota en el aire.",
  },
];

const LAND_WATER_AIR_ADVANCED: readonly ProgressiveHabitatItem[] = [
  {
    id: "glider",
    label: "Planeador",
    emoji: "🪂",
    habitat: "air",
    note: "El planeador se desliza en silencio aprovechando las corrientes del aire.",
  },
  {
    id: "submarine",
    label: "Submarino",
    emoji: "🛥️",
    habitat: "water",
    note: "El submarino se sumerge con calma para explorar el fondo del agua.",
  },
  {
    id: "camel",
    label: "Camello",
    emoji: "🐪",
    habitat: "land",
    note: "El camello camina largas distancias sobre las arenas de la tierra.",
  },
  {
    id: "penguin",
    label: "Pingüino",
    emoji: "🐧",
    habitat: "water",
    note: "El pingüino usa sus alas como aletas para nadar veloz en el agua fría.",
  },
  {
    id: "eagle",
    label: "Águila",
    emoji: "🦅",
    habitat: "air",
    note: "El águila planea muy alto por el aire mirando los valles.",
  },
  {
    id: "kayak",
    label: "Kayak",
    emoji: "🛶",
    habitat: "water",
    note: "El kayak se desliza suave con el remo sobre el agua del río o lago.",
  },
  {
    id: "fox-land",
    label: "Zorro",
    emoji: "🦊",
    habitat: "land",
    note: "El zorro recorre los senderos del bosque sobre la tierra.",
  },
  {
    id: "whale-adv",
    label: "Ballena",
    emoji: "🐋",
    habitat: "water",
    note: "La ballena navega serena por los grandes océanos de agua.",
  },
  {
    id: "butterfly-adv",
    label: "Mariposa",
    emoji: "🦋",
    habitat: "air",
    note: "La mariposa danza ligera por el aire buscando flores.",
  },
  {
    id: "turtle-adv",
    label: "Tortuga",
    emoji: "🐢",
    habitat: "land",
    note: "La tortuga pasea paso a paso por la tierra del jardín.",
  },
  {
    id: "balloon-adv",
    label: "Globo",
    emoji: "🎈",
    habitat: "air",
    note: "El globo asciende suave flotando en el aire.",
  },
  {
    id: "snail-adv",
    label: "Caracol",
    emoji: "🐌",
    habitat: "land",
    note: "El caracol deja su caminito brillante sobre la tierra.",
  },
];

export const LAND_WATER_AIR_LEVELS: readonly LandWaterAirLevel[] = [
  {
    index: 0,
    id: "easy",
    label: "Fácil",
    subtitle: "6 tarjetas para explorar tierra, agua y aire",
    items: LAND_WATER_AIR_BASE.slice(0, 6),
  },
  {
    index: 1,
    id: "medium",
    label: "Medio",
    subtitle: "9 tarjetas de animales y vehículos",
    items: LAND_WATER_AIR_BASE,
  },
  {
    index: 2,
    id: "advanced",
    label: "Avanzado",
    subtitle: "12 tarjetas con planeador, submarino, camello, pingüino, águila y kayak",
    items: LAND_WATER_AIR_ADVANCED,
  },
];

export function getLandWaterAirLevel(index: number): LandWaterAirLevel {
  return LAND_WATER_AIR_LEVELS[index] ?? LAND_WATER_AIR_LEVELS[0];
}

export function isCorrectProgressiveHabitatChoice(
  item: ProgressiveHabitatItem,
  habitat: Batch2HabitatKind,
): boolean {
  return item.habitat === habitat;
}

/* -------------------------------------------------------------------------- */
/* 2. SeasonsWheelGame                                                        */
/* -------------------------------------------------------------------------- */

export type Batch2SeasonId = "spring" | "summer" | "autumn" | "winter";

export interface Batch2SeasonDefinition {
  id: Batch2SeasonId;
  label: string;
  emoji: string;
  tint: string;
  description: string;
}

export interface ProgressiveSeasonElement {
  id: string;
  label: string;
  emoji: string;
  seasonId: Batch2SeasonId;
  clue: string;
  note: string;
}

export interface SeasonsWheelLevel extends Batch2LevelMeta {
  items: readonly ProgressiveSeasonElement[];
}

export const BATCH2_SEASONS_LIST: readonly Batch2SeasonDefinition[] = [
  {
    id: "spring",
    label: "Primavera",
    emoji: "🌸",
    tint: "#EAF3EC",
    description: "Brotan las flores y nacen hojas nuevas",
  },
  {
    id: "summer",
    label: "Verano",
    emoji: "☀️",
    tint: "#FCF2DA",
    description: "Días largos, sol tibio y frutas dulces",
  },
  {
    id: "autumn",
    label: "Otoño",
    emoji: "🍂",
    tint: "#FBECE5",
    description: "Las hojas cambian a tonos dorados y caen",
  },
  {
    id: "winter",
    label: "Invierno",
    emoji: "🧣",
    tint: "#E7F1F6",
    description: "Días frescos de lluvia, abrigo y descanso",
  },
];

const SEASONS_EASY_ITEMS: readonly ProgressiveSeasonElement[] = [
  {
    id: "blossom-e",
    label: "Flor en brote",
    emoji: "🌷",
    seasonId: "spring",
    clue: "Abre sus pétalos cuando el jardín despierta",
    note: "En primavera brotan flores llenas de color.",
  },
  {
    id: "watermelon-e",
    label: "Sandía fresca",
    emoji: "🍉",
    seasonId: "summer",
    clue: "Fruta jugosa para los días muy soleados",
    note: "En verano disfrutamos frutas dulces y frescas.",
  },
  {
    id: "leaf-fall-e",
    label: "Hoja dorada",
    emoji: "🍁",
    seasonId: "autumn",
    clue: "Cae despacito de los árboles con el viento",
    note: "En otoño las hojas se pintan de dorado y naranja.",
  },
  {
    id: "scarf-e",
    label: "Bufanda tibia",
    emoji: "🧣",
    seasonId: "winter",
    clue: "Abriga el cuello cuando hace mucho frío",
    note: "En invierno nos abrigamos con bufandas calientitas.",
  },
];

const SEASONS_MEDIUM_ITEMS: readonly ProgressiveSeasonElement[] = [
  {
    id: "blossom-m",
    label: "Flor en brote",
    emoji: "🌷",
    seasonId: "spring",
    clue: "Los jardines se llenan de capullos nuevos",
    note: "En primavera nacen las flores tiernas.",
  },
  {
    id: "butterfly-m",
    label: "Mariposa",
    emoji: "🦋",
    seasonId: "spring",
    clue: "Vuela de flor en flor buscando néctar",
    note: "En primavera regresan las mariposas al jardín.",
  },
  {
    id: "watermelon-m",
    label: "Sandía fresca",
    emoji: "🍉",
    seasonId: "summer",
    clue: "Refresca las tardes tibias bajo el sol",
    note: "En verano el sol madura frutas muy jugosas.",
  },
  {
    id: "sunhat-m",
    label: "Sombrero de sol",
    emoji: "👒",
    seasonId: "summer",
    clue: "Da sombra suave al caminar al aire libre",
    note: "En verano usamos sombrero para cuidarnos del sol.",
  },
  {
    id: "leaf-fall-m",
    label: "Hoja dorada",
    emoji: "🍁",
    seasonId: "autumn",
    clue: "Cubre los caminos como una alfombra crujiente",
    note: "En otoño los árboles sueltan sus hojas secas.",
  },
  {
    id: "acorn-m",
    label: "Bellota",
    emoji: "🌰",
    seasonId: "autumn",
    clue: "Las ardillas la guardan antes del frío",
    note: "En otoño caen bellotas y castañas en el bosque.",
  },
  {
    id: "scarf-m",
    label: "Bufanda tibia",
    emoji: "🧣",
    seasonId: "winter",
    clue: "Tejida de lana para los paseos frescos",
    note: "En invierno la bufanda mantiene el cuello tibio.",
  },
  {
    id: "rain-drop-m",
    label: "Lluvia fría",
    emoji: "🌧️",
    seasonId: "winter",
    clue: "Cae desde nubes grises y riega la tierra dormida",
    note: "En invierno la lluvia y el frío invitan a descansar en casa.",
  },
];

const SEASONS_ADVANCED_ITEMS: readonly ProgressiveSeasonElement[] = [
  {
    id: "blossom-a",
    label: "Capullo de flor",
    emoji: "🌷",
    seasonId: "spring",
    clue: "Pista de naturaleza: los brotes verdes se abren con la brisa tibia",
    note: "En primavera los árboles y flores despiertan con brotes nuevos.",
  },
  {
    id: "nest-a",
    label: "Nido con pajaritos",
    emoji: "🪺",
    seasonId: "spring",
    clue: "Pista de naturaleza: muchas aves construyen su hogar en las ramas",
    note: "En primavera nacen los polluelos en sus nidos.",
  },
  {
    id: "raincoat-a",
    label: "Chaqueta ligera",
    emoji: "🧥",
    seasonId: "spring",
    clue: "Pista de ropa: abriga un poquito en las mañanas frescas con sol",
    note: "En primavera usamos capas ligeras porque la mañana es fresca y la tarde tibia.",
  },
  {
    id: "sunhat-a",
    label: "Sombrero de ala ancha",
    emoji: "👒",
    seasonId: "summer",
    clue: "Pista de ropa: protege la cara cuando el sol brilla alto",
    note: "En verano el sombrero nos cuida en los paseos soleados.",
  },
  {
    id: "sandals-a",
    label: "Sandalias frescas",
    emoji: "🩴",
    seasonId: "summer",
    clue: "Pista de ropa: calzado ligero para caminar en días calurosos",
    note: "En verano llevamos ropa y calzado fresco.",
  },
  {
    id: "watermelon-a",
    label: "Sandía madura",
    emoji: "🍉",
    seasonId: "summer",
    clue: "Pista de naturaleza: fruta dulce y llena de agua para el calor",
    note: "En verano cosechamos frutas jugosas bajo el sol.",
  },
  {
    id: "maple-a",
    label: "Hojas ocres",
    emoji: "🍁",
    seasonId: "autumn",
    clue: "Pista de naturaleza: los bosques cambian de verde a rojo y dorado",
    note: "En otoño las hojas cambian de color y caen suavemente.",
  },
  {
    id: "pumpkin-a",
    label: "Calabaza",
    emoji: "🎃",
    seasonId: "autumn",
    clue: "Pista de naturaleza: fruto grande de la cosecha cuando refresca la tarde",
    note: "En otoño se cosechan calabazas, nueces y bellotas.",
  },
  {
    id: "sweater-a",
    label: "Suéter de algodón",
    emoji: "🧶",
    seasonId: "autumn",
    clue: "Pista de ropa: prenda suave para las tardes con viento fresco",
    note: "En otoño nos ponemos suéter cuando sopla la brisa fresca.",
  },
  {
    id: "mittens-a",
    label: "Guantes de lana",
    emoji: "🧤",
    seasonId: "winter",
    clue: "Pista de ropa: mantienen calentitos los dedos en días helados",
    note: "En invierno los guantes cuidan nuestras manos del frío.",
  },
  {
    id: "coat-a",
    label: "Abrigo grueso y bufanda",
    emoji: "🧣",
    seasonId: "winter",
    clue: "Pista de ropa: nos envuelve antes de salir cuando hace frío",
    note: "En invierno necesitamos abrigo grueso y bufanda tibia.",
  },
  {
    id: "snow-a",
    label: "Copo de nieve y escarcha",
    emoji: "❄️",
    seasonId: "winter",
    clue: "Pista de naturaleza: el agua se congela en cristales delicados",
    note: "En invierno el frío trae escarcha, lluvia helada o nieve.",
  },
];

export const SEASONS_WHEEL_LEVELS: readonly SeasonsWheelLevel[] = [
  {
    index: 0,
    id: "easy",
    label: "Fácil",
    subtitle: "4 tarjetas, una por cada estación",
    items: SEASONS_EASY_ITEMS,
  },
  {
    index: 1,
    id: "medium",
    label: "Medio",
    subtitle: "8 elementos del año",
    items: SEASONS_MEDIUM_ITEMS,
  },
  {
    index: 2,
    id: "advanced",
    label: "Avanzado",
    subtitle: "12 pistas de naturaleza y ropa estacional",
    items: SEASONS_ADVANCED_ITEMS,
  },
];

export function getSeasonsWheelLevel(index: number): SeasonsWheelLevel {
  return SEASONS_WHEEL_LEVELS[index] ?? SEASONS_WHEEL_LEVELS[0];
}

export function isCorrectProgressiveSeasonChoice(
  item: ProgressiveSeasonElement,
  seasonId: Batch2SeasonId,
): boolean {
  return item.seasonId === seasonId;
}

/* -------------------------------------------------------------------------- */
/* 3. AnimalCoveringsGame                                                     */
/* -------------------------------------------------------------------------- */

export type Batch2CoveringKind = "fur" | "feathers" | "scales";

export interface ProgressiveAnimalCoveringItem {
  id: string;
  label: string;
  emoji: string;
  covering: Batch2CoveringKind;
  fact: string;
}

export interface AnimalCoveringsLevel extends Batch2LevelMeta {
  items: readonly ProgressiveAnimalCoveringItem[];
}

const ANIMAL_COVERINGS_ALL: readonly ProgressiveAnimalCoveringItem[] = [
  {
    id: "cat",
    label: "Gatito",
    emoji: "🐱",
    covering: "fur",
    fact: "El pelaje suave del gatito lo mantiene abrigado y limpio.",
  },
  {
    id: "bird",
    label: "Pajarito",
    emoji: "🐦",
    covering: "feathers",
    fact: "Las plumas del pajarito son ligeras y le ayudan a volar.",
  },
  {
    id: "fish",
    label: "Pez",
    emoji: "🐟",
    covering: "scales",
    fact: "Las escamas brillantes del pez lo protegen mientras nada.",
  },
  {
    id: "rabbit",
    label: "Conejo",
    emoji: "🐇",
    covering: "fur",
    fact: "El conejo tiene un pelaje espeso y tibio para descansar en su madriguera.",
  },
  {
    id: "owl",
    label: "Búho",
    emoji: "🦉",
    covering: "feathers",
    fact: "Las plumas suaves del búho le permiten volar casi sin hacer ruido.",
  },
  {
    id: "snake",
    label: "Serpiente",
    emoji: "🐍",
    covering: "scales",
    fact: "Las escamas lisas de la serpiente la ayudan a deslizarse por la tierra.",
  },
  {
    id: "dog",
    label: "Perrito",
    emoji: "🐶",
    covering: "fur",
    fact: "El pelaje del perrito cuida su piel del frío y del sol.",
  },
  {
    id: "duck",
    label: "Pato",
    emoji: "🦆",
    covering: "feathers",
    fact: "Las plumas del pato repelen el agua para mantenerse seco al nadar.",
  },
  {
    id: "lizard",
    label: "Lagartija",
    emoji: "🦎",
    covering: "scales",
    fact: "Las pequeñas escamas de la lagartija guardan el calor del sol.",
  },
  {
    id: "bear",
    label: "Oso",
    emoji: "🐻",
    covering: "fur",
    fact: "El oso tiene un pelaje muy tupido que lo abriga durante el invierno.",
  },
  {
    id: "parrot",
    label: "Loro",
    emoji: "🦜",
    covering: "feathers",
    fact: "Las plumas coloridas del loro lo camuflan entre las hojas y frutas de la selva.",
  },
  {
    id: "crocodile",
    label: "Cocodrilo",
    emoji: "🐊",
    covering: "scales",
    fact: "El cocodrilo tiene escamas fuertes como un escudo natural en el río.",
  },
];

export const ANIMAL_COVERINGS_LEVELS: readonly AnimalCoveringsLevel[] = [
  {
    index: 0,
    id: "easy",
    label: "Fácil",
    subtitle: "6 animales conocidos",
    items: ANIMAL_COVERINGS_ALL.slice(0, 6),
  },
  {
    index: 1,
    id: "medium",
    label: "Medio",
    subtitle: "9 animales de pelo, plumas y escamas",
    items: ANIMAL_COVERINGS_ALL.slice(0, 9),
  },
  {
    index: 2,
    id: "advanced",
    label: "Avanzado",
    subtitle: "12 animales con datos suaves de zoología",
    items: ANIMAL_COVERINGS_ALL,
  },
];

export function getAnimalCoveringsLevel(index: number): AnimalCoveringsLevel {
  return ANIMAL_COVERINGS_LEVELS[index] ?? ANIMAL_COVERINGS_LEVELS[0];
}

export function isCorrectProgressiveCovering(
  item: ProgressiveAnimalCoveringItem,
  covering: Batch2CoveringKind,
): boolean {
  return item.covering === covering;
}

/* -------------------------------------------------------------------------- */
/* 4. EarthTreasuresGame                                                      */
/* -------------------------------------------------------------------------- */

export type Batch2EarthSphereId = "rocks" | "water" | "air" | "life";

export interface Batch2EarthSphere {
  id: Batch2EarthSphereId;
  label: string;
  emoji: string;
  tint: string;
}

export interface ProgressiveEarthTreasure {
  id: string;
  label: string;
  emoji: string;
  sphereId: Batch2EarthSphereId;
  fact: string;
}

export interface EarthTreasuresLevel extends Batch2LevelMeta {
  items: readonly ProgressiveEarthTreasure[];
}

export const BATCH2_EARTH_SPHERES: readonly Batch2EarthSphere[] = [
  { id: "rocks", label: "Rocas y montañas", emoji: "⛰️", tint: "#F6EFE2" },
  { id: "water", label: "Ríos y océanos", emoji: "🌊", tint: "#E7F1F6" },
  { id: "air", label: "Cielo y viento", emoji: "☁️", tint: "#FCF2DA" },
  { id: "life", label: "Bosques y vida", emoji: "🌳", tint: "#EAF3EC" },
];

const EARTH_TREASURES_ALL: readonly ProgressiveEarthTreasure[] = [
  {
    id: "mountain",
    label: "Montaña",
    emoji: "🏔️",
    sphereId: "rocks",
    fact: "Las montañas son gigantes de roca y tierra que se elevan hacia el cielo.",
  },
  {
    id: "wave",
    label: "Ola del mar",
    emoji: "🌊",
    sphereId: "water",
    fact: "El mar guarda inmensas aguas azules donde viven miles de animales.",
  },
  {
    id: "cloud",
    label: "Nube blanca",
    emoji: "☁️",
    sphereId: "air",
    fact: "Las nubes viajan por el aire llevando lluvia a los campos.",
  },
  {
    id: "tree",
    label: "Árbol grande",
    emoji: "🌳",
    sphereId: "life",
    fact: "Los árboles son seres vivos que nos regalan sombra y aire limpio.",
  },
  {
    id: "stone",
    label: "Piedra lisa",
    emoji: "🪨",
    sphereId: "rocks",
    fact: "Las piedras lisas forman parte de la corteza rocosa de nuestra Tierra.",
  },
  {
    id: "drop",
    label: "Gota de río",
    emoji: "💧",
    sphereId: "water",
    fact: "El agua dulce de los ríos calma la sed de plantas y animales.",
  },
  {
    id: "breeze",
    label: "Brisa suave",
    emoji: "🌬️",
    sphereId: "air",
    fact: "La brisa es aire en movimiento que mece las hojas y refresca la piel.",
  },
  {
    id: "flower",
    label: "Flor silvestre",
    emoji: "🌸",
    sphereId: "life",
    fact: "Las flores silvestres llenan de vida los prados y alimentan a las abejas.",
  },
  {
    id: "volcano",
    label: "Volcán",
    emoji: "🌋",
    sphereId: "rocks",
    fact: "El volcán nace en la tierra profunda y moldea nuevas rocas y montañas.",
  },
  {
    id: "iceberg",
    label: "Glaciar de agua",
    emoji: "🧊",
    sphereId: "water",
    fact: "Los glaciares guardan agua congelada muy limpia en las zonas frías.",
  },
  {
    id: "rainbow",
    label: "Arcoíris en el cielo",
    emoji: "🌈",
    sphereId: "air",
    fact: "El arcoíris aparece en el aire cuando la luz del sol atraviesa gotitas de lluvia.",
  },
  {
    id: "bee-life",
    label: "Abeja polinizadora",
    emoji: "🐝",
    sphereId: "life",
    fact: "Las abejas cuidan la vida de los bosques ayudando a nacer nuevas semillas.",
  },
];

export const EARTH_TREASURES_LEVELS: readonly EarthTreasuresLevel[] = [
  {
    index: 0,
    id: "easy",
    label: "Fácil",
    subtitle: "4 tesoros: tierra, agua, aire y vida",
    items: EARTH_TREASURES_ALL.slice(0, 4),
  },
  {
    index: 1,
    id: "medium",
    label: "Medio",
    subtitle: "8 tesoros naturales del planeta",
    items: EARTH_TREASURES_ALL.slice(0, 8),
  },
  {
    index: 2,
    id: "advanced",
    label: "Avanzado",
    subtitle: "12 tesoros entre tierra, agua, aire y vida",
    items: EARTH_TREASURES_ALL,
  },
];

export function getEarthTreasuresLevel(index: number): EarthTreasuresLevel {
  return EARTH_TREASURES_LEVELS[index] ?? EARTH_TREASURES_LEVELS[0];
}

export function isCorrectProgressiveEarthSphere(
  treasure: ProgressiveEarthTreasure,
  sphereId: Batch2EarthSphereId,
): boolean {
  return treasure.sphereId === sphereId;
}

/* -------------------------------------------------------------------------- */
/* 5. HumanBodyGame                                                           */
/* -------------------------------------------------------------------------- */

export interface ProgressiveBodyPartItem {
  id: string;
  label: string;
  emoji: string;
  clue: string;
  fact: string;
}

export interface HumanBodyLevel extends Batch2LevelMeta {
  parts: readonly ProgressiveBodyPartItem[];
}

const HUMAN_BODY_ALL: readonly ProgressiveBodyPartItem[] = [
  {
    id: "eyes",
    label: "Ojos",
    emoji: "👁️",
    clue: "Con ellos miramos los colores y las flores",
    fact: "Los ojos nos ayudan a observar el mundo con calma.",
  },
  {
    id: "ears",
    label: "Oídos",
    emoji: "👂",
    clue: "Con ellos escuchamos la lluvia y la música",
    fact: "Los oídos escuchan sonidos suaves y voces queridas.",
  },
  {
    id: "hands",
    label: "Manos",
    emoji: "✋",
    clue: "Con ellas tocamos, dibujamos y abrazamos",
    fact: "Las manos nos ayudan a explorar, crear y ayudar en casa.",
  },
  {
    id: "nose",
    label: "Nariz",
    emoji: "👃",
    clue: "Con ella olemos la tierra mojada y la comida tibia",
    fact: "La nariz siente aromas dulces y respira aire fresco.",
  },
  {
    id: "heart",
    label: "Corazón",
    emoji: "❤️",
    clue: "Late despacito dentro del pecho todo el día",
    fact: "El corazón envía energía a todo nuestro cuerpo.",
  },
  {
    id: "legs",
    label: "Piernas",
    emoji: "🦵",
    clue: "Con ellas caminamos, saltamos y mantenemos el equilibrio",
    fact: "Las piernas son fuertes y nos llevan a explorar nuevos caminos.",
  },
  {
    id: "mouth",
    label: "Boca",
    emoji: "👄",
    clue: "Con ella sonreímos, cantamos y saboreamos las frutas",
    fact: "La boca nos permite hablar con cariño y disfrutar cada alimento.",
  },
  {
    id: "lungs",
    label: "Pulmones",
    emoji: "🫁",
    clue: "Se llenan de aire fresco cada vez que respiramos profundo",
    fact: "Los pulmones reciben el aire limpio y nos ayudan a sentir calma al respirar.",
  },
  {
    id: "brain",
    label: "Cerebro",
    emoji: "🧠",
    clue: "Vive protegido en la cabeza y nos ayuda a pensar e imaginar",
    fact: "El cerebro guarda recuerdos, aprende cosas nuevas y guía a todo el cuerpo.",
  },
];

export const HUMAN_BODY_LEVELS: readonly HumanBodyLevel[] = [
  {
    index: 0,
    id: "easy",
    label: "Fácil",
    subtitle: "5 partes: ojos, oídos, manos, nariz y corazón",
    parts: HUMAN_BODY_ALL.slice(0, 5),
  },
  {
    index: 1,
    id: "medium",
    label: "Medio",
    subtitle: "7 partes sumando piernas y boca",
    parts: HUMAN_BODY_ALL.slice(0, 7),
  },
  {
    index: 2,
    id: "advanced",
    label: "Avanzado",
    subtitle: "9 partes sumando pulmones y cerebro",
    parts: HUMAN_BODY_ALL,
  },
];

export function getHumanBodyLevel(index: number): HumanBodyLevel {
  return HUMAN_BODY_LEVELS[index] ?? HUMAN_BODY_LEVELS[0];
}

export function isCorrectBodyPartChoice(
  target: ProgressiveBodyPartItem,
  chosenId: string,
): boolean {
  return target.id === chosenId;
}

/* -------------------------------------------------------------------------- */
/* 6. FiveSensesGame                                                          */
/* -------------------------------------------------------------------------- */

export type Batch2SenseId = "sight" | "hearing" | "smell" | "taste" | "touch";

export interface Batch2SenseCard {
  id: Batch2SenseId;
  label: string;
  emoji: string;
}

export interface ProgressiveSenseExperience {
  id: string;
  label: string;
  emoji: string;
  senseId: Batch2SenseId;
  note: string;
}

export interface FiveSensesLevel extends Batch2LevelMeta {
  experiences: readonly ProgressiveSenseExperience[];
}

export const BATCH2_FIVE_SENSES: readonly Batch2SenseCard[] = [
  { id: "sight", label: "Vista", emoji: "👁️" },
  { id: "hearing", label: "Oído", emoji: "👂" },
  { id: "smell", label: "Olfato", emoji: "👃" },
  { id: "taste", label: "Gusto", emoji: "👅" },
  { id: "touch", label: "Tacto", emoji: "✋" },
];

const SENSE_EXPERIENCES_ALL: readonly ProgressiveSenseExperience[] = [
  {
    id: "rainbow",
    label: "Mirar un arcoíris",
    emoji: "🌈",
    senseId: "sight",
    note: "Con la vista descubrimos todos los colores del arcoíris.",
  },
  {
    id: "bell",
    label: "Escuchar una campana",
    emoji: "🔔",
    senseId: "hearing",
    note: "Con el oído escuchamos el sonido claro de la campana.",
  },
  {
    id: "flower-scent",
    label: "Oler una flor fresca",
    emoji: "🌸",
    senseId: "smell",
    note: "Con el olfato disfrutamos el perfume suave de la flor.",
  },
  {
    id: "strawberry-taste",
    label: "Probar una fresa dulce",
    emoji: "🍓",
    senseId: "taste",
    note: "Con el gusto sentimos el sabor dulce de la fresa.",
  },
  {
    id: "leaf-touch",
    label: "Tocar una hoja suave",
    emoji: "🍃",
    senseId: "touch",
    note: "Con el tacto percibimos la textura suave de la hoja.",
  },
  {
    id: "rain-sound",
    label: "Oír la lluvia en la ventana",
    emoji: "🌧️",
    senseId: "hearing",
    note: "Con el oído reconocemos el ritmo tranquilo de las gotas.",
  },
  {
    id: "warm-bread",
    label: "Oler pan recién horneado",
    emoji: "🍞",
    senseId: "smell",
    note: "Con el olfato notamos el aroma tibio del pan en la cocina.",
  },
  {
    id: "soft-blanket",
    label: "Sentir una cobija tibia",
    emoji: "🧶",
    senseId: "touch",
    note: "Con el tacto sentimos lo calientita y mullida que es la cobija.",
  },
  {
    id: "starry-sky",
    label: "Observar la luna y las estrellas",
    emoji: "🌙",
    senseId: "sight",
    note: "Con la vista contemplamos la luz suave del cielo nocturno.",
  },
  {
    id: "lemon-taste",
    label: "Saborear una gota de limón",
    emoji: "🍋",
    senseId: "taste",
    note: "Con el gusto distinguimos el sabor ácido y fresco del limón.",
  },
];

export const FIVE_SENSES_LEVELS: readonly FiveSensesLevel[] = [
  {
    index: 0,
    id: "easy",
    label: "Fácil",
    subtitle: "5 experiencias, una para cada sentido",
    experiences: SENSE_EXPERIENCES_ALL.slice(0, 5),
  },
  {
    index: 1,
    id: "medium",
    label: "Medio",
    subtitle: "8 momentos sensoriales del día",
    experiences: SENSE_EXPERIENCES_ALL.slice(0, 8),
  },
  {
    index: 2,
    id: "advanced",
    label: "Avanzado",
    subtitle: "10 experiencias cotidianas de los cinco sentidos",
    experiences: SENSE_EXPERIENCES_ALL,
  },
];

export function getFiveSensesLevel(index: number): FiveSensesLevel {
  return FIVE_SENSES_LEVELS[index] ?? FIVE_SENSES_LEVELS[0];
}

export function isCorrectProgressiveSenseMatch(
  experience: ProgressiveSenseExperience,
  senseId: Batch2SenseId,
): boolean {
  return experience.senseId === senseId;
}
