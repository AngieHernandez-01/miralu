/**
 * Pure domain datasets and validation helpers for Phase 3 Montessori activities
 * (Practical Life, Art & Socio-Emotional):
 * 1. Vestirse según el clima (Weather dressing autonomy)
 * 2. Cuidar nuestra planta (Daily botanical care sequence)
 * 3. Mosaicos de madera (Spatial wooden tile art)
 * 4. Rincón de emociones (Gentle emotion recognition & comforting response)
 */

/* -------------------------------------------------------------------------- */
/* 1. Vestirse según el clima                                                 */
/* -------------------------------------------------------------------------- */

export type WeatherId = "sol" | "lluvia" | "frio";

export interface WeatherClothingItem {
  id: string;
  label: string;
  emoji: string;
  weatherId: WeatherId;
}

export interface WeatherScenario {
  id: WeatherId;
  label: string;
  emoji: string;
  prompt: string;
  tint: string;
  requiredIds: readonly string[];
  affirmation: string;
}

export const WEATHER_CLOTHING_ITEMS: readonly WeatherClothingItem[] = [
  { id: "sombrero", label: "Sombrero de sol", emoji: "👒", weatherId: "sol" },
  { id: "camiseta", label: "Camiseta fresca", emoji: "👕", weatherId: "sol" },
  { id: "botas", label: "Botas de lluvia", emoji: "🥾", weatherId: "lluvia" },
  { id: "paraguas", label: "Paraguas", emoji: "☂️", weatherId: "lluvia" },
  { id: "abrigo", label: "Abrigo tibio", emoji: "🧥", weatherId: "frio" },
  { id: "bufanda", label: "Bufanda suave", emoji: "🧣", weatherId: "frio" },
];

export const WEATHER_SCENARIOS: readonly WeatherScenario[] = [
  {
    id: "sol",
    label: "Día soleado",
    emoji: "☀️",
    prompt: "Hace sol tibio en el jardín. Elige dos prendas para salir cómodo.",
    tint: "#FCF2DA",
    requiredIds: ["sombrero", "camiseta"],
    affirmation: "¡Listo para el sol! El sombrero cuida tu cabeza y la camiseta te mantiene fresco.",
  },
  {
    id: "lluvia",
    label: "Día de lluvia",
    emoji: "🌧️",
    prompt: "Caen gotitas suaves del cielo. Elige dos cosas para mantenerte seco.",
    tint: "#E7F1F6",
    requiredIds: ["botas", "paraguas"],
    affirmation: "¡Muy bien! Con botas y paraguas puedes caminar tranquilo bajo la lluvia.",
  },
  {
    id: "frio",
    label: "Día frío",
    emoji: "❄️",
    prompt: "Sopla viento fresco afuera. Elige dos prendas para abrigarte bien.",
    tint: "#FBECE5",
    requiredIds: ["abrigo", "bufanda"],
    affirmation: "¡Qué abrigado! El abrigo y la bufanda guardan el calorcito del cuerpo.",
  },
];

export function isClothingForWeather(clothingId: string, weatherId: WeatherId): boolean {
  const item = WEATHER_CLOTHING_ITEMS.find((entry) => entry.id === clothingId);
  return item !== undefined && item.weatherId === weatherId;
}

export function isWeatherOutfitComplete(
  weatherId: WeatherId,
  selectedIds: readonly string[],
): boolean {
  const scenario = WEATHER_SCENARIOS.find((entry) => entry.id === weatherId);
  if (!scenario) return false;
  return scenario.requiredIds.every((requiredId) => selectedIds.includes(requiredId));
}

/* -------------------------------------------------------------------------- */
/* 2. Cuidar nuestra planta                                                   */
/* -------------------------------------------------------------------------- */

export interface PlantCareStep {
  id: string;
  order: number;
  label: string;
  emoji: string;
  tip: string;
}

export const PLANT_CARE_STEPS: readonly PlantCareStep[] = [
  {
    id: "observar-tierra",
    order: 1,
    label: "Observar la tierra",
    emoji: "🪴",
    tip: "Tocamos la tierra despacito para sentir si necesita agua.",
  },
  {
    id: "regar-agua",
    order: 2,
    label: "Regar con poquita agua",
    emoji: "💧",
    tip: "Vertemos un chorrito suave cerca de la raíz, sin encharcar.",
  },
  {
    id: "luz-suave",
    order: 3,
    label: "Acercar a la luz suave",
    emoji: "☀️",
    tip: "Dejamos la maceta donde reciba claridad tibia de la ventana.",
  },
  {
    id: "limpiar-hojas",
    order: 4,
    label: "Limpiar las hojitas",
    emoji: "🍃",
    tip: "Pasamos un pañito suave para que cada hoja respire contenta.",
  },
];

export const PLANT_CARE_TRAY_ORDER: readonly string[] = [
  "luz-suave",
  "observar-tierra",
  "limpiar-hojas",
  "regar-agua",
];

export function getNextExpectedPlantCareStep(
  placedIds: readonly string[],
): PlantCareStep | undefined {
  const nextOrder = placedIds.length + 1;
  return PLANT_CARE_STEPS.find((step) => step.order === nextOrder);
}

export function isNextPlantCareStep(
  placedIds: readonly string[],
  candidateId: string,
): boolean {
  if (placedIds.includes(candidateId)) return false;
  const expected = getNextExpectedPlantCareStep(placedIds);
  return expected !== undefined && expected.id === candidateId;
}

export function isPlantCareComplete(placedIds: readonly string[]): boolean {
  return (
    placedIds.length === PLANT_CARE_STEPS.length &&
    PLANT_CARE_STEPS.every((step, idx) => placedIds[idx] === step.id)
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Mosaicos de madera                                                      */
/* -------------------------------------------------------------------------- */

export type MosaicColorId = "terracotta" | "sage" | "honey" | "sky";

export interface MosaicColorTile {
  id: MosaicColorId;
  label: string;
  hex: string;
}

export const MOSAIC_PALETTE: readonly MosaicColorTile[] = [
  { id: "terracotta", label: "Terracota", hex: "#DF7A57" },
  { id: "sage", label: "Salvia", hex: "#6B9080" },
  { id: "honey", label: "Miel", hex: "#E9C46A" },
  { id: "sky", label: "Cielo", hex: "#8FB8CA" },
];

export type MosaicLevelId = "facil" | "medio" | "avanzado";

export interface MosaicPattern {
  id: string;
  level: MosaicLevelId;
  levelLabel: string;
  title: string;
  size: 2 | 3;
  cells: readonly MosaicColorId[];
}

export const MOSAIC_PATTERNS: readonly MosaicPattern[] = [
  {
    id: "jardin-suave",
    level: "facil",
    levelLabel: "Fácil · 2×2",
    title: "Jardín de madera",
    size: 2,
    cells: ["terracotta", "honey", "sage", "sky"],
  },
  {
    id: "flor-bosque",
    level: "medio",
    levelLabel: "Medio · 3×3",
    title: "Flor del bosque",
    size: 3,
    cells: ["sky", "sage", "sky", "sage", "honey", "sage", "sky", "sage", "sky"],
  },
  {
    id: "tapiz-calido",
    level: "avanzado",
    levelLabel: "Avanzado · 3×3",
    title: "Tapiz cálido",
    size: 3,
    cells: [
      "terracotta",
      "honey",
      "terracotta",
      "sky",
      "sage",
      "sky",
      "terracotta",
      "honey",
      "terracotta",
    ],
  },
];

export function createEmptyMosaicGrid(size: 2 | 3): readonly (MosaicColorId | null)[] {
  return Array.from({ length: size * size }, () => null);
}

export function paintMosaicCell(
  grid: readonly (MosaicColorId | null)[],
  index: number,
  color: MosaicColorId,
): readonly (MosaicColorId | null)[] {
  if (index < 0 || index >= grid.length) return grid;
  return grid.map((cell, i) => (i === index ? color : cell));
}

export function countMatchingMosaicCells(
  grid: readonly (MosaicColorId | null)[],
  target: readonly MosaicColorId[],
): number {
  const len = Math.min(grid.length, target.length);
  let matched = 0;
  for (let i = 0; i < len; i += 1) {
    if (grid[i] === target[i]) matched += 1;
  }
  return matched;
}

export function isMosaicPatternComplete(
  grid: readonly (MosaicColorId | null)[],
  target: readonly MosaicColorId[],
): boolean {
  return grid.length === target.length && countMatchingMosaicCells(grid, target) === target.length;
}

export function getMosaicColorHex(colorId: MosaicColorId): string {
  const found = MOSAIC_PALETTE.find((tile) => tile.id === colorId);
  return found ? found.hex : "#E5EFEA";
}

/* -------------------------------------------------------------------------- */
/* 4. Rincón de emociones                                                     */
/* -------------------------------------------------------------------------- */

export type EmotionId = "alegria" | "tristeza" | "enojo" | "miedo" | "calma";

export interface EmotionCard {
  id: EmotionId;
  label: string;
  emoji: string;
  tint: string;
}

export interface ComfortOption {
  id: string;
  label: string;
  emoji: string;
  helpful: boolean;
  response: string;
}

export interface EmotionScenario {
  id: string;
  character: string;
  emoji: string;
  situation: string;
  emotionId: EmotionId;
  emotionChoices: readonly EmotionId[];
  comfortOptions: readonly ComfortOption[];
  affirmation: string;
}

export const EMOTION_CARDS: readonly EmotionCard[] = [
  { id: "alegria", label: "Alegría", emoji: "😊", tint: "#FCF2DA" },
  { id: "tristeza", label: "Tristeza", emoji: "😢", tint: "#E7F1F6" },
  { id: "enojo", label: "Enojo", emoji: "😠", tint: "#FBECE5" },
  { id: "miedo", label: "Miedo", emoji: "😟", tint: "#EFEBF7" },
  { id: "calma", label: "Calma", emoji: "😌", tint: "#EAF3EC" },
];

export const EMOTION_SCENARIOS: readonly EmotionScenario[] = [
  {
    id: "torre-madera",
    character: "Mateo",
    emoji: "🧱",
    situation: "Mateo terminó su torre de madera y sonríe mientras la mira.",
    emotionId: "alegria",
    emotionChoices: ["alegria", "tristeza", "miedo"],
    comfortOptions: [
      {
        id: "compartir-sonrisa",
        label: "Sonreír juntos y celebrar con calma",
        emoji: "🤗",
        helpful: true,
        response: "Compartir la alegría hace que ese momento se sienta todavía más bonito.",
      },
      {
        id: "esconder-torre",
        label: "Guardar todo sin mirar su trabajo",
        emoji: "📦",
        helpful: false,
        response: "Mejor celebremos un momento lo que Mateo construyó con tanto cuidado.",
      },
    ],
    affirmation: "La alegría se disfruta mucho cuando la compartimos con cariño.",
  },
  {
    id: "piedrita-perdida",
    character: "Sofía",
    emoji: "🪨",
    situation: "Sofía perdió su piedrita favorita en el parque y le caen lagrimitas.",
    emotionId: "tristeza",
    emotionChoices: ["calma", "tristeza", "alegria"],
    comfortOptions: [
      {
        id: "abrazo-suave",
        label: "Dar un abrazo suave y acompañarla",
        emoji: "💛",
        helpful: true,
        response: "Un abrazo tranquilo le recuerda a Sofía que no está sola.",
      },
      {
        id: "ignorar-llanto",
        label: "Decirle que no pasa nada y seguir caminando",
        emoji: "🚶",
        helpful: false,
        response: "Cuando alguien está triste, escuchar y acompañar ayuda mucho más.",
      },
    ],
    affirmation: "Está bien sentir tristeza; un abrazo suave reconforta el corazón.",
  },
  {
    id: "cordon-enredado",
    character: "Leo",
    emoji: "👟",
    situation: "A Leo se le enredó el cordón del zapato y siente calor en las mejillas.",
    emotionId: "enojo",
    emotionChoices: ["enojo", "calma", "alegria"],
    comfortOptions: [
      {
        id: "respirar-despacito",
        label: "Respirar despacito y pedir ayuda",
        emoji: "🌬️",
        helpful: true,
        response: "Respirar profundo calma el cuerpo y deja espacio para intentarlo otra vez.",
      },
      {
        id: "lanzar-zapato",
        label: "Lanzar el zapato lejos",
        emoji: "💨",
        helpful: false,
        response: "Lanzar cosas puede lastimar; respirar suave ayuda a soltar el enojo.",
      },
    ],
    affirmation: "Respirar despacito ayuda a que el enojo pase sin lastimar a nadie.",
  },
  {
    id: "trueno-ventana",
    character: "Clara",
    emoji: "🌩️",
    situation: "Clara escuchó un trueno fuerte afuera y se abrazó a su cobija.",
    emotionId: "miedo",
    emotionChoices: ["alegria", "miedo", "enojo"],
    comfortOptions: [
      {
        id: "luz-tibia",
        label: "Acompañarla con voz tibia y una luz suave",
        emoji: "🕯️",
        helpful: true,
        response: "Una voz tranquila y compañía segura ayudan a que el miedo se haga pequeñito.",
      },
      {
        id: "hacer-ruido",
        label: "Hacer más ruido fuerte para tapar el trueno",
        emoji: "🥁",
        helpful: false,
        response: "Los sonidos fuertes pueden asustar más; una voz suave da seguridad.",
      },
    ],
    affirmation: "Cuando sentimos miedo, pedir compañía y escuchar una voz calma nos protege.",
  },
  {
    id: "lluvia-cuento",
    character: "Noa",
    emoji: "📖",
    situation: "Noa escucha la lluvia suave en la ventana mientras hojea su cuento favorito.",
    emotionId: "calma",
    emotionChoices: ["enojo", "miedo", "calma"],
    comfortOptions: [
      {
        id: "disfrutar-silencio",
        label: "Respirar suave y disfrutar el cuento",
        emoji: "🌿",
        helpful: true,
        response: "Cuidar estos momentos tranquilos ayuda a que el cuerpo descanse feliz.",
      },
      {
        id: "correr-fuerte",
        label: "Saltar y hacer mucho bullicio al lado",
        emoji: "🏃",
        helpful: false,
        response: "Cuando alguien disfruta la calma, respetar su espacio es muy amable.",
      },
    ],
    affirmation: "La calma es un refugio tibio al que podemos volver cada día.",
  },
];

export function isCorrectEmotionForScenario(
  scenarioId: string,
  emotionId: EmotionId,
): boolean {
  const scenario = EMOTION_SCENARIOS.find((entry) => entry.id === scenarioId);
  return scenario !== undefined && scenario.emotionId === emotionId;
}

export function isHelpfulComfortAction(scenarioId: string, actionId: string): boolean {
  const scenario = EMOTION_SCENARIOS.find((entry) => entry.id === scenarioId);
  if (!scenario) return false;
  const action = scenario.comfortOptions.find((entry) => entry.id === actionId);
  return action !== undefined && action.helpful;
}
