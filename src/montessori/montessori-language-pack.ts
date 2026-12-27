/**
 * Pure domain datasets and validation helpers for Phase 3 (Language, Memory & Sensorial pack):
 * 1. Sílabas suaves (GentleSyllablesGame)
 * 2. Eco de campanas (BellEchoGame)
 * 3. Texturas del mundo (WorldTexturesGame)
 * 4. Opuestos ilustrados (OppositesGame)
 */

/* -------------------------------------------------------------------------- */
/* 1. Sílabas suaves                                                          */
/* -------------------------------------------------------------------------- */

export type SyllableLevel = "easy" | "medium";

export interface SyllableWord {
  id: string;
  word: string;
  firstSyllable: string;
  secondSyllable: string;
  emoji: string;
  clue: string;
  distractors: readonly [string, string];
}

export const GENTLE_SYLLABLE_WORDS: readonly SyllableWord[] = [
  {
    id: "mano",
    word: "MANO",
    firstSyllable: "MA",
    secondSyllable: "NO",
    emoji: "✋",
    clue: "Con ella saludamos, tocamos y dibujamos.",
    distractors: ["SA", "TO"],
  },
  {
    id: "luna",
    word: "LUNA",
    firstSyllable: "LU",
    secondSyllable: "NA",
    emoji: "🌙",
    clue: "Brilla despacito en el cielo de la noche.",
    distractors: ["PA", "BE"],
  },
  {
    id: "sopa",
    word: "SOPA",
    firstSyllable: "SO",
    secondSyllable: "PA",
    emoji: "🥣",
    clue: "Es tibia y la tomamos con cuchara.",
    distractors: ["NO", "SA"],
  },
  {
    id: "casa",
    word: "CASA",
    firstSyllable: "CA",
    secondSyllable: "SA",
    emoji: "🏠",
    clue: "El hogar donde vivimos y descansamos.",
    distractors: ["NA", "TO"],
  },
  {
    id: "pato",
    word: "PATO",
    firstSyllable: "PA",
    secondSyllable: "TO",
    emoji: "🦆",
    clue: "Nada tranquilo en el agua del estanque.",
    distractors: ["LU", "BE"],
  },
  {
    id: "nube",
    word: "NUBE",
    firstSyllable: "NU",
    secondSyllable: "BE",
    emoji: "☁️",
    clue: "Flota blanca y ligera arriba en el cielo.",
    distractors: ["MA", "SO"],
  },
  {
    id: "gato",
    word: "GATO",
    firstSyllable: "GA",
    secondSyllable: "TO",
    emoji: "🐱",
    clue: "Ronronea bajito y duerme al sol.",
    distractors: ["RO", "NA"],
  },
  {
    id: "rosa",
    word: "ROSA",
    firstSyllable: "RO",
    secondSyllable: "SA",
    emoji: "🌹",
    clue: "Una flor de pétalos suaves y aroma dulce.",
    distractors: ["CA", "PA"],
  },
];

export function getSyllableChoices(word: SyllableWord, level: SyllableLevel): string[] {
  const index = GENTLE_SYLLABLE_WORDS.findIndex((item) => item.id === word.id);
  const offset = index >= 0 ? index : 0;

  if (level === "easy") {
    const base = [word.secondSyllable, word.distractors[0], word.distractors[1]];
    const shift = offset % base.length;
    return [...base.slice(shift), ...base.slice(0, shift)];
  }

  const base = [
    word.firstSyllable,
    word.secondSyllable,
    word.distractors[0],
    word.distractors[1],
  ];
  const shift = (offset + 1) % base.length;
  return [...base.slice(shift), ...base.slice(0, shift)];
}

export function isCorrectSecondSyllable(wordId: string, candidate: string): boolean {
  const item = GENTLE_SYLLABLE_WORDS.find((entry) => entry.id === wordId);
  return item !== undefined && item.secondSyllable === candidate.trim().toUpperCase();
}

export function isCorrectSyllablePair(
  wordId: string,
  first: string,
  second: string,
): boolean {
  const item = GENTLE_SYLLABLE_WORDS.find((entry) => entry.id === wordId);
  return (
    item !== undefined &&
    item.firstSyllable === first.trim().toUpperCase() &&
    item.secondSyllable === second.trim().toUpperCase()
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Eco de campanas                                                         */
/* -------------------------------------------------------------------------- */

export type BellNoteId = "do" | "re" | "mi" | "sol" | "la";

export interface EchoBellNote {
  id: BellNoteId;
  label: string;
  frequencyHz: number;
  color: string;
}

export interface BellEchoLevel {
  index: number;
  id: string;
  title: string;
  noteCount: number;
  sequences: readonly (readonly BellNoteId[])[];
}

export const ECHO_BELL_NOTES: readonly EchoBellNote[] = [
  { id: "do", label: "Do", frequencyHz: 261.63, color: "#D98C6C" },
  { id: "re", label: "Re", frequencyHz: 293.66, color: "#D9AE5F" },
  { id: "mi", label: "Mi", frequencyHz: 329.63, color: "#7FA37C" },
  { id: "sol", label: "Sol", frequencyHz: 392.0, color: "#6E95A8" },
  { id: "la", label: "La", frequencyHz: 440.0, color: "#9E86AD" },
];

export const BELL_ECHO_LEVELS: readonly BellEchoLevel[] = [
  {
    index: 0,
    id: "two-notes",
    title: "2 notas",
    noteCount: 2,
    sequences: [
      ["do", "mi"],
      ["sol", "do"],
      ["re", "la"],
    ],
  },
  {
    index: 1,
    id: "three-notes",
    title: "3 notas",
    noteCount: 3,
    sequences: [
      ["do", "mi", "sol"],
      ["la", "sol", "mi"],
      ["re", "sol", "la"],
    ],
  },
  {
    index: 2,
    id: "four-notes",
    title: "4 notas",
    noteCount: 4,
    sequences: [
      ["do", "re", "mi", "sol"],
      ["sol", "mi", "re", "do"],
      ["do", "mi", "la", "sol"],
    ],
  },
];

export type EchoProgressStatus = "in_progress" | "completed" | "mismatch";

export function getEchoBellById(noteId: BellNoteId): EchoBellNote | undefined {
  return ECHO_BELL_NOTES.find((note) => note.id === noteId);
}

export function evaluateBellEchoInput(
  target: readonly BellNoteId[],
  entered: readonly BellNoteId[],
): EchoProgressStatus {
  if (entered.length > target.length) {
    return "mismatch";
  }
  for (let i = 0; i < entered.length; i += 1) {
    if (entered[i] !== target[i]) {
      return "mismatch";
    }
  }
  if (entered.length === target.length && target.length > 0) {
    return "completed";
  }
  return "in_progress";
}

/* -------------------------------------------------------------------------- */
/* 3. Texturas del mundo                                                      */
/* -------------------------------------------------------------------------- */

export type TextureId = "suave" | "aspero" | "duro" | "blando";

export interface TextureCategory {
  id: TextureId;
  label: string;
  emoji: string;
  description: string;
  tint: string;
}

export interface WorldTextureItem {
  id: string;
  label: string;
  emoji: string;
  textureId: TextureId;
  note: string;
}

export const WORLD_TEXTURES: readonly TextureCategory[] = [
  {
    id: "suave",
    label: "Suave",
    emoji: "☁️",
    description: "Acaricia la piel sin raspar",
    tint: "#F7F1E8",
  },
  {
    id: "aspero",
    label: "Áspero",
    emoji: "🌲",
    description: "Tiene relieve y raspa un poco",
    tint: "#EFE7DD",
  },
  {
    id: "duro",
    label: "Duro",
    emoji: "🪨",
    description: "Es firme y no se hunde al apretarlo",
    tint: "#E8EFF2",
  },
  {
    id: "blando",
    label: "Blando",
    emoji: "🛏️",
    description: "Se hunde despacio cuando lo aprietas",
    tint: "#EDF3EA",
  },
];

export const WORLD_TEXTURE_ITEMS: readonly WorldTextureItem[] = [
  {
    id: "algodon",
    label: "Algodón",
    emoji: "☁️",
    textureId: "suave",
    note: "El algodón es muy suave y ligero al tacto.",
  },
  {
    id: "corteza",
    label: "Corteza de árbol",
    emoji: "🌳",
    textureId: "aspero",
    note: "La corteza del árbol tiene surcos y se siente áspera.",
  },
  {
    id: "piedra",
    label: "Piedra",
    emoji: "🪨",
    textureId: "duro",
    note: "La piedra es firme y dura cuando la sostenemos.",
  },
  {
    id: "almohada",
    label: "Almohada",
    emoji: "🛏️",
    textureId: "blando",
    note: "La almohada es blanda y cómoda para descansar.",
  },
  {
    id: "pluma",
    label: "Pluma",
    emoji: "🪶",
    textureId: "suave",
    note: "La pluma roza la mano con muchísima suavidad.",
  },
  {
    id: "pina-pino",
    label: "Piña de pino",
    emoji: "🌲",
    textureId: "aspero",
    note: "La piña de pino tiene escamas rugosas y ásperas.",
  },
  {
    id: "madera",
    label: "Madera",
    emoji: "🪵",
    textureId: "duro",
    note: "La madera sólida es dura y resistente.",
  },
  {
    id: "plastilina",
    label: "Plastilina",
    emoji: "🎨",
    textureId: "blando",
    note: "La plastilina es blanda y toma la forma de tus manos.",
  },
];

export function getTextureCategory(textureId: TextureId): TextureCategory | undefined {
  return WORLD_TEXTURES.find((category) => category.id === textureId);
}

export function isCorrectTextureMatch(itemId: string, textureId: TextureId): boolean {
  const item = WORLD_TEXTURE_ITEMS.find((entry) => entry.id === itemId);
  return item !== undefined && item.textureId === textureId;
}

/* -------------------------------------------------------------------------- */
/* 4. Opuestos ilustrados                                                     */
/* -------------------------------------------------------------------------- */

export interface OppositeOption {
  id: string;
  label: string;
  emoji: string;
  caption: string;
}

export interface OppositeRound {
  id: string;
  promptWord: string;
  promptEmoji: string;
  promptCaption: string;
  oppositeId: string;
  oppositeWord: string;
  explanation: string;
  options: readonly [OppositeOption, OppositeOption, OppositeOption];
}

export const OPPOSITE_ROUNDS: readonly OppositeRound[] = [
  {
    id: "lleno-vacio",
    promptWord: "Lleno",
    promptEmoji: "🥛",
    promptCaption: "Vaso lleno",
    oppositeId: "vacio",
    oppositeWord: "Vacío",
    explanation: "Cuando un vaso ya no tiene agua, está vacío.",
    options: [
      { id: "vacio", label: "Vacío", emoji: "🫙", caption: "Frasco vacío" },
      { id: "nube", label: "Nube", emoji: "☁️", caption: "En el cielo" },
      { id: "hoja", label: "Hoja", emoji: "🍃", caption: "Del árbol" },
    ],
  },
  {
    id: "abierto-cerrado",
    promptWord: "Abierto",
    promptEmoji: "📖",
    promptCaption: "Libro abierto",
    oppositeId: "cerrado",
    oppositeWord: "Cerrado",
    explanation: "Abierto y cerrado son opuestos: abrimos para leer y cerramos al terminar.",
    options: [
      { id: "flor", label: "Flor", emoji: "🌸", caption: "Del jardín" },
      { id: "cerrado", label: "Cerrado", emoji: "📕", caption: "Libro cerrado" },
      { id: "sol", label: "Sol", emoji: "☀️", caption: "Brilla arriba" },
    ],
  },
  {
    id: "rapido-lento",
    promptWord: "Rápido",
    promptEmoji: "🐇",
    promptCaption: "Liebre rápida",
    oppositeId: "lento",
    oppositeWord: "Lento",
    explanation: "La liebre salta rápido y la tortuga camina lento y sereno.",
    options: [
      { id: "lento", label: "Lento", emoji: "🐢", caption: "Tortuga lenta" },
      { id: "casa", label: "Casa", emoji: "🏠", caption: "Hogar tranquilo" },
      { id: "pan", label: "Pan", emoji: "🍞", caption: "De la mesa" },
    ],
  },
  {
    id: "grande-pequeno",
    promptWord: "Grande",
    promptEmoji: "🐘",
    promptCaption: "Elefante grande",
    oppositeId: "pequeno",
    oppositeWord: "Pequeño",
    explanation: "El elefante es grande y el ratón es pequeño.",
    options: [
      { id: "barco", label: "Barco", emoji: "⛵", caption: "En el agua" },
      { id: "arbol", label: "Árbol", emoji: "🌳", caption: "En el bosque" },
      { id: "pequeno", label: "Pequeño", emoji: "🐁", caption: "Ratón pequeño" },
    ],
  },
  {
    id: "dia-noche",
    promptWord: "Día",
    promptEmoji: "☀️",
    promptCaption: "Día con sol",
    oppositeId: "noche",
    oppositeWord: "Noche",
    explanation: "En el día sale el sol y en la noche descansa el cielo con la luna.",
    options: [
      { id: "noche", label: "Noche", emoji: "🌙", caption: "Noche con luna" },
      { id: "manzana", label: "Manzana", emoji: "🍎", caption: "Fruta dulce" },
      { id: "tambor", label: "Tambor", emoji: "🥁", caption: "Hace música" },
    ],
  },
  {
    id: "caliente-frio",
    promptWord: "Caliente",
    promptEmoji: "☕",
    promptCaption: "Taza caliente",
    oppositeId: "frio",
    oppositeWord: "Frío",
    explanation: "El té tibio está caliente y el hielo se siente frío.",
    options: [
      { id: "pluma", label: "Pluma", emoji: "🪶", caption: "Muy ligera" },
      { id: "frio", label: "Frío", emoji: "🧊", caption: "Hielo frío" },
      { id: "campana", label: "Campana", emoji: "🔔", caption: "Suena suave" },
    ],
  },
];

export function isCorrectOpposite(roundId: string, optionId: string): boolean {
  const round = OPPOSITE_ROUNDS.find((entry) => entry.id === roundId);
  return round !== undefined && round.oppositeId === optionId;
}
