/**
 * Pure domain datasets and helpers for 6 Montessori Cosmic Education activities:
 * 1. El sistema solar (Astronomy)
 * 2. Las fases de la luna (Lunar cycle)
 * 3. ¿Cómo come una planta? (Photosynthesis for ages 3-6)
 * 4. Metamorfosis: rana y mariposa (Biology life cycles)
 * 5. Pelo, plumas o escamas (Montessori zoology)
 * 6. Tesoros de la Tierra (Earth science)
 */

export interface CosmicBody {
  id: string;
  label: string;
  emoji: string;
  clue: string;
  fact: string;
}

export const SOLAR_SYSTEM_BODIES: readonly CosmicBody[] = [
  {
    id: "sun",
    label: "El Sol",
    emoji: "☀️",
    clue: "Es la estrella tibia que nos da luz y calor cada día",
    fact: "El Sol es nuestra estrella y abraza con su luz a todos los planetas.",
  },
  {
    id: "earth",
    label: "La Tierra",
    emoji: "🌍",
    clue: "Es nuestro hogar azul y verde lleno de agua y plantas",
    fact: "La Tierra es el planeta donde vivimos con árboles, océanos y animales.",
  },
  {
    id: "moon",
    label: "La Luna",
    emoji: "🌙",
    clue: "Viaja alrededor de la Tierra y brilla suave en la noche",
    fact: "La Luna gira despacito alrededor de nuestro planeta.",
  },
  {
    id: "saturn",
    label: "Saturno",
    emoji: "🪐",
    clue: "Es un planeta gigante rodeado de hermosos anillos",
    fact: "Saturno tiene anillos hechos de hielo y piedritas espaciales.",
  },
  {
    id: "stars",
    label: "Las estrellas",
    emoji: "⭐",
    clue: "Son soles muy lejanos que iluminan el cielo nocturno",
    fact: "Las estrellas están lejísimos y brillan con luz propia.",
  },
];

export interface MoonPhaseStep {
  id: "new" | "waxing" | "full" | "waning";
  order: number;
  label: string;
  emoji: string;
  description: string;
}

export const MOON_PHASES: readonly MoonPhaseStep[] = [
  { id: "new", order: 1, label: "Luna nueva", emoji: "🌑", description: "La luna descansa oscura en el cielo." },
  { id: "waxing", order: 2, label: "Cuarto creciente", emoji: "🌓", description: "Empieza a iluminarse poco a poco." },
  { id: "full", order: 3, label: "Luna llena", emoji: "🌕", description: "Se ve redonda y brillante toda la noche." },
  { id: "waning", order: 4, label: "Cuarto menguante", emoji: "🌗", description: "Vuelve a hacerse pequeña con calma." },
];

export interface PhotosynthesisIngredient {
  id: "sun" | "water" | "air";
  label: string;
  emoji: string;
  explanation: string;
}

export const PHOTOSYNTHESIS_INGREDIENTS: readonly PhotosynthesisIngredient[] = [
  {
    id: "water",
    label: "Agua fresca",
    emoji: "💧",
    explanation: "Las raíces beben agua de la tierra y la suben por el tallo.",
  },
  {
    id: "sun",
    label: "Luz del sol",
    emoji: "☀️",
    explanation: "Las hojas verdes atrapan la luz tibia del sol.",
  },
  {
    id: "air",
    label: "Aire limpio",
    emoji: "🌬️",
    explanation: "Con aire, agua y sol, la planta prepara su propio alimento y nos regala oxígeno.",
  },
];

export interface MetamorphosisTrack {
  id: "butterfly" | "frog";
  title: string;
  steps: readonly { id: string; order: number; label: string; emoji: string; note: string }[];
}

export const METAMORPHOSIS_TRACKS: readonly MetamorphosisTrack[] = [
  {
    id: "butterfly",
    title: "Metamorfosis de la mariposa",
    steps: [
      { id: "b1", order: 1, label: "Huevito en la hoja", emoji: "🥚", note: "Todo empieza con un huevito diminuto." },
      { id: "b2", order: 2, label: "Oruga hambrienta", emoji: "🐛", note: "Nace la oruga y come hojas verdes." },
      { id: "b3", order: 3, label: "Crisálida tranquila", emoji: "🫘", note: "Descansa envuelta mientras cambia por dentro." },
      { id: "b4", order: 4, label: "Mariposa libre", emoji: "🦋", note: "Abre sus alas de colores y vuela suave." },
    ],
  },
  {
    id: "frog",
    title: "Metamorfosis de la rana",
    steps: [
      { id: "f1", order: 1, label: "Huevitos en el agua", emoji: "🫧", note: "Pequeños huevitos flotan en el estanque." },
      { id: "f2", order: 2, label: "Renacuajo nadador", emoji: "🐟", note: "Nace un renacuajo con colita para nadar." },
      { id: "f3", order: 3, label: "Ranita con patitas", emoji: "🦎", note: "Le crecen patitas y empieza a asomarse afuera." },
      { id: "f4", order: 4, label: "Rana saltarina", emoji: "🐸", note: "Ya es una rana que vive en el agua y la tierra." },
    ],
  },
];

export type CoveringKind = "fur" | "feathers" | "scales";

export interface AnimalCoveringItem {
  id: string;
  label: string;
  emoji: string;
  covering: CoveringKind;
}

export const ANIMAL_COVERINGS: readonly AnimalCoveringItem[] = [
  { id: "cat", label: "Gatito", emoji: "🐱", covering: "fur" },
  { id: "bird", label: "Pajarito", emoji: "🐦", covering: "feathers" },
  { id: "fish", label: "Pez", emoji: "🐟", covering: "scales" },
  { id: "rabbit", label: "Conejo", emoji: "🐇", covering: "fur" },
  { id: "owl", label: "Búho", emoji: "🦉", covering: "feathers" },
  { id: "snake", label: "Serpiente", emoji: "🐍", covering: "scales" },
  { id: "dog", label: "Perrito", emoji: "🐶", covering: "fur" },
  { id: "duck", label: "Pato", emoji: "🦆", covering: "feathers" },
  { id: "lizard", label: "Lagartija", emoji: "🦎", covering: "scales" },
];

export type EarthSphereId = "rocks" | "water" | "air" | "life";

export interface EarthSphere {
  id: EarthSphereId;
  label: string;
  emoji: string;
  tint: string;
}

export interface EarthTreasure {
  id: string;
  label: string;
  emoji: string;
  sphereId: EarthSphereId;
}

export const EARTH_SPHERES: readonly EarthSphere[] = [
  { id: "rocks", label: "Rocas y montañas", emoji: "⛰️", tint: "#F6EFE2" },
  { id: "water", label: "Ríos y océanos", emoji: "🌊", tint: "#E7F1F6" },
  { id: "air", label: "Cielo y viento", emoji: "☁️", tint: "#FCF2DA" },
  { id: "life", label: "Bosques y vida", emoji: "🌳", tint: "#EAF3EC" },
];

export const EARTH_TREASURES: readonly EarthTreasure[] = [
  { id: "volcano", label: "Montaña", emoji: "🏔️", sphereId: "rocks" },
  { id: "wave", label: "Ola del mar", emoji: "🌊", sphereId: "water" },
  { id: "cloud", label: "Nube blanca", emoji: "☁️", sphereId: "air" },
  { id: "tree", label: "Árbol grande", emoji: "🌳", sphereId: "life" },
  { id: "stone", label: "Piedra lisa", emoji: "🪨", sphereId: "rocks" },
  { id: "drop", label: "Gota de río", emoji: "💧", sphereId: "water" },
  { id: "breeze", label: "Brisa suave", emoji: "🌬️", sphereId: "air" },
  { id: "flower", label: "Flor silvestre", emoji: "🌸", sphereId: "life" },
];

export function isCorrectCovering(animalId: string, covering: CoveringKind): boolean {
  const found = ANIMAL_COVERINGS.find((a) => a.id === animalId);
  return found !== undefined && found.covering === covering;
}

export function isCorrectEarthSphere(treasureId: string, sphereId: EarthSphereId): boolean {
  const found = EARTH_TREASURES.find((t) => t.id === treasureId);
  return found !== undefined && found.sphereId === sphereId;
}
