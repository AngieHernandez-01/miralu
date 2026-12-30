/**
 * Pure domain 3-level progressive datasets (Fácil, Medio, Avanzado) for Batch 3:
 * 1. Partes de la planta (PlantPartsGame)
 * 2. El sistema solar (SolarSystemGame)
 * 3. Las fases de la luna (MoonPhasesGame)
 * 4. Ponemos la mesa (TableSettingGame)
 */

export interface PlantPartCard {
  id: string;
  label: string;
  emoji: string;
  clue: string;
  fact: string;
}

const PLANT_PARTS_ALL: readonly PlantPartCard[] = [
  { id: "root", label: "Raíz", emoji: "🌱", clue: "Vive bajo la tierra y bebe agua fresca", fact: "La raíz sujeta la planta y absorbe agua de la tierra." },
  { id: "stem", label: "Tallo", emoji: "🎋", clue: "Sostiene la planta y lleva el agua hacia arriba", fact: "El tallo es como un caminito que lleva el agua hasta las hojas." },
  { id: "leaf", label: "Hoja", emoji: "🍃", clue: "Es verde y recibe la luz del sol para alimentar la planta", fact: "Las hojas captan la luz tibia del sol." },
  { id: "flower", label: "Flor", emoji: "🌸", clue: "Tiene pétalos de colores que invitan a las abejas", fact: "La flor ayuda a que nazcan nuevas semillas." },
  { id: "seed", label: "Semilla", emoji: "🌰", clue: "Guarda una plantita dormida esperando lluvia y sol", fact: "Cada semilla guarda el inicio de una nueva planta." },
  { id: "fruit", label: "Fruto", emoji: "🍎", clue: "Protege las semillas con una pulpa dulce", fact: "El fruto cuida las semillas y alimenta a animales y personas." },
];

export const PLANT_PARTS_LEVELS = [
  { index: 0, id: "pp-easy", label: "Fácil", parts: PLANT_PARTS_ALL.slice(0, 3) },
  { index: 1, id: "pp-medium", label: "Medio", parts: PLANT_PARTS_ALL.slice(0, 4) },
  { index: 2, id: "pp-adv", label: "Avanzado", parts: PLANT_PARTS_ALL },
] as const;

export interface SolarBodyCard {
  id: string;
  label: string;
  emoji: string;
  clue: string;
  fact: string;
}

const SOLAR_BODIES_ALL: readonly SolarBodyCard[] = [
  { id: "sun", label: "El Sol", emoji: "☀️", clue: "Es nuestra estrella tibia que ilumina el día", fact: "El Sol nos regala luz y calor para que crezca la vida." },
  { id: "earth", label: "La Tierra", emoji: "🌍", clue: "Es nuestro hogar azul con océanos y bosques", fact: "La Tierra es el planeta donde vivimos con agua y aire." },
  { id: "moon", label: "La Luna", emoji: "🌙", clue: "Acompaña a la Tierra brillando suave en la noche", fact: "La Luna refleja la luz del Sol en el cielo nocturno." },
  { id: "mars", label: "Marte", emoji: "🔴", clue: "Es un planeta vecino conocido por su polvo rojizo", fact: "Marte se ve rojizo porque su suelo tiene hierro." },
  { id: "saturn", label: "Saturno", emoji: "🪐", clue: "Es un gigante rodeado de hermosos anillos", fact: "Los anillos de Saturno están hechos de hielo y piedritas." },
  { id: "jupiter", label: "Júpiter", emoji: "🟠", clue: "Es el planeta más grande del sistema solar", fact: "Júpiter es un gigante de nubes con remolinos suaves." },
  { id: "stars", label: "Las estrellas", emoji: "⭐", clue: "Brillan muy lejos formando dibujos en la noche", fact: "Cada estrella es un sol lejano que brilla en el universo." },
];

export const SOLAR_SYSTEM_LEVELS = [
  { index: 0, id: "ss-easy", label: "Fácil", bodies: SOLAR_BODIES_ALL.slice(0, 3) },
  { index: 1, id: "ss-medium", label: "Medio", bodies: SOLAR_BODIES_ALL.slice(0, 5) },
  { index: 2, id: "ss-adv", label: "Avanzado", bodies: SOLAR_BODIES_ALL },
] as const;

export interface MoonPhaseCard {
  id: string;
  order: number;
  label: string;
  emoji: string;
  note: string;
}

const MOON_PHASES_ALL: readonly MoonPhaseCard[] = [
  { id: "new", order: 1, label: "Luna nueva", emoji: "🌑", note: "La luna descansa oscura y comienza su ciclo." },
  { id: "waxing-crescent", order: 2, label: "Creciente fina", emoji: "🌒", note: "Aparece una pequeña sonrisa plateada en el cielo." },
  { id: "first-quarter", order: 3, label: "Cuarto creciente", emoji: "🌓", note: "Ya vemos la mitad de la luna iluminada." },
  { id: "full", order: 4, label: "Luna llena", emoji: "🌕", note: "La luna brilla completamente redonda y luminosa." },
  { id: "last-quarter", order: 5, label: "Cuarto menguante", emoji: "🌗", note: "Su luz disminuye despacito cada noche." },
  { id: "waning-crescent", order: 6, label: "Menguante fina", emoji: "🌘", note: "Queda un hilito plateado antes de volver a empezar." },
];

export const MOON_PHASES_LEVELS = [
  { index: 0, id: "mp-easy", label: "Fácil", phases: [MOON_PHASES_ALL[0], { ...MOON_PHASES_ALL[2], order: 2 }, { ...MOON_PHASES_ALL[3], order: 3 }] },
  { index: 1, id: "mp-medium", label: "Medio", phases: [MOON_PHASES_ALL[0], { ...MOON_PHASES_ALL[2], order: 2 }, { ...MOON_PHASES_ALL[3], order: 3 }, { ...MOON_PHASES_ALL[4], order: 4 }] },
  { index: 2, id: "mp-adv", label: "Avanzado", phases: MOON_PHASES_ALL },
] as const;

export interface TableUtensilCard {
  id: string;
  label: string;
  emoji: string;
  spot: string;
  note: string;
}

const TABLE_UTENSILS_ALL: readonly TableUtensilCard[] = [
  { id: "plate", label: "Plato", emoji: "🍽️", spot: "En el centro del mantel", note: "El plato va en el centro, frente a la silla." },
  { id: "glass", label: "Vaso de agua", emoji: "🥛", spot: "Arriba a la derecha del plato", note: "El vaso queda arriba a la derecha para tomar agua con facilidad." },
  { id: "fork", label: "Tenedor", emoji: "🍴", spot: "A la izquierda del plato", note: "El tenedor descansa ordenado a la izquierda." },
  { id: "spoon", label: "Cuchara", emoji: "🥄", spot: "A la derecha del plato", note: "La cuchara se coloca a la derecha lista para la sopa o fruta." },
  { id: "napkin", label: "Servilleta", emoji: "🧻", spot: "Doblada junto al tenedor", note: "La servilleta limpia las manos y la boca con cuidado." },
  { id: "bowl", label: "Cuenco de fruta", emoji: "🥣", spot: "Sobre el plato principal", note: "El cuenco tibio puede ir sobre el plato para la merienda." },
  { id: "pitcher", label: "Jarrita de agua", emoji: "🫗", spot: "En el centro compartido de la mesa", note: "La jarrita pequeña invita a servirse agua con autonomía." },
];

export const TABLE_SETTING_LEVELS = [
  { index: 0, id: "ts-easy", label: "Fácil", items: TABLE_UTENSILS_ALL.slice(0, 3) },
  { index: 1, id: "ts-medium", label: "Medio", items: TABLE_UTENSILS_ALL.slice(0, 5) },
  { index: 2, id: "ts-adv", label: "Avanzado", items: TABLE_UTENSILS_ALL },
] as const;
