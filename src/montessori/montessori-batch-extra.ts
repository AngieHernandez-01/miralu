/**
 * Pure domain datasets and helpers for 6 additional Montessori activities:
 * 1. Nuestro cuerpo (Human body awareness)
 * 2. Los cinco sentidos (Five senses sensory matching)
 * 3. Mi plato de colores (Practical life & healthy nutrition)
 * 4. Palabras que riman (Spanish phonological awareness)
 * 5. Simetría en la naturaleza (Spatial symmetry)
 * 6. Mi día en orden (Daily Montessori rhythm)
 */

export interface BodyPartItem {
  id: string;
  label: string;
  emoji: string;
  clue: string;
  fact: string;
}

export const HUMAN_BODY_PARTS: readonly BodyPartItem[] = [
  { id: "eyes", label: "Ojos", emoji: "👁️", clue: "Con ellos miramos los colores y las flores", fact: "Los ojos nos ayudan a observar el mundo con calma." },
  { id: "ears", label: "Oídos", emoji: "👂", clue: "Con ellos escuchamos la lluvia y la música", fact: "Los oídos escuchan sonidos suaves y voces queridas." },
  { id: "hands", label: "Manos", emoji: "✋", clue: "Con ellas tocamos, dibujamos y abrazamos", fact: "Las manos nos ayudan a explorar, crear y ayudar en casa." },
  { id: "nose", label: "Nariz", emoji: "👃", clue: "Con ella olemos la tierra mojada y la comida tibia", fact: "La nariz siente aromas dulces y respira aire fresco." },
  { id: "heart", label: "Corazón", emoji: "❤️", clue: "Late despacito dentro del pecho todo el día", fact: "El corazón envía energía a todo nuestro cuerpo." },
];

export type SenseId = "sight" | "hearing" | "smell" | "taste" | "touch";

export interface SenseCard {
  id: SenseId;
  label: string;
  emoji: string;
}

export interface SenseExperience {
  id: string;
  label: string;
  emoji: string;
  senseId: SenseId;
}

export const FIVE_SENSES: readonly SenseCard[] = [
  { id: "sight", label: "Vista", emoji: "👁️" },
  { id: "hearing", label: "Oído", emoji: "👂" },
  { id: "smell", label: "Olfato", emoji: "👃" },
  { id: "taste", label: "Gusto", emoji: "👅" },
  { id: "touch", label: "Tacto", emoji: "✋" },
];

export const SENSE_EXPERIENCES: readonly SenseExperience[] = [
  { id: "rainbow", label: "Mirar un arcoíris", emoji: "🌈", senseId: "sight" },
  { id: "bell", label: "Escuchar una campana", emoji: "🔔", senseId: "hearing" },
  { id: "flower-scent", label: "Oler una flor fresca", emoji: "🌸", senseId: "smell" },
  { id: "strawberry-taste", label: "Probar una fresa dulce", emoji: "🍓", senseId: "taste" },
  { id: "leaf-touch", label: "Tocar una hoja suave", emoji: "🍃", senseId: "touch" },
];

export type FoodGroupId = "fruit" | "veggie" | "grain" | "water";

export interface HealthyFoodItem {
  id: string;
  label: string;
  emoji: string;
  group: FoodGroupId;
  note: string;
}

export const HEALTHY_FOODS: readonly HealthyFoodItem[] = [
  { id: "apple", label: "Manzana", emoji: "🍎", group: "fruit", note: "La fruta da energía dulce y vitaminas." },
  { id: "carrot", label: "Zanahoria", emoji: "🥕", group: "veggie", note: "Las verduras cuidan los ojos y hacen crecer fuerte." },
  { id: "bread", label: "Pan integral", emoji: "🍞", group: "grain", note: "Los cereales dan fuerza para jugar y caminar." },
  { id: "water", label: "Agua fresca", emoji: "💧", group: "water", note: "El agua hidrata y refresca todo el cuerpo." },
];

export interface RhymeRound {
  id: string;
  word: string;
  emoji: string;
  matchId: string;
  options: readonly { id: string; label: string; emoji: string }[];
}

export const RHYME_ROUNDS: readonly RhymeRound[] = [
  {
    id: "r1",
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
    id: "r2",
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
    id: "r3",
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
    id: "r4",
    word: "Mano",
    emoji: "✋",
    matchId: "banano",
    options: [
      { id: "libro", label: "Libro", emoji: "📖" },
      { id: "banano", label: "Banano", emoji: "🍌" },
      { id: "vaso", label: "Vaso", emoji: "🥛" },
    ],
  },
];

export interface SymmetryItem {
  id: string;
  label: string;
  emoji: string;
  tint: string;
}

export const SYMMETRY_ITEMS: readonly SymmetryItem[] = [
  { id: "butterfly", label: "Mariposa", emoji: "🦋", tint: "#E7F1F6" },
  { id: "flower", label: "Flor", emoji: "🌸", tint: "#FBECE5" },
  { id: "leaf", label: "Hoja", emoji: "🍀", tint: "#EAF3EC" },
  { id: "star", label: "Estrella", emoji: "⭐", tint: "#FCF2DA" },
];

export interface DailyStep {
  id: string;
  order: number;
  label: string;
  emoji: string;
  note: string;
}

export const DAILY_ROUTINE_STEPS: readonly DailyStep[] = [
  { id: "wake", order: 1, label: "Despertar y saludar al sol", emoji: "🌅", note: "Abrimos los ojos y estiramos el cuerpo con calma." },
  { id: "breakfast", order: 2, label: "Desayunar y cepillarse", emoji: "🥣", note: "Comemos rico y cuidamos los dientes." },
  { id: "play", order: 3, label: "Jugar y explorar", emoji: "🧩", note: "Aprendemos, pintamos y salimos al jardín." },
  { id: "sleep", order: 4, label: "Cuento y buenas noches", emoji: "🌙", note: "Leemos un cuento suave y descansamos." },
];

export function isCorrectSenseMatch(experienceId: string, senseId: SenseId): boolean {
  const item = SENSE_EXPERIENCES.find((e) => e.id === experienceId);
  return item !== undefined && item.senseId === senseId;
}

export function isCorrectRhyme(roundId: string, optionId: string): boolean {
  const r = RHYME_ROUNDS.find((item) => item.id === roundId);
  return r !== undefined && r.matchId === optionId;
}
