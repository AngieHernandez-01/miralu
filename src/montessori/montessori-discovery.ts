/**
 * Pure domain datasets and state helpers for 6 authentic Montessori discovery activities:
 * 1. ¿Flota o se hunde? (Sensory science)
 * 2. Tierra, agua o aire (Montessori geography 3-jar sorting)
 * 3. ¿Vivo o no vivo? (Botany & zoology classification)
 * 4. Sonidos de la naturaleza (Attentive listening)
 * 5. Ponemos la mesa (Montessori practical life placemat)
 * 6. Las cuatro estaciones (Nature & seasons)
 */

export interface FloatSinkItem {
  id: string;
  label: string;
  emoji: string;
  outcome: "float" | "sink";
  reason: string;
}

export const FLOAT_SINK_ITEMS: readonly FloatSinkItem[] = [
  { id: "leaf", label: "Hoja verde", emoji: "🍃", outcome: "float", reason: "La hoja es muy ligera y flota sobre el agua." },
  { id: "stone", label: "Piedra de río", emoji: "🪨", outcome: "sink", reason: "La piedra es pesada y baja despacito al fondo." },
  { id: "wood", label: "Bloque de madera", emoji: "🪵", outcome: "float", reason: "La madera flota suavemente en el agua." },
  { id: "key", label: "Llave de metal", emoji: "🔑", outcome: "sink", reason: "El metal pesa más que el agua y se hunde." },
  { id: "feather", label: "Pluma suave", emoji: "🪶", outcome: "float", reason: "La pluma casi no pesa y descansa arriba." },
  { id: "shell", label: "Caracola marina", emoji: "🐚", outcome: "sink", reason: "La caracola es dura y se posa en el fondo." },
];

export type HabitatKind = "land" | "water" | "air";

export interface HabitatItem {
  id: string;
  label: string;
  emoji: string;
  habitat: HabitatKind;
}

export const LAND_WATER_AIR_ITEMS: readonly HabitatItem[] = [
  { id: "rabbit", label: "Conejo", emoji: "🐇", habitat: "land" },
  { id: "fish", label: "Pez", emoji: "🐟", habitat: "water" },
  { id: "butterfly", label: "Mariposa", emoji: "🦋", habitat: "air" },
  { id: "snail", label: "Caracol", emoji: "🐌", habitat: "land" },
  { id: "whale", label: "Ballena", emoji: "🐋", habitat: "water" },
  { id: "bird", label: "Pajarito", emoji: "🐦", habitat: "air" },
  { id: "turtle", label: "Tortuga", emoji: "🐢", habitat: "land" },
  { id: "boat", label: "Barco", emoji: "⛵", habitat: "water" },
  { id: "balloon", label: "Globo", emoji: "🎈", habitat: "air" },
];

export interface LivingSortItem {
  id: string;
  label: string;
  emoji: string;
  category: "living" | "nonliving";
}

export const LIVING_NONLIVING_ITEMS: readonly LivingSortItem[] = [
  { id: "plant", label: "Planta", emoji: "🌱", category: "living" },
  { id: "stone", label: "Piedra", emoji: "🪨", category: "nonliving" },
  { id: "cat", label: "Gatito", emoji: "🐱", category: "living" },
  { id: "spoon", label: "Cuchara", emoji: "🥄", category: "nonliving" },
  { id: "flower", label: "Flor", emoji: "🌸", category: "living" },
  { id: "book", label: "Libro", emoji: "📖", category: "nonliving" },
  { id: "bee", label: "Abeja", emoji: "🐝", category: "living" },
  { id: "cloud", label: "Nube", emoji: "☁️", category: "nonliving" },
];

export interface NatureSoundItem {
  id: string;
  label: string;
  emoji: string;
  clue: string;
  spokenHint: string;
  /** Gentle Web Audio base frequency (Hz) for calm acoustic cue */
  toneHz: number;
  pattern: "gentle-drops" | "wind-swell" | "bird-chirp" | "wood-chime" | "stream-flow";
}

export const NATURE_SOUND_ITEMS: readonly NatureSoundItem[] = [
  {
    id: "rain",
    label: "Lluvia suave",
    emoji: "🌧️",
    clue: "Gotitas tranquilas cayendo sobre las hojas",
    spokenHint: "Escucha las gotitas suaves de la lluvia.",
    toneHz: 523.25,
    pattern: "gentle-drops",
  },
  {
    id: "wind",
    label: "Viento en el bosque",
    emoji: "🍃",
    clue: "Brisa lenta moviendo las ramas",
    spokenHint: "Escucha el viento suave entre los árboles.",
    toneHz: 293.66,
    pattern: "wind-swell",
  },
  {
    id: "bird",
    label: "Pajarito cantor",
    emoji: "🐦",
    clue: "Dos notas alegres desde una rama alta",
    spokenHint: "Escucha la melodía cortita del pajarito.",
    toneHz: 659.25,
    pattern: "bird-chirp",
  },
  {
    id: "chime",
    label: "Campana de madera",
    emoji: "🔔",
    clue: "Un sonido cálido que vibra despacito",
    spokenHint: "Escucha la campana suave de madera.",
    toneHz: 440,
    pattern: "wood-chime",
  },
  {
    id: "stream",
    label: "Arroyo tranquilo",
    emoji: "💧",
    clue: "Agua clara rodando entre piedras",
    spokenHint: "Escucha el agua tranquila del arroyo.",
    toneHz: 392,
    pattern: "stream-flow",
  },
];

export interface TableItem {
  id: "plate" | "cup" | "spoon" | "fork" | "napkin";
  label: string;
  emoji: string;
  slotHint: string;
}

export const TABLE_SETTING_ITEMS: readonly TableItem[] = [
  { id: "plate", label: "Plato", emoji: "🍽️", slotHint: "En el centro del mantel" },
  { id: "fork", label: "Tenedor", emoji: "🍴", slotHint: "A la izquierda del plato" },
  { id: "spoon", label: "Cuchara", emoji: "🥄", slotHint: "A la derecha del plato" },
  { id: "cup", label: "Vaso", emoji: "🥛", slotHint: "Arriba a la derecha" },
  { id: "napkin", label: "Servilleta", emoji: "🧻", slotHint: "Doblada a la izquierda" },
];

export type SeasonId = "spring" | "summer" | "autumn" | "winter";

export interface SeasonDefinition {
  id: SeasonId;
  label: string;
  emoji: string;
  tint: string;
  description: string;
}

export interface SeasonElement {
  id: string;
  label: string;
  emoji: string;
  seasonId: SeasonId;
}

export const SEASONS_LIST: readonly SeasonDefinition[] = [
  { id: "spring", label: "Primavera", emoji: "🌸", tint: "#EAF3EC", description: "Brotan las flores y nacen hojas nuevas" },
  { id: "summer", label: "Verano", emoji: "☀️", tint: "#FCF2DA", description: "Días largos, sol tibio y frutas dulces" },
  { id: "autumn", label: "Otoño", emoji: "🍂", tint: "#FBECE5", description: "Las hojas cambian a tonos dorados y caen" },
  { id: "winter", label: "Invierno", emoji: "🧣", tint: "#E7F1F6", description: "Días frescos de lluvia, abrigo y descanso" },
];

export const SEASON_ELEMENTS: readonly SeasonElement[] = [
  { id: "blossom", label: "Flor en brote", emoji: "🌷", seasonId: "spring" },
  { id: "butterfly", label: "Mariposa", emoji: "🦋", seasonId: "spring" },
  { id: "watermelon", label: "Sandía fresca", emoji: "🍉", seasonId: "summer" },
  { id: "sunhat", label: "Sombrero de sol", emoji: "👒", seasonId: "summer" },
  { id: "leaf-fall", label: "Hoja dorada", emoji: "🍁", seasonId: "autumn" },
  { id: "acorn", label: "Bellota", emoji: "🌰", seasonId: "autumn" },
  { id: "scarf", label: "Bufanda tibia", emoji: "🧣", seasonId: "winter" },
  { id: "rain-drop", label: "Lluvia fría", emoji: "🌧️", seasonId: "winter" },
];

export function isCorrectFloatSinkChoice(itemId: string, choice: "float" | "sink"): boolean {
  const item = FLOAT_SINK_ITEMS.find((i) => i.id === itemId);
  return item !== undefined && item.outcome === choice;
}

export function isCorrectHabitatChoice(itemId: string, habitat: HabitatKind): boolean {
  const item = LAND_WATER_AIR_ITEMS.find((i) => i.id === itemId);
  return item !== undefined && item.habitat === habitat;
}

export function isCorrectLivingChoice(itemId: string, category: "living" | "nonliving"): boolean {
  const item = LIVING_NONLIVING_ITEMS.find((i) => i.id === itemId);
  return item !== undefined && item.category === category;
}

export function isCorrectSeasonChoice(elementId: string, seasonId: SeasonId): boolean {
  const el = SEASON_ELEMENTS.find((i) => i.id === elementId);
  return el !== undefined && el.seasonId === seasonId;
}
