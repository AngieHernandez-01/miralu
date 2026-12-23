/**
 * Pure domain datasets and helpers for 8 new Montessori cognitive & science activities:
 * 1. Más, menos o igual (Math comparison)
 * 2. Quitar y contar (Visual subtraction)
 * 3. ¿Cuál es diferente? (Logic & attributes)
 * 4. ¿Qué falta en la bandeja? (Montessori Kim's Game visual memory)
 * 5. Alfabeto móvil (Montessori movable alphabet — blue vowels, terracotta consonants)
 * 6. Partes de la planta (Montessori botany)
 * 7. ¿Dónde vive cada animal? (Biology / zoology habitats)
 * 8. Sombras y siluetas (Visual-spatial discrimination)
 */

export type CompareAnswer = "left" | "right" | "equal";

export interface CompareRound {
  id: string;
  emoji: string;
  itemName: string;
  leftCount: number;
  rightCount: number;
  answer: CompareAnswer;
}

export const MORE_LESS_ROUNDS: readonly CompareRound[] = [
  { id: "c1", emoji: "🍎", itemName: "manzanas", leftCount: 4, rightCount: 2, answer: "left" },
  { id: "c2", emoji: "🌱", itemName: "semillas", leftCount: 2, rightCount: 5, answer: "right" },
  { id: "c3", emoji: "🪨", itemName: "piedritas", leftCount: 3, rightCount: 3, answer: "equal" },
  { id: "c4", emoji: "🌸", itemName: "flores", leftCount: 5, rightCount: 3, answer: "left" },
  { id: "c5", emoji: "🍌", itemName: "bananos", leftCount: 4, rightCount: 4, answer: "equal" },
];

export interface SubtractionRound {
  id: string;
  emoji: string;
  story: string;
  start: number;
  takeAway: number;
  options: readonly number[];
}

export const SUBTRACTION_ROUNDS: readonly SubtractionRound[] = [
  {
    id: "s1",
    emoji: "🍎",
    story: "Había 4 manzanas y guardamos 1 en la canasta. ¿Cuántas quedan?",
    start: 4,
    takeAway: 1,
    options: [2, 3, 4],
  },
  {
    id: "s2",
    emoji: "🦋",
    story: "Había 5 mariposas en la flor y 2 volaron al cielo. ¿Cuántas quedan?",
    start: 5,
    takeAway: 2,
    options: [2, 3, 5],
  },
  {
    id: "s3",
    emoji: "🍓",
    story: "Había 3 fresas en el plato y comimos 1. ¿Cuántas quedan?",
    start: 3,
    takeAway: 1,
    options: [1, 2, 3],
  },
  {
    id: "s4",
    emoji: "🍃",
    story: "Había 6 hojitas en la rama y el viento llevó 2. ¿Cuántas quedan?",
    start: 6,
    takeAway: 2,
    options: [3, 4, 5],
  },
];

export interface OddOneRound {
  id: string;
  prompt: string;
  reason: string;
  oddId: string;
  items: readonly { id: string; label: string; emoji: string }[];
}

export const ODD_ONE_ROUNDS: readonly OddOneRound[] = [
  {
    id: "o1",
    prompt: "Tres son frutas y uno no. ¿Cuál es diferente?",
    reason: "El libro no es una fruta, es para leer.",
    oddId: "book",
    items: [
      { id: "apple", label: "Manzana", emoji: "🍎" },
      { id: "banana", label: "Banano", emoji: "🍌" },
      { id: "book", label: "Libro", emoji: "📖" },
      { id: "strawberry", label: "Fresa", emoji: "🍓" },
    ],
  },
  {
    id: "o2",
    prompt: "Tres viven en el agua y uno vuela. ¿Cuál es diferente?",
    reason: "El pajarito vuela en el aire, no vive debajo del agua.",
    oddId: "bird",
    items: [
      { id: "fish", label: "Pez", emoji: "🐟" },
      { id: "whale", label: "Ballena", emoji: "🐋" },
      { id: "octopus", label: "Pulpo", emoji: "🐙" },
      { id: "bird", label: "Pajarito", emoji: "🐦" },
    ],
  },
  {
    id: "o3",
    prompt: "Tres nacen en el jardín y uno es de la cocina. ¿Cuál es diferente?",
    reason: "La cuchara es un utensilio de cocina.",
    oddId: "spoon",
    items: [
      { id: "flower", label: "Flor", emoji: "🌸" },
      { id: "leaf", label: "Hoja", emoji: "🍃" },
      { id: "seed", label: "Semilla", emoji: "🌱" },
      { id: "spoon", label: "Cuchara", emoji: "🥄" },
    ],
  },
  {
    id: "o4",
    prompt: "Tres brillan en el cielo y uno está en la tierra. ¿Cuál es diferente?",
    reason: "El caracol camina despacito por la tierra.",
    oddId: "snail",
    items: [
      { id: "sun", label: "Sol", emoji: "☀️" },
      { id: "moon", label: "Luna", emoji: "🌙" },
      { id: "star", label: "Estrella", emoji: "⭐" },
      { id: "snail", label: "Caracol", emoji: "🐌" },
    ],
  },
];

export interface TrayMemoryRound {
  id: string;
  items: readonly { id: string; label: string; emoji: string }[];
  missingId: string;
}

export const TRAY_MEMORY_ROUNDS: readonly TrayMemoryRound[] = [
  {
    id: "tm1",
    items: [
      { id: "leaf", label: "Hoja", emoji: "🍃" },
      { id: "stone", label: "Piedra", emoji: "🪨" },
      { id: "flower", label: "Flor", emoji: "🌸" },
    ],
    missingId: "flower",
  },
  {
    id: "tm2",
    items: [
      { id: "apple", label: "Manzana", emoji: "🍎" },
      { id: "spoon", label: "Cuchara", emoji: "🥄" },
      { id: "cup", label: "Vaso", emoji: "🥛" },
      { id: "book", label: "Libro", emoji: "📖" },
    ],
    missingId: "spoon",
  },
  {
    id: "tm3",
    items: [
      { id: "snail", label: "Caracol", emoji: "🐌" },
      { id: "butterfly", label: "Mariposa", emoji: "🦋" },
      { id: "bee", label: "Abeja", emoji: "🐝" },
      { id: "turtle", label: "Tortuga", emoji: "🐢" },
    ],
    missingId: "butterfly",
  },
];

export interface MovableWord {
  id: string;
  word: string;
  emoji: string;
  hint: string;
  letterPool: readonly string[];
}

export const MOVABLE_ALPHABET_WORDS: readonly MovableWord[] = [
  { id: "w-sol", word: "SOL", emoji: "☀️", hint: "Nos da luz tibia cada mañana.", letterPool: ["S", "O", "L", "A", "M"] },
  { id: "w-oso", word: "OSO", emoji: "🐻", hint: "Un animal grande y peludo del bosque.", letterPool: ["O", "S", "O", "E", "P"] },
  { id: "w-mar", word: "MAR", emoji: "🌊", hint: "Agua azul donde nadan peces y ballenas.", letterPool: ["M", "A", "R", "U", "L"] },
  { id: "w-pan", word: "PAN", emoji: "🍞", hint: "Alimento tibio hecho con harina.", letterPool: ["P", "A", "N", "O", "S"] },
  { id: "w-luna", word: "LUNA", emoji: "🌙", hint: "Acompaña la noche tranquila.", letterPool: ["L", "U", "N", "A", "E", "T"] },
  { id: "w-flor", word: "FLOR", emoji: "🌸", hint: "Abre sus pétalos en el jardín.", letterPool: ["F", "L", "O", "R", "I", "S"] },
];

export const VOWEL_SET = new Set(["A", "E", "I", "O", "U"]);

export interface PlantPartItem {
  id: "root" | "stem" | "leaf" | "flower";
  label: string;
  emoji: string;
  role: string;
}

export const PLANT_PARTS: readonly PlantPartItem[] = [
  { id: "flower", label: "Flor", emoji: "🌸", role: "Crea semillas nuevas y atrae a las abejas." },
  { id: "leaf", label: "Hoja", emoji: "🍃", role: "Recibe la luz del sol para alimentar la planta." },
  { id: "stem", label: "Tallo", emoji: "🌿", role: "Sostiene la planta y lleva agua hacia arriba." },
  { id: "root", label: "Raíz", emoji: "🌱", role: "Bebe agua y nutrientes debajo de la tierra." },
];

export type AnimalHomeId = "forest" | "ocean" | "farm" | "nest";

export interface AnimalHomeHabitat {
  id: AnimalHomeId;
  label: string;
  emoji: string;
  tint: string;
}

export interface AnimalHomeItem {
  id: string;
  label: string;
  emoji: string;
  homeId: AnimalHomeId;
}

export const ANIMAL_HOMES: readonly AnimalHomeHabitat[] = [
  { id: "forest", label: "Bosque", emoji: "🌲", tint: "#EAF3EC" },
  { id: "ocean", label: "Mar", emoji: "🌊", tint: "#E7F1F6" },
  { id: "farm", label: "Granja", emoji: "🏡", tint: "#FCF2DA" },
  { id: "nest", label: "Árbol y nido", emoji: "🪺", tint: "#FBECE5" },
];

export const ANIMAL_HOME_ITEMS: readonly AnimalHomeItem[] = [
  { id: "owl", label: "Búho", emoji: "🦉", homeId: "nest" },
  { id: "whale", label: "Ballena", emoji: "🐋", homeId: "ocean" },
  { id: "cow", label: "Vaca", emoji: "🐄", homeId: "farm" },
  { id: "fox", label: "Zorro", emoji: "🦊", homeId: "forest" },
  { id: "fish", label: "Pez", emoji: "🐟", homeId: "ocean" },
  { id: "bird", label: "Pajarito", emoji: "🐦", homeId: "nest" },
  { id: "deer", label: "Venado", emoji: "🦌", homeId: "forest" },
  { id: "hen", label: "Gallina", emoji: "🐔", homeId: "farm" },
];

export interface ShadowMatchItem {
  id: string;
  label: string;
  emoji: string;
}

export const SHADOW_MATCH_ITEMS: readonly ShadowMatchItem[] = [
  { id: "butterfly", label: "Mariposa", emoji: "🦋" },
  { id: "snail", label: "Caracol", emoji: "🐌" },
  { id: "tree", label: "Árbol", emoji: "🌳" },
  { id: "moon", label: "Luna", emoji: "🌙" },
  { id: "flower", label: "Flor", emoji: "🌸" },
  { id: "turtle", label: "Tortuga", emoji: "🐢" },
];

export function isCorrectComparison(roundId: string, answer: CompareAnswer): boolean {
  const r = MORE_LESS_ROUNDS.find((item) => item.id === roundId);
  return r !== undefined && r.answer === answer;
}

export function expectedSubtractionResult(round: SubtractionRound): number {
  return round.start - round.takeAway;
}

export function isCorrectAnimalHome(animalId: string, homeId: AnimalHomeId): boolean {
  const a = ANIMAL_HOME_ITEMS.find((i) => i.id === animalId);
  return a !== undefined && a.homeId === homeId;
}
