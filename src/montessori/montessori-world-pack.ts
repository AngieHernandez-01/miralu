/**
 * Pure domain datasets and helpers for the World, Music & Geography Montessori pack:
 * 1. Los continentes de colores (Montessori geography & real animals)
 * 2. Familia de instrumentos (String, wind, and percussion classification)
 * 3. El reloj del día (Analog wooden clock & calm daily rhythm)
 * 4. Círculos de fracciones (Montessori inset fraction circles)
 */

/* -------------------------------------------------------------------------- */
/* 1. Los continentes de colores                                              */
/* -------------------------------------------------------------------------- */

export type ContinentId =
  | "america"
  | "europa"
  | "africa"
  | "asia"
  | "oceania"
  | "antartida";

export interface ContinentItem {
  id: ContinentId;
  label: string;
  colorName: string;
  colorHex: string;
  borderHex: string;
  fact: string;
}

export interface ContinentAnimalItem {
  id: string;
  label: string;
  emoji: string;
  continentId: ContinentId;
  clue: string;
  fact: string;
}

export type ContinentLevelId = "facil" | "medio";

export interface ContinentLevel {
  id: ContinentLevelId;
  index: number;
  title: string;
  description: string;
}

export const CONTINENT_LEVELS: readonly ContinentLevel[] = [
  {
    id: "facil",
    index: 0,
    title: "Fácil · Explorar",
    description: "Toca cada continente para conocer su color Montessori y un dato del mundo.",
  },
  {
    id: "medio",
    index: 1,
    title: "Medio · Animales",
    description: "Acompaña a cada animal real hasta el continente donde vive.",
  },
];

export const MONTESSORI_CONTINENTS: readonly ContinentItem[] = [
  {
    id: "america",
    label: "América",
    colorName: "Naranja y rosa",
    colorHex: "#E88D67",
    borderHex: "#C96A49",
    fact: "En el mapa Montessori, América del Norte es naranja y América del Sur es rosa. Tiene selvas, cordilleras y ríos enormes.",
  },
  {
    id: "europa",
    label: "Europa",
    colorName: "Rojo",
    colorHex: "#C95D55",
    borderHex: "#A3423B",
    fact: "Europa es roja en el globo Montessori. Tiene bosques antiguos, montañas nevadas y muchos idiomas.",
  },
  {
    id: "africa",
    label: "África",
    colorName: "Verde",
    colorHex: "#629460",
    borderHex: "#477346",
    fact: "África es verde en el mapa Montessori. Allí hay sabanas soleadas, desiertos dorados y grandes ríos.",
  },
  {
    id: "asia",
    label: "Asia",
    colorName: "Amarillo",
    colorHex: "#E6BF54",
    borderHex: "#BC9630",
    fact: "Asia es amarilla y es el continente más grande del planeta, con bosques de bambú y las montañas más altas.",
  },
  {
    id: "oceania",
    label: "Oceanía",
    colorName: "Café",
    colorHex: "#9F7250",
    borderHex: "#7A5438",
    fact: "Oceanía es café en el globo Montessori. Está rodeada de océanos turquesa y muchas islas luminosas.",
  },
  {
    id: "antartida",
    label: "Antártida",
    colorName: "Blanco y celeste",
    colorHex: "#E1EFF7",
    borderHex: "#89B0C7",
    fact: "La Antártida es blanca y celeste. Es un continente cubierto de hielo limpio y nieve silenciosa.",
  },
];

export const CONTINENT_ANIMALS: readonly ContinentAnimalItem[] = [
  {
    id: "jaguar",
    label: "Jaguar",
    emoji: "🐆",
    continentId: "america",
    clue: "Camina silencioso por las selvas cálidas del continente naranja y rosa.",
    fact: "El jaguar vive en las selvas de América y es un gran nadador.",
  },
  {
    id: "canguro",
    label: "Canguro",
    emoji: "🦘",
    continentId: "oceania",
    clue: "Da grandes saltos suaves por las llanuras del continente café.",
    fact: "El canguro vive en Oceanía y lleva a su cría en una bolsa tibia.",
  },
  {
    id: "panda",
    label: "Panda",
    emoji: "🐼",
    continentId: "asia",
    clue: "Come brotes frescos de bambú en los bosques del continente amarillo.",
    fact: "El oso panda vive en las montañas con bosques de bambú de Asia.",
  },
  {
    id: "leon",
    label: "León",
    emoji: "🦁",
    continentId: "africa",
    clue: "Descansa bajo los árboles de la sabana en el continente verde.",
    fact: "El león vive en la sabana de África y cuida a su manada.",
  },
  {
    id: "pinguino",
    label: "Pingüino",
    emoji: "🐧",
    continentId: "antartida",
    clue: "Se desliza sobre la nieve y nada en aguas frías del continente blanco y celeste.",
    fact: "El pingüino emperador vive en la Antártida y camina junto a su familia sobre el hielo.",
  },
  {
    id: "zorro",
    label: "Zorro",
    emoji: "🦊",
    continentId: "europa",
    clue: "Explora los bosques de hojas doradas del continente rojo.",
    fact: "El zorro rojo vive en los bosques y praderas de Europa.",
  },
];

export function getContinentById(id: ContinentId): ContinentItem | undefined {
  return MONTESSORI_CONTINENTS.find((continent) => continent.id === id);
}

export function isCorrectAnimalContinent(
  animalId: string,
  continentId: ContinentId,
): boolean {
  const animal = CONTINENT_ANIMALS.find((item) => item.id === animalId);
  return animal !== undefined && animal.continentId === continentId;
}

/* -------------------------------------------------------------------------- */
/* 2. Familia de instrumentos                                                 */
/* -------------------------------------------------------------------------- */

export type InstrumentFamilyId = "cuerda" | "viento" | "percusion";

export interface InstrumentFamily {
  id: InstrumentFamilyId;
  label: string;
  emoji: string;
  description: string;
  accentHex: string;
}

export interface MusicalInstrumentItem {
  id: string;
  label: string;
  emoji: string;
  familyId: InstrumentFamilyId;
  frequencyHz: number;
  clue: string;
  inEasyLevel: boolean;
}

export type InstrumentLevelId = "facil" | "medio";

export interface InstrumentLevel {
  id: InstrumentLevelId;
  index: number;
  title: string;
  count: number;
}

export const INSTRUMENT_LEVELS: readonly InstrumentLevel[] = [
  { id: "facil", index: 0, title: "Fácil · 6 instrumentos", count: 6 },
  { id: "medio", index: 1, title: "Medio · 9 instrumentos", count: 9 },
];

export const INSTRUMENT_FAMILIES: readonly InstrumentFamily[] = [
  {
    id: "cuerda",
    label: "Cuerda",
    emoji: "🎸",
    description: "Suenan cuando vibran sus cuerdas al pulsarlas o frotarlas.",
    accentHex: "#C97D52",
  },
  {
    id: "viento",
    label: "Viento",
    emoji: "🎺",
    description: "Suenan cuando el aire sopla con suavidad por dentro.",
    accentHex: "#5B859C",
  },
  {
    id: "percusion",
    label: "Percusión",
    emoji: "🥁",
    description: "Suenan cuando los golpeamos o agitamos con ritmo.",
    accentHex: "#6E9269",
  },
];

export const MUSICAL_INSTRUMENTS: readonly MusicalInstrumentItem[] = [
  {
    id: "guitarra",
    label: "Guitarra",
    emoji: "🎸",
    familyId: "cuerda",
    frequencyHz: 329.63,
    clue: "Tiene seis cuerdas que vibran cuando las acariciamos con los dedos.",
    inEasyLevel: true,
  },
  {
    id: "violin",
    label: "Violín",
    emoji: "🎻",
    familyId: "cuerda",
    frequencyHz: 440.0,
    clue: "Un arco suave se desliza sobre sus cuatro cuerdas de madera.",
    inEasyLevel: true,
  },
  {
    id: "arpa",
    label: "Arpa",
    emoji: "🎶",
    familyId: "cuerda",
    frequencyHz: 523.25,
    clue: "Tiene muchas cuerdas largas que suenan como gotas de agua.",
    inEasyLevel: false,
  },
  {
    id: "flauta",
    label: "Flauta",
    emoji: "🎼",
    familyId: "viento",
    frequencyHz: 587.33,
    clue: "Al soplar despacito por su boquilla nace una melodía ligera.",
    inEasyLevel: true,
  },
  {
    id: "trompeta",
    label: "Trompeta",
    emoji: "🎺",
    familyId: "viento",
    frequencyHz: 392.0,
    clue: "El aire viaja por su tubo dorado brillante y suena claro.",
    inEasyLevel: true,
  },
  {
    id: "armonica",
    label: "Armónica",
    emoji: "🎵",
    familyId: "viento",
    frequencyHz: 493.88,
    clue: "Es pequeña, cabe en las manos y canta al soplar aire suave.",
    inEasyLevel: false,
  },
  {
    id: "tambor",
    label: "Tambor",
    emoji: "🥁",
    familyId: "percusion",
    frequencyHz: 146.83,
    clue: "Al tocar su parche con las manos o baquetas marca un ritmo cálido.",
    inEasyLevel: true,
  },
  {
    id: "maracas",
    label: "Maracas",
    emoji: "🪘",
    familyId: "percusion",
    frequencyHz: 293.66,
    clue: "Llevan semillas pequeñas adentro que suenan al agitarlas suavemente.",
    inEasyLevel: false,
  },
  {
    id: "campana",
    label: "Campana",
    emoji: "🔔",
    familyId: "percusion",
    frequencyHz: 659.25,
    clue: "Un toque delicado hace vibrar su metal con un eco cristalino.",
    inEasyLevel: true,
  },
];

export function getInstrumentsForLevel(
  levelId: InstrumentLevelId,
): readonly MusicalInstrumentItem[] {
  if (levelId === "facil") {
    return MUSICAL_INSTRUMENTS.filter((item) => item.inEasyLevel);
  }
  return MUSICAL_INSTRUMENTS;
}

export function isCorrectInstrumentFamily(
  instrumentId: string,
  familyId: InstrumentFamilyId,
): boolean {
  const instrument = MUSICAL_INSTRUMENTS.find((item) => item.id === instrumentId);
  return instrument !== undefined && instrument.familyId === familyId;
}

/* -------------------------------------------------------------------------- */
/* 3. El reloj del día                                                        */
/* -------------------------------------------------------------------------- */

export type ClockLevelId = "facil" | "medio" | "avanzado";

export interface ClockLevel {
  id: ClockLevelId;
  index: number;
  title: string;
  description: string;
}

export interface ClockOption {
  id: string;
  label: string;
  emoji?: string;
}

export interface ClockRound {
  id: string;
  levelId: ClockLevelId;
  hour: number;
  minute: number;
  prompt: string;
  hint: string;
  correctOptionId: string;
  options: readonly ClockOption[];
}

export const CLOCK_LEVELS: readonly ClockLevel[] = [
  {
    id: "facil",
    index: 0,
    title: "Fácil · En punto",
    description: "Observa la aguja corta para leer horas en punto.",
  },
  {
    id: "medio",
    index: 1,
    title: "Medio · Y media",
    description: "Descubre cuándo la aguja larga señala el 12 o el 6.",
  },
  {
    id: "avanzado",
    index: 2,
    title: "Avanzado · Momentos del día",
    description: "Relaciona cada hora del reloj con un momento tranquilo del día.",
  },
];

export const CLOCK_ROUNDS: readonly ClockRound[] = [
  {
    id: "clk-f1",
    levelId: "facil",
    hour: 3,
    minute: 0,
    prompt: "¿Qué hora señala el reloj de madera?",
    hint: "La aguja corta señala el 3 y la larga está arriba en el 12.",
    correctOptionId: "3-00",
    options: [
      { id: "3-00", label: "3:00 · Tres en punto" },
      { id: "6-00", label: "6:00 · Seis en punto" },
      { id: "9-00", label: "9:00 · Nueve en punto" },
    ],
  },
  {
    id: "clk-f2",
    levelId: "facil",
    hour: 7,
    minute: 0,
    prompt: "¿Qué hora señala el reloj de madera?",
    hint: "La aguja corta apunta al 7 y la aguja larga descansa en el 12.",
    correctOptionId: "7-00",
    options: [
      { id: "5-00", label: "5:00 · Cinco en punto" },
      { id: "7-00", label: "7:00 · Siete en punto" },
      { id: "10-00", label: "10:00 · Diez en punto" },
    ],
  },
  {
    id: "clk-f3",
    levelId: "facil",
    hour: 9,
    minute: 0,
    prompt: "¿Qué hora señala el reloj de madera?",
    hint: "La aguja corta mira hacia el 9 y la larga apunta al 12.",
    correctOptionId: "9-00",
    options: [
      { id: "2-00", label: "2:00 · Dos en punto" },
      { id: "9-00", label: "9:00 · Nueve en punto" },
      { id: "12-00", label: "12:00 · Doce en punto" },
    ],
  },
  {
    id: "clk-f4",
    levelId: "facil",
    hour: 12,
    minute: 0,
    prompt: "¿Qué hora señala el reloj de madera?",
    hint: "Las dos agujas se encuentran juntas arriba, en el número 12.",
    correctOptionId: "12-00",
    options: [
      { id: "12-00", label: "12:00 · Doce en punto" },
      { id: "4-00", label: "4:00 · Cuatro en punto" },
      { id: "8-00", label: "8:00 · Ocho en punto" },
    ],
  },
  {
    id: "clk-m1",
    levelId: "medio",
    hour: 2,
    minute: 30,
    prompt: "¿Qué hora marca este reloj?",
    hint: "La aguja larga apunta abajo al 6: eso quiere decir y media.",
    correctOptionId: "2-30",
    options: [
      { id: "2-00", label: "2:00 · Dos en punto" },
      { id: "2-30", label: "2:30 · Dos y media" },
      { id: "6-00", label: "6:00 · Seis en punto" },
    ],
  },
  {
    id: "clk-m2",
    levelId: "medio",
    hour: 5,
    minute: 0,
    prompt: "¿Qué hora marca este reloj?",
    hint: "La aguja corta está en el 5 y la aguja larga está arriba en el 12.",
    correctOptionId: "5-00",
    options: [
      { id: "5-00", label: "5:00 · Cinco en punto" },
      { id: "5-30", label: "5:30 · Cinco y media" },
      { id: "11-30", label: "11:30 · Once y media" },
    ],
  },
  {
    id: "clk-m3",
    levelId: "medio",
    hour: 8,
    minute: 30,
    prompt: "¿Qué hora marca este reloj?",
    hint: "La aguja corta pasó el 8 y la larga señala el 6.",
    correctOptionId: "8-30",
    options: [
      { id: "8-00", label: "8:00 · Ocho en punto" },
      { id: "9-30", label: "9:30 · Nueve y media" },
      { id: "8-30", label: "8:30 · Ocho y media" },
    ],
  },
  {
    id: "clk-m4",
    levelId: "medio",
    hour: 10,
    minute: 30,
    prompt: "¿Qué hora marca este reloj?",
    hint: "La aguja corta está entre el 10 y el 11, y la larga señala el 6.",
    correctOptionId: "10-30",
    options: [
      { id: "10-30", label: "10:30 · Diez y media" },
      { id: "10-00", label: "10:00 · Diez en punto" },
      { id: "4-30", label: "4:30 · Cuatro y media" },
    ],
  },
  {
    id: "clk-a1",
    levelId: "avanzado",
    hour: 8,
    minute: 0,
    prompt: "Son las 8:00 de la mañana. ¿Qué momento del día es?",
    hint: "Por la mañana temprano compartimos algo rico antes de empezar el día.",
    correctOptionId: "desayuno",
    options: [
      { id: "desayuno", label: "Desayuno en familia", emoji: "🥣" },
      { id: "merienda", label: "Merienda de la tarde", emoji: "🍎" },
      { id: "cuento", label: "Cuento de buenas noches", emoji: "📖" },
    ],
  },
  {
    id: "clk-a2",
    levelId: "avanzado",
    hour: 10,
    minute: 30,
    prompt: "Son las 10:30 de la mañana. ¿Qué momento del día es?",
    hint: "El sol de la media mañana invita a caminar y observar hojas y pájaros.",
    correctOptionId: "paseo",
    options: [
      { id: "cuento", label: "Cuento de buenas noches", emoji: "📖" },
      { id: "paseo", label: "Paseo por el jardín", emoji: "🌳" },
      { id: "desayuno", label: "Desayuno al despertar", emoji: "🥣" },
    ],
  },
  {
    id: "clk-a3",
    levelId: "avanzado",
    hour: 4,
    minute: 0,
    prompt: "Son las 4:00 de la tarde. ¿Qué momento del día es?",
    hint: "A media tarde hacemos una pausa tranquila para comer fruta fresca.",
    correctOptionId: "merienda",
    options: [
      { id: "desayuno", label: "Desayuno al despertar", emoji: "🥣" },
      { id: "merienda", label: "Merienda de fruta", emoji: "🍎" },
      { id: "cuento", label: "Cuento antes de dormir", emoji: "📖" },
    ],
  },
  {
    id: "clk-a4",
    levelId: "avanzado",
    hour: 8,
    minute: 30,
    prompt: "Son las 8:30 de la noche. ¿Qué momento del día es?",
    hint: "Cuando llega la noche tranquila nos acurrucamos a escuchar una historia.",
    correctOptionId: "cuento",
    options: [
      { id: "paseo", label: "Paseo bajo el sol", emoji: "🌳" },
      { id: "merienda", label: "Merienda de la tarde", emoji: "🍎" },
      { id: "cuento", label: "Cuento de buenas noches", emoji: "📖" },
    ],
  },
];

export function getClockRoundsForLevel(levelId: ClockLevelId): readonly ClockRound[] {
  return CLOCK_ROUNDS.filter((round) => round.levelId === levelId);
}

export function getClockHandAngles(
  hour: number,
  minute: number,
): { hourAngleDeg: number; minuteAngleDeg: number } {
  const normalizedMinute = ((minute % 60) + 60) % 60;
  const normalizedHour = ((hour % 12) + 12) % 12;
  return {
    hourAngleDeg: (normalizedHour + normalizedMinute / 60) * 30,
    minuteAngleDeg: normalizedMinute * 6,
  };
}

export function formatClockDigital(hour: number, minute: number): string {
  const normalizedHour = ((hour % 12) + 12) % 12 || 12;
  const normalizedMinute = ((minute % 60) + 60) % 60;
  return `${normalizedHour}:${String(normalizedMinute).padStart(2, "0")}`;
}

export function isCorrectClockOption(roundId: string, optionId: string): boolean {
  const round = CLOCK_ROUNDS.find((item) => item.id === roundId);
  return round !== undefined && round.correctOptionId === optionId;
}

/* -------------------------------------------------------------------------- */
/* 4. Círculos de fracciones                                                  */
/* -------------------------------------------------------------------------- */

export type FractionId = "entero" | "mitad" | "tercio" | "cuarto";

export interface FractionConcept {
  id: FractionId;
  label: string;
  notation: string;
  denominator: number;
  explanation: string;
}

export type FractionLevelId = "facil" | "medio" | "avanzado";

export interface FractionLevel {
  id: FractionLevelId;
  index: number;
  title: string;
  description: string;
}

export interface FractionOption {
  id: string;
  label: string;
  notation: string;
}

export interface FractionRound {
  id: string;
  levelId: FractionLevelId;
  denominator: number;
  highlightedCount: number;
  prompt: string;
  hint: string;
  correctOptionId: string;
  options: readonly FractionOption[];
}

export const FRACTION_CONCEPTS: readonly FractionConcept[] = [
  {
    id: "entero",
    label: "Entero",
    notation: "1",
    denominator: 1,
    explanation: "Un círculo completo sin dividir es un entero.",
  },
  {
    id: "mitad",
    label: "Mitad",
    notation: "1/2",
    denominator: 2,
    explanation: "Cuando dividimos un círculo en 2 partes iguales, cada parte es una mitad.",
  },
  {
    id: "tercio",
    label: "Tercio",
    notation: "1/3",
    denominator: 3,
    explanation: "Cuando dividimos un círculo en 3 partes iguales, cada parte es un tercio.",
  },
  {
    id: "cuarto",
    label: "Cuarto",
    notation: "1/4",
    denominator: 4,
    explanation: "Cuando dividimos un círculo en 4 partes iguales, cada parte es un cuarto.",
  },
];

export const FRACTION_LEVELS: readonly FractionLevel[] = [
  {
    id: "facil",
    index: 0,
    title: "Fácil · Entero y mitad",
    description: "Reconoce el círculo entero y la mitad.",
  },
  {
    id: "medio",
    index: 1,
    title: "Medio · Mitades, tercios y cuartos",
    description: "Observa en cuántas partes iguales está dividido el círculo.",
  },
  {
    id: "avanzado",
    index: 2,
    title: "Avanzado · Completar el entero",
    description: "Descubre cuántas piezas iguales llenan el círculo entero.",
  },
];

export const FRACTION_ROUNDS: readonly FractionRound[] = [
  {
    id: "frac-f1",
    levelId: "facil",
    denominator: 1,
    highlightedCount: 1,
    prompt: "Mira el círculo completo de terracota. ¿Cómo se llama?",
    hint: "No tiene cortes: está completo de lado a lado.",
    correctOptionId: "entero",
    options: [
      { id: "entero", label: "Entero", notation: "1" },
      { id: "mitad", label: "Mitad", notation: "1/2" },
    ],
  },
  {
    id: "frac-f2",
    levelId: "facil",
    denominator: 2,
    highlightedCount: 1,
    prompt: "El círculo está partido en 2 piezas iguales y vemos una. ¿Cuál es?",
    hint: "Dos piezas iguales forman el círculo completo.",
    correctOptionId: "mitad",
    options: [
      { id: "entero", label: "Entero", notation: "1" },
      { id: "mitad", label: "Mitad", notation: "1/2" },
    ],
  },
  {
    id: "frac-f3",
    levelId: "facil",
    denominator: 2,
    highlightedCount: 2,
    prompt: "Si juntamos las 2 mitades juntas, ¿qué formamos?",
    hint: "Las dos mitades llenan todo el marco de madera.",
    correctOptionId: "entero",
    options: [
      { id: "mitad", label: "Una mitad", notation: "1/2" },
      { id: "entero", label: "Un entero", notation: "1" },
    ],
  },
  {
    id: "frac-m1",
    levelId: "medio",
    denominator: 2,
    highlightedCount: 1,
    prompt: "¿Qué fracción representa la pieza de color terracota?",
    hint: "El círculo tiene 2 espacios iguales y 1 está ocupado.",
    correctOptionId: "mitad",
    options: [
      { id: "mitad", label: "Mitad", notation: "1/2" },
      { id: "tercio", label: "Tercio", notation: "1/3" },
      { id: "cuarto", label: "Cuarto", notation: "1/4" },
    ],
  },
  {
    id: "frac-m2",
    levelId: "medio",
    denominator: 3,
    highlightedCount: 1,
    prompt: "¿Qué fracción representa esta pieza?",
    hint: "Cuenta los 3 espacios iguales dentro del marco.",
    correctOptionId: "tercio",
    options: [
      { id: "mitad", label: "Mitad", notation: "1/2" },
      { id: "tercio", label: "Tercio", notation: "1/3" },
      { id: "cuarto", label: "Cuarto", notation: "1/4" },
    ],
  },
  {
    id: "frac-m3",
    levelId: "medio",
    denominator: 4,
    highlightedCount: 1,
    prompt: "¿Qué fracción representa esta pieza?",
    hint: "El círculo se divide en 4 partes iguales como una cruz suave.",
    correctOptionId: "cuarto",
    options: [
      { id: "mitad", label: "Mitad", notation: "1/2" },
      { id: "tercio", label: "Tercio", notation: "1/3" },
      { id: "cuarto", label: "Cuarto", notation: "1/4" },
    ],
  },
  {
    id: "frac-a1",
    levelId: "avanzado",
    denominator: 2,
    highlightedCount: 1,
    prompt: "¿Cuántas piezas de 1/2 en total completan el círculo entero?",
    hint: "Observa el espacio lleno y el espacio libre del círculo.",
    correctOptionId: "2",
    options: [
      { id: "2", label: "2 piezas iguales", notation: "2 × 1/2" },
      { id: "3", label: "3 piezas iguales", notation: "3 × 1/2" },
      { id: "4", label: "4 piezas iguales", notation: "4 × 1/2" },
    ],
  },
  {
    id: "frac-a2",
    levelId: "avanzado",
    denominator: 3,
    highlightedCount: 1,
    prompt: "¿Cuántas piezas de 1/3 en total completan el círculo entero?",
    hint: "Cuenta todas las secciones iguales que caben en el círculo.",
    correctOptionId: "3",
    options: [
      { id: "2", label: "2 piezas iguales", notation: "2 × 1/3" },
      { id: "3", label: "3 piezas iguales", notation: "3 × 1/3" },
      { id: "4", label: "4 piezas iguales", notation: "4 × 1/3" },
    ],
  },
  {
    id: "frac-a3",
    levelId: "avanzado",
    denominator: 4,
    highlightedCount: 1,
    prompt: "¿Cuántas piezas de 1/4 en total completan el círculo entero?",
    hint: "Cuenta cada cuarto alrededor del centro del círculo.",
    correctOptionId: "4",
    options: [
      { id: "2", label: "2 piezas iguales", notation: "2 × 1/4" },
      { id: "3", label: "3 piezas iguales", notation: "3 × 1/4" },
      { id: "4", label: "4 piezas iguales", notation: "4 × 1/4" },
    ],
  },
];

export function getFractionRoundsForLevel(
  levelId: FractionLevelId,
): readonly FractionRound[] {
  return FRACTION_ROUNDS.filter((round) => round.levelId === levelId);
}

export function getPiecesToCompleteWhole(denominator: number): number {
  return Math.max(1, Math.round(denominator));
}

/**
 * Generates an SVG path string for a circular wedge sector starting at 12 o'clock (-90 deg).
 */
export function getFractionWedgePath(
  cx: number,
  cy: number,
  radius: number,
  startAngleDeg: number,
  endAngleDeg: number,
): string {
  const startRad = ((startAngleDeg - 90) * Math.PI) / 180;
  const endRad = ((endAngleDeg - 90) * Math.PI) / 180;
  const x1 = cx + radius * Math.cos(startRad);
  const y1 = cy + radius * Math.sin(startRad);
  const x2 = cx + radius * Math.cos(endRad);
  const y2 = cy + radius * Math.sin(endRad);
  const largeArcFlag = endAngleDeg - startAngleDeg > 180 ? 1 : 0;

  return `M ${cx.toFixed(2)} ${cy.toFixed(2)} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${radius.toFixed(2)} ${radius.toFixed(2)} 0 ${largeArcFlag} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`;
}

export function isCorrectFractionOption(
  roundId: string,
  optionId: string,
): boolean {
  const round = FRACTION_ROUNDS.find((item) => item.id === roundId);
  return round !== undefined && round.correctOptionId === optionId;
}
