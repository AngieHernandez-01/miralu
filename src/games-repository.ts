import { EXTRA_SAMPLE_FAMILY_GAMES } from "./montessori/family-games-extra";
import { BATCH2_SAMPLE_FAMILY_GAMES } from "./montessori/family-games-batch2";
import { BATCH3_SAMPLE_FAMILY_GAMES } from "./montessori/family-games-batch3";

const FAMILY_GAMES_STORAGE_KEY = "miralu.games.family.v1";
const DISABLED_BUILTIN_STORAGE_KEY = "miralu.games.disabled-builtin.v1";

export type BuiltinGameId =
  | "calm-canvas"
  | "three-period-lesson"
  | "nature-cycles"
  | "color-grading"
  | "montessori-bells"
  | "calm-breathing"
  | "pink-tower"
  | "sandpaper-trace"
  | "practical-life"
  | "counting-seeds"
  | "phonics-letters"
  | "pattern-sequence"
  | "memory-pairs"
  | "shape-inset"
  | "color-sorting"
  | "wooden-puzzle"
  | "float-sink"
  | "land-water-air"
  | "living-nonliving"
  | "nature-sounds"
  | "table-setting"
  | "seasons-wheel"
  | "more-less-equal"
  | "gentle-subtraction"
  | "odd-one-out"
  | "tray-memory"
  | "movable-alphabet"
  | "plant-parts"
  | "animal-homes"
  | "shadow-match"
  | "solar-system"
  | "moon-phases"
  | "photosynthesis-lab"
  | "metamorphosis-journey"
  | "animal-coverings"
  | "earth-treasures"
  | "human-body"
  | "five-senses"
  | "healthy-plate"
  | "rhyming-words"
  | "symmetry-art"
  | "day-routine"
  | "number-rods"
  | "golden-beads"
  | "apple-addition"
  | "story-sequence"
  | "size-weight-sort"
  | "food-chain"
  | "vertebrates-sort"
  | "planet-order"
  | "water-cycle"
  | "tree-flower-parts"
  | "gentle-syllables"
  | "bell-echo"
  | "world-textures"
  | "illustrated-opposites"
  | "weather-dress"
  | "plant-care"
  | "wooden-mosaic"
  | "emotions-corner"
  | "continents-map"
  | "musical-instruments"
  | "clock-hours"
  | "fraction-circles"
  | "seed-to-table"
  | "recycling-sort"
  | "animal-tracks"
  | "color-mixing"
  | "compass-directions"
  | "animal-families"
  | "transport-paths"
  | "rhythm-clap"
  | "tool-helpers"
  | "night-constellations"
  | "breathing-shapes";

export type BuiltinAreaGroup =
  | "math-logic"
  | "literacy"
  | "science"
  | "sensorial"
  | "calm-life"
  | "art";

export const BUILTIN_AREA_FILTERS: readonly { id: "all" | BuiltinAreaGroup; label: string }[] = [
  { id: "all", label: "Todas" },
  { id: "math-logic", label: "Matemáticas y lógica" },
  { id: "literacy", label: "Lenguaje y letras" },
  { id: "science", label: "Ciencia y astronomía" },
  { id: "sensorial", label: "Sensorial y memoria" },
  { id: "calm-life", label: "Vida práctica y calma" },
  { id: "art", label: "Arte y espacio" },
];

export type BuiltinDifficulty = "easy" | "medium" | "advanced";

export const BUILTIN_DIFFICULTY_FILTERS: readonly { id: "all" | BuiltinDifficulty; label: string }[] = [
  { id: "all", label: "Todos los niveles" },
  { id: "easy", label: "Fácil · 2–3" },
  { id: "medium", label: "Medio · 3–4" },
  { id: "advanced", label: "Avanzado · 4–6" },
];

export const BUILTIN_DIFFICULTY_LABELS: Readonly<Record<BuiltinDifficulty, string>> = {
  easy: "Fácil",
  medium: "Medio",
  advanced: "Avanzado",
};

export interface BuiltinGameMetadata {
  id: BuiltinGameId;
  areaGroup: BuiltinAreaGroup;
  area: string;
  title: string;
  subtitle: string;
  badge: string;
  difficulty: BuiltinDifficulty;
  hasLevels?: boolean;
  tone: "terracotta" | "sage" | "sky" | "honey" | "plum";
}

export const MONTESSORI_GAME_CATALOG: readonly BuiltinGameMetadata[] = [
  {
    id: "calm-canvas",
    areaGroup: "art",
    area: "Arte y motricidad",
    title: "Libro de colorear",
    subtitle: "Colorea croquis con 1 toque o pinta con crayón, acuarela y sellos",
    badge: "5 croquis + hoja libre",
    difficulty: "easy",
    hasLevels: true,
    tone: "honey",
  },
  {
    id: "three-period-lesson",
    areaGroup: "literacy",
    area: "Lenguaje · Montessori",
    title: "Tarjetas en 3 pasos",
    subtitle: "Aprende vocabulario real al estilo Montessori: nombrar, reconocer y recordar",
    badge: "30 colecciones · 3 pasos",
    difficulty: "medium",
    hasLevels: true,
    tone: "plum",
  },
  {
    id: "nature-cycles",
    areaGroup: "science",
    area: "Ciencia y naturaleza",
    title: "Ciclos de la naturaleza",
    subtitle: "Ordena cómo crecen las plantas, las mariposas y el agua",
    badge: "3 ciclos · 4 etapas",
    difficulty: "medium",
    hasLevels: true,
    tone: "sage",
  },
  {
    id: "color-grading",
    areaGroup: "sensorial",
    area: "Sensorial · Caja III",
    title: "Degradado de tonos",
    subtitle: "Ordena tablillas del mismo color del tono más claro al más oscuro",
    badge: "3 paletas · 4 y 5 tonos",
    difficulty: "medium",
    hasLevels: true,
    tone: "terracotta",
  },
  {
    id: "montessori-bells",
    areaGroup: "sensorial",
    area: "Auditivo y música",
    title: "Campanas Montessori",
    subtitle: "Escucha notas suaves para emparejar sonidos o tocar libremente",
    badge: "Emparejar + tocar libre",
    difficulty: "medium",
    hasLevels: true,
    tone: "honey",
  },
  {
    id: "calm-breathing",
    areaGroup: "calm-life",
    area: "Calma y respiración",
    title: "Respira con la nube",
    subtitle: "Acompaña a una nube suave con tres respiraciones a tu ritmo",
    badge: "3 respiraciones suaves",
    difficulty: "easy",
    tone: "sky",
  },
  {
    id: "pink-tower",
    areaGroup: "sensorial",
    area: "Sensorial · Clásico",
    title: "La Torre Rosa",
    subtitle: "Ordena bloques de madera del más grande al más pequeño",
    badge: "3 niveles · 4, 6 y 8 bloques",
    difficulty: "easy",
    hasLevels: true,
    tone: "terracotta",
  },
  {
    id: "sandpaper-trace",
    areaGroup: "literacy",
    area: "Pre-escritura",
    title: "Letras y números de lija",
    subtitle: "Traza vocales y números gigantes con el dedo y voz guía",
    badge: "Vocales + 1 al 5",
    difficulty: "medium",
    hasLevels: true,
    tone: "plum",
  },
  {
    id: "practical-life",
    areaGroup: "calm-life",
    area: "Vida práctica",
    title: "¿Dónde va cada cosa?",
    subtitle: "Ordena objetos cotidianos entre cocina, jardín y habitación",
    badge: "9 objetos · Orden diario",
    difficulty: "easy",
    tone: "sage",
  },
  {
    id: "counting-seeds",
    areaGroup: "math-logic",
    area: "Matemáticas",
    title: "Contar con semillas",
    subtitle: "Asocia números con cantidades reales y haz primeras sumas",
    badge: "3 niveles · 1–10 y sumas",
    difficulty: "medium",
    hasLevels: true,
    tone: "sage",
  },
  {
    id: "phonics-letters",
    areaGroup: "literacy",
    area: "Lenguaje",
    title: "Vocales y letras",
    subtitle: "Escucha y arrastra la letra inicial de cada palabra ilustrada",
    badge: "Vocales + consonantes",
    difficulty: "medium",
    hasLevels: true,
    tone: "plum",
  },
  {
    id: "pattern-sequence",
    areaGroup: "math-logic",
    area: "Lógica",
    title: "Secuencias y patrones",
    subtitle: "Descubre el orden que se repite y completa la serie",
    badge: "3 niveles · AB, AAB, ABC",
    difficulty: "advanced",
    hasLevels: true,
    tone: "sky",
  },
  {
    id: "memory-pairs",
    areaGroup: "sensorial",
    area: "Memoria",
    title: "Memorama de naturaleza",
    subtitle: "Encuentra los pares iguales de tarjetas de madera",
    badge: "3 niveles · 3, 4 y 6 pares",
    difficulty: "medium",
    hasLevels: true,
    tone: "sage",
  },
  {
    id: "wooden-puzzle",
    areaGroup: "art",
    area: "Espacial",
    title: "Rompecabezas de madera",
    subtitle: "Arrastra las piezas para armar ilustraciones completas",
    badge: "Mariposa · Jardín",
    difficulty: "easy",
    hasLevels: true,
    tone: "sky",
  },
  {
    id: "shape-inset",
    areaGroup: "sensorial",
    area: "Sensorial",
    title: "Encaje de formas",
    subtitle: "Encaja figuras en siluetas y arma dibujos en modo experto",
    badge: "Fácil a Experto · Armar figuras",
    difficulty: "easy",
    hasLevels: true,
    tone: "terracotta",
  },
  {
    id: "color-sorting",
    areaGroup: "sensorial",
    area: "Sensorial",
    title: "Clasificar colores",
    subtitle: "Arrastra cada ficha hacia su cuenco de color",
    badge: "3 niveles · 3 y 5 colores",
    difficulty: "easy",
    hasLevels: true,
    tone: "terracotta",
  },
  {
    id: "float-sink",
    areaGroup: "science",
    area: "Ciencia sensorial",
    title: "¿Flota o se hunde?",
    subtitle: "Observa con calma qué objetos flotan sobre el agua y cuáles bajan al fondo",
    badge: "3 niveles · Agua",
    difficulty: "medium",
    hasLevels: true,
    tone: "sky",
  },
  {
    id: "land-water-air",
    areaGroup: "science",
    area: "Geografía · Montessori",
    title: "Tierra, agua o aire",
    subtitle: "Clasifica animales y transportes en las tres bandejas clásicas",
    badge: "3 niveles · 3 medios",
    difficulty: "medium",
    hasLevels: true,
    tone: "sage",
  },
  {
    id: "living-nonliving",
    areaGroup: "science",
    area: "Botánica y zoología",
    title: "¿Vivo o no vivo?",
    subtitle: "Distingue seres vivos que crecen de objetos cotidianos",
    badge: "3 niveles · Observación",
    difficulty: "medium",
    hasLevels: true,
    tone: "sage",
  },
  {
    id: "nature-sounds",
    areaGroup: "sensorial",
    area: "Escucha atenta",
    title: "Sonidos de la naturaleza",
    subtitle: "Escucha pistas suaves y descubre la lluvia, el viento o el pajarito",
    badge: "5 sonidos tranquilos",
    difficulty: "easy",
    tone: "honey",
  },
  {
    id: "table-setting",
    areaGroup: "calm-life",
    area: "Vida práctica",
    title: "Ponemos la mesa",
    subtitle: "Coloca plato, vaso, cubiertos y servilleta sobre el mantel Montessori",
    badge: "3 niveles · Autonomía",
    difficulty: "easy",
    hasLevels: true,
    tone: "terracotta",
  },
  {
    id: "seasons-wheel",
    areaGroup: "science",
    area: "Cultura y naturaleza",
    title: "Las cuatro estaciones",
    subtitle: "Descubre flores, sol, hojas doradas y lluvia en cada estación del año",
    badge: "3 niveles · 4 estaciones",
    difficulty: "medium",
    hasLevels: true,
    tone: "plum",
  },
  {
    id: "more-less-equal",
    areaGroup: "math-logic",
    area: "Matemáticas · Comparación",
    title: "Más, menos o igual",
    subtitle: "Compara dos bandejas de madera y descubre dónde hay mayor cantidad",
    badge: "3 niveles · Sentido numérico",
    difficulty: "medium",
    hasLevels: true,
    tone: "sage",
  },
  {
    id: "gentle-subtraction",
    areaGroup: "math-logic",
    area: "Matemáticas · Restas",
    title: "Quitar y contar",
    subtitle: "Resuelve primeras restas visuales con frutas y hojas del jardín",
    badge: "3 niveles · Restas suaves",
    difficulty: "advanced",
    hasLevels: true,
    tone: "honey",
  },
  {
    id: "odd-one-out",
    areaGroup: "math-logic",
    area: "Lógica · Atributos",
    title: "¿Cuál es diferente?",
    subtitle: "Observa tarjetas y encuentra cuál pertenece a otro grupo",
    badge: "3 niveles · Razonamiento",
    difficulty: "medium",
    hasLevels: true,
    tone: "sky",
  },
  {
    id: "tray-memory",
    areaGroup: "sensorial",
    area: "Memoria visual",
    title: "¿Qué falta en la bandeja?",
    subtitle: "Observa los objetos Montessori, cubre la bandeja y recuerda cuál falta",
    badge: "3 niveles · Atención",
    difficulty: "advanced",
    hasLevels: true,
    tone: "plum",
  },
  {
    id: "movable-alphabet",
    areaGroup: "literacy",
    area: "Lenguaje · Montessori",
    title: "Alfabeto móvil",
    subtitle: "Forma palabras reales con vocales azules y consonantes terracota",
    badge: "3 niveles · 3 a 5 letras",
    difficulty: "advanced",
    hasLevels: true,
    tone: "terracotta",
  },
  {
    id: "plant-parts",
    areaGroup: "science",
    area: "Biología · Botánica",
    title: "Partes de la planta",
    subtitle: "Descubre qué hacen la raíz, el tallo, la hoja y la flor",
    badge: "3 niveles · Botánica",
    difficulty: "medium",
    hasLevels: true,
    tone: "sage",
  },
  {
    id: "animal-homes",
    areaGroup: "science",
    area: "Biología · Zoología",
    title: "¿Dónde vive cada animal?",
    subtitle: "Acompaña a cada animal a su hogar: bosque, mar, granja o nido",
    badge: "3 niveles · Hábitats",
    difficulty: "easy",
    hasLevels: true,
    tone: "sky",
  },
  {
    id: "shadow-match",
    areaGroup: "art",
    area: "Visoespacial",
    title: "Sombras y siluetas",
    subtitle: "Observa el contorno de la sombra y encuentra la figura exacta",
    badge: "3 niveles · Percepción",
    difficulty: "medium",
    hasLevels: true,
    tone: "honey",
  },
  {
    id: "solar-system",
    areaGroup: "science",
    area: "Astronomía",
    title: "El sistema solar",
    subtitle: "Descubre el Sol, la Tierra, la Luna, Saturno y las estrellas",
    badge: "3 niveles · Espacio",
    difficulty: "advanced",
    hasLevels: true,
    tone: "sky",
  },
  {
    id: "moon-phases",
    areaGroup: "science",
    area: "Astronomía · Cielo",
    title: "Las fases de la luna",
    subtitle: "Ordena el ciclo lunar desde luna nueva hasta cuarto menguante",
    badge: "3 niveles · Ciclo lunar",
    difficulty: "advanced",
    hasLevels: true,
    tone: "plum",
  },
  {
    id: "photosynthesis-lab",
    areaGroup: "science",
    area: "Biología · Fotosíntesis",
    title: "¿Cómo come una planta?",
    subtitle: "Combina agua, luz del sol y aire limpio para ver florecer una planta",
    badge: "3 elementos · Fotosíntesis",
    difficulty: "advanced",
    tone: "sage",
  },
  {
    id: "metamorphosis-journey",
    areaGroup: "science",
    area: "Biología · Metamorfosis",
    title: "Metamorfosis: rana y mariposa",
    subtitle: "Ordena las cuatro etapas de transformación de la mariposa y la rana",
    badge: "2 ciclos · 4 etapas",
    difficulty: "advanced",
    tone: "terracotta",
  },
  {
    id: "animal-coverings",
    areaGroup: "science",
    area: "Zoología · Montessori",
    title: "Pelo, plumas o escamas",
    subtitle: "Clasifica animales reales según cómo está protegido su cuerpo",
    badge: "3 niveles · 3 grupos",
    difficulty: "medium",
    hasLevels: true,
    tone: "honey",
  },
  {
    id: "earth-treasures",
    areaGroup: "science",
    area: "Ciencias de la Tierra",
    title: "Tesoros de la Tierra",
    subtitle: "Explora montañas, ríos, nubes y bosques de nuestro planeta",
    badge: "3 niveles · 4 esferas",
    difficulty: "advanced",
    hasLevels: true,
    tone: "sky",
  },
  {
    id: "human-body",
    areaGroup: "science",
    area: "Biología · Cuerpo",
    title: "Nuestro cuerpo",
    subtitle: "Descubre qué hacen los ojos, los oídos, las manos, la nariz y el corazón",
    badge: "3 niveles · Cuerpo",
    difficulty: "easy",
    hasLevels: true,
    tone: "terracotta",
  },
  {
    id: "five-senses",
    areaGroup: "sensorial",
    area: "Sensorial · 5 sentidos",
    title: "Los cinco sentidos",
    subtitle: "Relaciona vista, oído, olfato, gusto y tacto con experiencias reales",
    badge: "3 niveles · 5 sentidos",
    difficulty: "easy",
    hasLevels: true,
    tone: "honey",
  },
  {
    id: "healthy-plate",
    areaGroup: "calm-life",
    area: "Vida práctica · Nutrición",
    title: "Mi plato de colores",
    subtitle: "Arma una merienda equilibrada con fruta, verdura, cereal y agua fresca",
    badge: "3 niveles · Salud",
    difficulty: "easy",
    hasLevels: true,
    tone: "sage",
  },
  {
    id: "rhyming-words",
    areaGroup: "literacy",
    area: "Lenguaje · Rimas",
    title: "Palabras que riman",
    subtitle: "Escucha el sonido final y une rimas suaves como gato-pato o sol-caracol",
    badge: "3 niveles · Fonética",
    difficulty: "advanced",
    hasLevels: true,
    tone: "plum",
  },
  {
    id: "symmetry-art",
    areaGroup: "art",
    area: "Arte · Geometría",
    title: "Simetría en la naturaleza",
    subtitle: "Completa formas espejo observando mariposas, flores, hojas y estrellas",
    badge: "3 niveles · Simetría",
    difficulty: "medium",
    hasLevels: true,
    tone: "sky",
  },
  {
    id: "day-routine",
    areaGroup: "calm-life",
    area: "Vida práctica · Ritmo",
    title: "Mi día en orden",
    subtitle: "Ordena los momentos tranquilos del día desde despertar hasta dormir",
    badge: "4 momentos · Rutina",
    difficulty: "easy",
    tone: "honey",
  },
  {
    id: "number-rods",
    areaGroup: "math-logic",
    area: "Matemáticas · Montessori",
    title: "Barras rojas y azules",
    subtitle: "Descubre longitudes y números del 1 al 10 con barras clásicas de madera",
    badge: "3 niveles · 1 al 10",
    difficulty: "medium",
    hasLevels: true,
    tone: "terracotta",
  },
  {
    id: "golden-beads",
    areaGroup: "math-logic",
    area: "Matemáticas · Decimal",
    title: "Perlas doradas: unidades y decenas",
    subtitle: "Arma decenas y unidades visuales con barras de 10 y perlas sueltas",
    badge: "3 niveles · Decenas",
    difficulty: "advanced",
    hasLevels: true,
    tone: "honey",
  },
  {
    id: "apple-addition",
    areaGroup: "math-logic",
    area: "Matemáticas · Sumas",
    title: "Sumas con manzanas",
    subtitle: "Reúne canastas de manzanas y descubre cuánto hay en total con calma",
    badge: "3 niveles · Sumas suaves",
    difficulty: "medium",
    hasLevels: true,
    tone: "sage",
  },
  {
    id: "story-sequence",
    areaGroup: "math-logic",
    area: "Lógica · Secuencias",
    title: "¿Qué sigue en la historia?",
    subtitle: "Ordena pequeñas historias cotidianas de 3 y 4 pasos paso a paso",
    badge: "3 historias · Orden lógico",
    difficulty: "medium",
    tone: "sky",
  },
  {
    id: "size-weight-sort",
    areaGroup: "math-logic",
    area: "Lógica · Medición",
    title: "Clasificar por tamaño y peso",
    subtitle: "Compara grande, mediano y pequeño, y descubre qué es ligero o pesado",
    badge: "2 modos · Comparar",
    difficulty: "easy",
    hasLevels: true,
    tone: "terracotta",
  },
  {
    id: "food-chain",
    areaGroup: "science",
    area: "Biología · Naturaleza",
    title: "Cadena suave de la naturaleza",
    subtitle: "Acompaña cómo el sol, las plantas y los animales se cuidan en cadena",
    badge: "2 cadenas · 4 pasos",
    difficulty: "medium",
    hasLevels: true,
    tone: "sage",
  },
  {
    id: "vertebrates-sort",
    areaGroup: "science",
    area: "Zoología · Montessori",
    title: "Vertebrados e invertebrados",
    subtitle: "Descubre qué animales tienen columna y cuáles no con datos curiosos",
    badge: "8 animales · 2 grupos",
    difficulty: "advanced",
    tone: "sky",
  },
  {
    id: "planet-order",
    areaGroup: "science",
    area: "Astronomía · Planetas",
    title: "Planetas cercanos y lejanos",
    subtitle: "Ordena los planetas desde el Sol explorando nuestro sistema solar",
    badge: "2 niveles · 4 y 8 planetas",
    difficulty: "advanced",
    hasLevels: true,
    tone: "plum",
  },
  {
    id: "water-cycle",
    areaGroup: "science",
    area: "Ciencias de la Tierra",
    title: "El ciclo del agua interactivo",
    subtitle: "Sigue el viaje del agua: sol, vapor, nube con lluvia y río hasta el mar",
    badge: "4 etapas · Agua",
    difficulty: "medium",
    tone: "sky",
  },
  {
    id: "tree-flower-parts",
    areaGroup: "science",
    area: "Botánica · Árbol y flor",
    title: "Partes de la flor y el árbol",
    subtitle: "Explora raíces, tronco, ramas, hojas, copa y pétalos con pistas claras",
    badge: "6 partes · Botánica",
    difficulty: "medium",
    tone: "sage",
  },
  {
    id: "gentle-syllables",
    areaGroup: "literacy",
    area: "Lenguaje · Sílabas",
    title: "Sílabas suaves",
    subtitle: "Une dos sílabas con voz guiada para formar palabras cotidianas",
    badge: "2 niveles · 8 palabras",
    difficulty: "medium",
    hasLevels: true,
    tone: "plum",
  },
  {
    id: "bell-echo",
    areaGroup: "sensorial",
    area: "Auditivo · Memoria",
    title: "Eco de campanas",
    subtitle: "Escucha secuencias pentatónicas suaves y repite las notas a tu ritmo",
    badge: "3 niveles · 2 a 4 notas",
    difficulty: "medium",
    hasLevels: true,
    tone: "honey",
  },
  {
    id: "world-textures",
    areaGroup: "sensorial",
    area: "Sensorial · Tacto",
    title: "Texturas del mundo",
    subtitle: "Clasifica materiales reales entre suave, áspero, duro y blando",
    badge: "4 texturas · 8 objetos",
    difficulty: "easy",
    tone: "terracotta",
  },
  {
    id: "illustrated-opposites",
    areaGroup: "literacy",
    area: "Lenguaje · Vocabulario",
    title: "Opuestos ilustrados",
    subtitle: "Encuentra parejas opuestas como lleno y vacío o abierto y cerrado",
    badge: "6 parejas · Opuestos",
    difficulty: "easy",
    tone: "sky",
  },
  {
    id: "weather-dress",
    areaGroup: "calm-life",
    area: "Vida práctica · Clima",
    title: "Vestirse según el clima",
    subtitle: "Elige la ropa cómoda para días de sol, lluvia o frío con autonomía",
    badge: "3 climas · Cuidado",
    difficulty: "easy",
    tone: "sky",
  },
  {
    id: "plant-care",
    areaGroup: "calm-life",
    area: "Vida práctica · Botánica",
    title: "Cuidar nuestra planta",
    subtitle: "Sigue la rutina tranquila para observar, regar y cuidar una plantita",
    badge: "4 pasos · Cuidado diario",
    difficulty: "easy",
    tone: "sage",
  },
  {
    id: "wooden-mosaic",
    areaGroup: "art",
    area: "Arte · Espacial",
    title: "Mosaicos de madera",
    subtitle: "Copia patrones de colores Montessori en cuadrículas de 2×2 y 3×3",
    badge: "3 niveles · 2×2 y 3×3",
    difficulty: "medium",
    hasLevels: true,
    tone: "terracotta",
  },
  {
    id: "emotions-corner",
    areaGroup: "calm-life",
    area: "Emociones y calma",
    title: "Rincón de emociones",
    subtitle: "Reconoce cómo se siente un personaje y elige una forma amable de acompañarlo",
    badge: "5 emociones · Empatía",
    difficulty: "easy",
    tone: "plum",
  },
  {
    id: "continents-map",
    areaGroup: "science",
    area: "Geografía · Montessori",
    title: "Los continentes de colores",
    subtitle: "Explora el mapa Montessori de continentes y acompaña animales a su hogar",
    badge: "2 niveles · 6 continentes",
    difficulty: "medium",
    hasLevels: true,
    tone: "sage",
  },
  {
    id: "musical-instruments",
    areaGroup: "sensorial",
    area: "Música · Familias",
    title: "Familia de instrumentos",
    subtitle: "Escucha timbres suaves y clasifica instrumentos de cuerda, viento y percusión",
    badge: "2 niveles · 9 instrumentos",
    difficulty: "easy",
    hasLevels: true,
    tone: "honey",
  },
  {
    id: "clock-hours",
    areaGroup: "math-logic",
    area: "Matemáticas · Reloj",
    title: "El reloj del día",
    subtitle: "Lee horas en punto y medias horas en un reloj de madera vinculado a tu rutina",
    badge: "3 niveles · Horas",
    difficulty: "medium",
    hasLevels: true,
    tone: "sky",
  },
  {
    id: "fraction-circles",
    areaGroup: "math-logic",
    area: "Matemáticas · Fracciones",
    title: "Círculos de fracciones",
    subtitle: "Descubre enteros, mitades, tercios y cuartos con círculos Montessori",
    badge: "3 niveles · Fracciones",
    difficulty: "advanced",
    hasLevels: true,
    tone: "terracotta",
  },
  {
    id: "seed-to-table",
    areaGroup: "calm-life",
    area: "Vida práctica · Huerto",
    title: "Del campo a la mesa",
    subtitle: "Descubre de dónde viene cada alimento natural: trigo, árbol, tierra y abejas",
    badge: "2 niveles · 6 alimentos",
    difficulty: "easy",
    hasLevels: true,
    tone: "sage",
  },
  {
    id: "recycling-sort",
    areaGroup: "calm-life",
    area: "Vida práctica · Ecología",
    title: "Cuidamos la Tierra",
    subtitle: "Separa composta orgánica, papel limpio y envases reutilizables con calma",
    badge: "2 niveles · 3 canastas",
    difficulty: "easy",
    hasLevels: true,
    tone: "sage",
  },
  {
    id: "animal-tracks",
    areaGroup: "science",
    area: "Zoología · Observación",
    title: "Huellas en el bosque",
    subtitle: "Observa huellas ilustradas en el sendero y descubre qué animal pasó",
    badge: "2 niveles · 6 huellas",
    difficulty: "medium",
    hasLevels: true,
    tone: "honey",
  },
  {
    id: "color-mixing",
    areaGroup: "art",
    area: "Arte · Acuarela",
    title: "Mezcla de colores",
    subtitle: "Combina gotitas de pintura Montessori para descubrir tonos secundarios y suaves",
    badge: "2 niveles · 6 mezclas",
    difficulty: "medium",
    hasLevels: true,
    tone: "terracotta",
  },
  {
    id: "compass-directions",
    areaGroup: "math-logic",
    area: "Espacial · Orientación",
    title: "Arriba, abajo, izquierda y derecha",
    subtitle: "Ubica elementos del paisaje natural alrededor de un árbol central",
    badge: "3 niveles · Direcciones",
    difficulty: "easy",
    hasLevels: true,
    tone: "sky",
  },
  {
    id: "animal-families",
    areaGroup: "science",
    area: "Zoología · Familias",
    title: "Mamás, papás y crías",
    subtitle: "Acompaña a terneros, pollitos, patitos y corderitos con su familia",
    badge: "2 niveles · 6 familias",
    difficulty: "easy",
    hasLevels: true,
    tone: "sage",
  },
  {
    id: "transport-paths",
    areaGroup: "calm-life",
    area: "Comunidad · Viajes",
    title: "Caminos y transportes",
    subtitle: "Relaciona tren, barco, bicicleta y avión con su ruta natural",
    badge: "2 niveles · 6 rutas",
    difficulty: "easy",
    hasLevels: true,
    tone: "sky",
  },
  {
    id: "rhythm-clap",
    areaGroup: "sensorial",
    area: "Música · Ritmo",
    title: "Ritmos con palmas",
    subtitle: "Escucha pulsos suaves de madera y repítelos a tu propio paso",
    badge: "3 niveles · 3 a 5 pulsos",
    difficulty: "medium",
    hasLevels: true,
    tone: "honey",
  },
  {
    id: "tool-helpers",
    areaGroup: "calm-life",
    area: "Comunidad · Oficios",
    title: "Oficios y herramientas",
    subtitle: "Descubre qué herramienta usa jardinero, panadera, doctora y carpintero",
    badge: "2 niveles · 6 oficios",
    difficulty: "easy",
    hasLevels: true,
    tone: "terracotta",
  },
  {
    id: "night-constellations",
    areaGroup: "science",
    area: "Astronomía · Estrellas",
    title: "Estrellas y constelaciones",
    subtitle: "Observa estrellas unidas en el cielo nocturno y descubre qué figura forman",
    badge: "2 niveles · 5 figuras",
    difficulty: "medium",
    hasLevels: true,
    tone: "plum",
  },
  {
    id: "breathing-shapes",
    areaGroup: "calm-life",
    area: "Calma · Respiración",
    title: "Respirar con formas",
    subtitle: "Sigue un triángulo, cuadrado o estrella para inhalar y exhalar en paz",
    badge: "3 figuras · Calma",
    difficulty: "easy",
    hasLevels: true,
    tone: "sky",
  },
];

export type FamilyGameKind = "quiz" | "pairs" | "baskets";

export interface QuizOption {
  id: string;
  label: string;
  emoji: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: readonly QuizOption[];
  correctOptionId: string;
}

export interface PairItem {
  id: string;
  leftLabel: string;
  leftEmoji: string;
  rightLabel: string;
  rightEmoji: string;
}

export interface BasketDefinition {
  label: string;
  emoji: string;
}

export interface BasketSortItem {
  id: string;
  label: string;
  emoji: string;
  basket: "A" | "B";
}

interface FamilyGameBase {
  id: string;
  title: string;
  description?: string;
  relatedVideoId?: string;
  profileIds: readonly string[];
  origin: "sample" | "family";
  createdAt: number;
}

export interface FamilyQuizGame extends FamilyGameBase {
  kind: "quiz";
  questions: readonly QuizQuestion[];
}

export interface FamilyPairsGame extends FamilyGameBase {
  kind: "pairs";
  pairs: readonly PairItem[];
}

export interface FamilyBasketsGame extends FamilyGameBase {
  kind: "baskets";
  basketA: BasketDefinition;
  basketB: BasketDefinition;
  items: readonly BasketSortItem[];
}

export type FamilyGame = FamilyQuizGame | FamilyPairsGame | FamilyBasketsGame;

export type SaveFamilyGameInput =
  | (Omit<FamilyQuizGame, "id" | "origin" | "createdAt"> & { id?: string })
  | (Omit<FamilyPairsGame, "id" | "origin" | "createdAt"> & { id?: string })
  | (Omit<FamilyBasketsGame, "id" | "origin" | "createdAt"> & { id?: string });

export const GAME_EMOJI_CHOICES: readonly string[] = [
  "🌱", "🌸", "🦋", "🐛", "☀️", "🌧️", "☁️", "🌙",
  "⭐", "🐝", "🐶", "🐱", "🐸", "🐄", "🐦", "🐢",
  "🍎", "🍌", "🍓", "🥕", "🍞", "🥛", "☂️", "🏠",
  "🛏️", "🧸", "🎨", "📚", "🪵", "🔵", "🔺", "🟩",
];

export const SAMPLE_FAMILY_GAMES: readonly FamilyGame[] = [
  {
    id: "sample-quiz-lulo",
    kind: "quiz",
    title: "¿Qué escuchó Lulo el caracol?",
    description: "Preguntas tiernas para conversar después del cuento de Lulo.",
    relatedVideoId: "miralu-story-lulo",
    profileIds: [],
    origin: "sample",
    createdAt: 0,
    questions: [
      {
        id: "sl-1",
        prompt: "¿Dónde se refugió Lulo cuando empezó a llover?",
        options: [
          { id: "sl-1a", label: "Debajo de un honguito", emoji: "🍄" },
          { id: "sl-1b", label: "En un carrito", emoji: "🚗" },
          { id: "sl-1c", label: "En una cama", emoji: "🛏️" },
        ],
        correctOptionId: "sl-1a",
      },
      {
        id: "sl-2",
        prompt: "¿Qué apareció en el cielo cuando paró la lluvia?",
        options: [
          { id: "sl-2a", label: "Un arcoíris suave", emoji: "🌈" },
          { id: "sl-2b", label: "Un zapato", emoji: "👟" },
        ],
        correctOptionId: "sl-2a",
      },
      {
        id: "sl-3",
        prompt: "¿Quién descansó con Lulo junto a la flor al final?",
        options: [
          { id: "sl-3a", label: "La mariposa", emoji: "🦋" },
          { id: "sl-3b", label: "Una vaca", emoji: "🐄" },
        ],
        correctOptionId: "sl-3a",
      },
    ],
  },
  {
    id: "sample-quiz-seed",
    kind: "quiz",
    title: "¿Qué pasó con la semilla?",
    description: "Preguntas suaves para conversar después de ver La semilla que despierta.",
    relatedVideoId: "miralu-seed-1",
    profileIds: [],
    origin: "sample",
    createdAt: 1,
    questions: [
      {
        id: "sq-1",
        prompt: "¿Qué cayó del cielo para que la semilla pudiera beber?",
        options: [
          { id: "sq-1a", label: "Lluvia suave", emoji: "🌧️" },
          { id: "sq-1b", label: "Un carrito", emoji: "🚗" },
          { id: "sq-1c", label: "Una almohada", emoji: "🛏️" },
        ],
        correctOptionId: "sq-1a",
      },
      {
        id: "sq-2",
        prompt: "¿Qué despertó arriba de las hojitas verdes?",
        options: [
          { id: "sq-2a", label: "Un zapato", emoji: "👟" },
          { id: "sq-2b", label: "Una flor", emoji: "🌸" },
          { id: "sq-2c", label: "Una cuchara", emoji: "🥄" },
        ],
        correctOptionId: "sq-2b",
      },
      {
        id: "sq-3",
        prompt: "¿Quién llegó volando a saludar la flor?",
        options: [
          { id: "sq-3a", label: "Una mariposa", emoji: "🦋" },
          { id: "sq-3b", label: "Un pez", emoji: "🐟" },
        ],
        correctOptionId: "sq-3a",
      },
    ],
  },
  {
    id: "sample-pairs-nature",
    kind: "pairs",
    title: "¿Qué va junto en el jardín?",
    description: "Une cada pareja de la naturaleza con calma.",
    relatedVideoId: "miralu-butterfly-2",
    profileIds: [],
    origin: "sample",
    createdAt: 2,
    pairs: [
      { id: "sp-1", leftLabel: "Oruga", leftEmoji: "🐛", rightLabel: "Mariposa", rightEmoji: "🦋" },
      { id: "sp-2", leftLabel: "Lluvia", leftEmoji: "🌧️", rightLabel: "Semilla", rightEmoji: "🌱" },
      { id: "sp-3", leftLabel: "Abeja", leftEmoji: "🐝", rightLabel: "Flor", rightEmoji: "🌸" },
      { id: "sp-4", leftLabel: "Sol", leftEmoji: "☀️", rightLabel: "Nube", rightEmoji: "☁️" },
    ],
  },
  {
    id: "sample-baskets-day",
    kind: "baskets",
    title: "¿De día o de noche?",
    description: "Clasifica cada tarjeta en la canasta del día o de la noche.",
    relatedVideoId: "miralu-clouds-1",
    profileIds: [],
    origin: "sample",
    createdAt: 3,
    basketA: { label: "De día", emoji: "☀️" },
    basketB: { label: "De noche", emoji: "🌙" },
    items: [
      { id: "sb-1", label: "Sol tibio", emoji: "☀️", basket: "A" },
      { id: "sb-2", label: "Mariposa", emoji: "🦋", basket: "A" },
      { id: "sb-3", label: "Estrellas", emoji: "⭐", basket: "B" },
      { id: "sb-4", label: "Luna", emoji: "🌙", basket: "B" },
      { id: "sb-5", label: "Flor", emoji: "🌸", basket: "A" },
      { id: "sb-6", label: "Dormir", emoji: "🛏️", basket: "B" },
    ],
  },
  {
    id: "sample-quiz-rain",
    kind: "quiz",
    title: "El viaje de la gotita",
    description: "Preguntas suaves para conversar después de ver La gotita que viaja.",
    relatedVideoId: "miralu-rain-3",
    profileIds: [],
    origin: "sample",
    createdAt: 4,
    questions: [
      {
        id: "sr-1",
        prompt: "¿Desde dónde cayó la pequeña gotita de agua?",
        options: [
          { id: "sr-1a", label: "Desde una nube", emoji: "☁️" },
          { id: "sr-1b", label: "Desde un libro", emoji: "📚" },
        ],
        correctOptionId: "sr-1a",
      },
      {
        id: "sr-2",
        prompt: "¿Quién recibió el agua fresca en el jardín?",
        options: [
          { id: "sr-2a", label: "Una flor", emoji: "🌸" },
          { id: "sr-2b", label: "Una cuchara", emoji: "🥄" },
        ],
        correctOptionId: "sr-2a",
      },
      {
        id: "sr-3",
        prompt: "¿Quién ayudó a la gotita a subir otra vez al cielo?",
        options: [
          { id: "sr-3a", label: "El sol tibio", emoji: "☀️" },
          { id: "sr-3b", label: "Un tambor", emoji: "🥁" },
        ],
        correctOptionId: "sr-3a",
      },
    ],
  },
  {
    id: "sample-quiz-forest",
    kind: "quiz",
    title: "¿Qué escuchamos en el bosque?",
    description: "Recuerda los sonidos tranquilos del video Los sonidos del bosque.",
    relatedVideoId: "miralu-bells-1",
    profileIds: [],
    origin: "sample",
    createdAt: 5,
    questions: [
      {
        id: "sf-1",
        prompt: "¿Qué movía suavemente las hojas de los árboles?",
        options: [
          { id: "sf-1a", label: "El viento suave", emoji: "🍃" },
          { id: "sf-1b", label: "Un carro", emoji: "🚗" },
        ],
        correctOptionId: "sf-1a",
      },
      {
        id: "sf-2",
        prompt: "¿Quién cantó una melodía cortita en la rama?",
        options: [
          { id: "sf-2a", label: "Un pajarito", emoji: "🐦" },
          { id: "sf-2b", label: "Una piedra", emoji: "🪨" },
        ],
        correctOptionId: "sf-2a",
      },
    ],
  },
  {
    id: "sample-pairs-animals",
    kind: "pairs",
    title: "Animales y su comida",
    description: "Une cada animal amigo con lo que le gusta comer.",
    relatedVideoId: "miralu-colors-2",
    profileIds: [],
    origin: "sample",
    createdAt: 6,
    pairs: [
      { id: "sa-1", leftLabel: "Conejo", leftEmoji: "🐇", rightLabel: "Zanahoria", rightEmoji: "🥕" },
      { id: "sa-2", leftLabel: "Abeja", leftEmoji: "🐝", rightLabel: "Flor", rightEmoji: "🌸" },
      { id: "sa-3", leftLabel: "Vaca", leftEmoji: "🐄", rightLabel: "Pasto", rightEmoji: "🌱" },
      { id: "sa-4", leftLabel: "Pajarito", leftEmoji: "🐦", rightLabel: "Semilla", rightEmoji: "🌰" },
    ],
  },
  {
    id: "sample-baskets-fruits",
    kind: "baskets",
    title: "¿Fruta o animal?",
    description: "Separa cada tarjeta entre la canasta de frutas y la de animales.",
    relatedVideoId: "miralu-numbers-3",
    profileIds: [],
    origin: "sample",
    createdAt: 7,
    basketA: { label: "Frutas", emoji: "🍎" },
    basketB: { label: "Animales", emoji: "🐢" },
    items: [
      { id: "sbf-1", label: "Manzana", emoji: "🍎", basket: "A" },
      { id: "sbf-2", label: "Tortuga", emoji: "🐢", basket: "B" },
      { id: "sbf-3", label: "Banano", emoji: "🍌", basket: "A" },
      { id: "sbf-4", label: "Gatito", emoji: "🐱", basket: "B" },
      { id: "sbf-5", label: "Fresa", emoji: "🍓", basket: "A" },
      { id: "sbf-6", label: "Rana", emoji: "🐸", basket: "B" },
    ],
  },
  {
    id: "sample-quiz-math",
    kind: "quiz",
    title: "Primeras cuentas en casa",
    description: "Pequeños retos tranquilos de conteo y suma visual.",
    relatedVideoId: "miralu-numbers-3",
    profileIds: [],
    origin: "sample",
    createdAt: 8,
    questions: [
      {
        id: "sm-1",
        prompt: "Si tienes 2 manzanas y mamá te regala 1 más, ¿cuántas tienes?",
        options: [
          { id: "sm-1a", label: "3 manzanas", emoji: "🍎" },
          { id: "sm-1b", label: "1 manzana", emoji: "🍏" },
        ],
        correctOptionId: "sm-1a",
      },
      {
        id: "sm-2",
        prompt: "¿Cuántas puntas tiene un triángulo de madera?",
        options: [
          { id: "sm-2a", label: "3 puntas", emoji: "🔺" },
          { id: "sm-2b", label: "5 puntas", emoji: "⭐" },
        ],
        correctOptionId: "sm-2a",
      },
    ],
  },
  {
    id: "sample-quiz-feelings",
    kind: "quiz",
    title: "Emociones tranquilas",
    description: "Conversa con calma sobre cómo cuidar el cuerpo cuando sentimos emociones grandes.",
    relatedVideoId: "miralu-stars-2",
    profileIds: [],
    origin: "sample",
    createdAt: 9,
    questions: [
      {
        id: "sem-1",
        prompt: "Cuando te sientes cansado o molesto, ¿qué ayuda a calmar el cuerpo?",
        options: [
          { id: "sem-1a", label: "Respirar despacito", emoji: "☁️" },
          { id: "sem-1b", label: "Gritar muy fuerte", emoji: "📢" },
        ],
        correctOptionId: "sem-1a",
      },
      {
        id: "sem-2",
        prompt: "Antes de dormir, ¿qué ambiente nos ayuda a descansar mejor?",
        options: [
          { id: "sem-2a", label: "Luz suave y silencio", emoji: "🌙" },
          { id: "sem-2b", label: "Mucho ruido", emoji: "🥁" },
        ],
        correctOptionId: "sem-2a",
      },
    ],
  },
  {
    id: "sample-baskets-biology",
    kind: "baskets",
    title: "Biología: ¿tierra o mar?",
    description: "Clasifica animales terrestres y marinos en su bandeja natural.",
    relatedVideoId: "miralu-rain-3",
    profileIds: [],
    origin: "sample",
    createdAt: 10,
    basketA: { label: "En la tierra", emoji: "🌿" },
    basketB: { label: "En el mar", emoji: "🌊" },
    items: [
      { id: "sbb-1", label: "Conejo", emoji: "🐇", basket: "A" },
      { id: "sbb-2", label: "Ballena", emoji: "🐋", basket: "B" },
      { id: "sbb-3", label: "Caracol", emoji: "🐌", basket: "A" },
      { id: "sbb-4", label: "Pulpo", emoji: "🐙", basket: "B" },
      { id: "sbb-5", label: "Zorro", emoji: "🦊", basket: "A" },
      { id: "sbb-6", label: "Pez", emoji: "🐟", basket: "B" },
    ],
  },
  {
    id: "sample-pairs-opposites",
    kind: "pairs",
    title: "Lógica: opuestos naturales",
    description: "Une cada idea con su opuesto para entrenar el pensamiento lógico.",
    relatedVideoId: "miralu-shapes-1",
    profileIds: [],
    origin: "sample",
    createdAt: 11,
    pairs: [
      { id: "so-1", leftLabel: "Día", leftEmoji: "☀️", rightLabel: "Noche", rightEmoji: "🌙" },
      { id: "so-2", leftLabel: "Grande", leftEmoji: "🐋", rightLabel: "Pequeño", rightEmoji: "🐌" },
      { id: "so-3", leftLabel: "Caliente", leftEmoji: "🔥", rightLabel: "Frío", rightEmoji: "❄️" },
      { id: "so-4", leftLabel: "Arriba", leftEmoji: "☁️", rightLabel: "Abajo", rightEmoji: "🌱" },
    ],
  },
  {
    id: "sample-quiz-astronomy",
    kind: "quiz",
    title: "Viaje al sistema solar",
    description: "Preguntas suaves de astronomía para descubrir el Sol, la Tierra y Saturno.",
    relatedVideoId: "miralu-stars-2",
    profileIds: [],
    origin: "sample",
    createdAt: 12,
    questions: [
      {
        id: "sas-1",
        prompt: "¿Qué planeta tiene anillos hermosos a su alrededor?",
        options: [
          { id: "sas-1a", label: "Saturno", emoji: "🪐" },
          { id: "sas-1b", label: "La Luna", emoji: "🌙" },
        ],
        correctOptionId: "sas-1a",
      },
      {
        id: "sas-2",
        prompt: "¿Cuál es la estrella tibia que nos da luz cada día?",
        options: [
          { id: "sas-2a", label: "El Sol", emoji: "☀️" },
          { id: "sas-2b", label: "Una nube", emoji: "☁️" },
        ],
        correctOptionId: "sas-2a",
      },
    ],
  },
  {
    id: "sample-quiz-photosynthesis",
    kind: "quiz",
    title: "El secreto de la fotosíntesis",
    description: "Recuerda qué necesitan las plantas para preparar su alimento y florecer.",
    relatedVideoId: "miralu-seed-1",
    profileIds: [],
    origin: "sample",
    createdAt: 13,
    questions: [
      {
        id: "sph-1",
        prompt: "¿Qué parte de la planta bebe el agua debajo de la tierra?",
        options: [
          { id: "sph-1a", label: "La raíz", emoji: "🌱" },
          { id: "sph-1b", label: "Una piedra", emoji: "🪨" },
        ],
        correctOptionId: "sph-1a",
      },
      {
        id: "sph-2",
        prompt: "¿Qué luz atrapan las hojas verdes durante la fotosíntesis?",
        options: [
          { id: "sph-2a", label: "La luz del sol", emoji: "☀️" },
          { id: "sph-2b", label: "Un zapato", emoji: "👟" },
        ],
        correctOptionId: "sph-2a",
      },
    ],
  },
  {
    id: "sample-pairs-metamorphosis",
    kind: "pairs",
    title: "Metamorfosis y crecimiento",
    description: "Une cada cría o etapa inicial con el animal o planta en que se convierte.",
    relatedVideoId: "miralu-butterfly-2",
    profileIds: [],
    origin: "sample",
    createdAt: 14,
    pairs: [
      { id: "spm-1", leftLabel: "Oruga", leftEmoji: "🐛", rightLabel: "Mariposa", rightEmoji: "🦋" },
      { id: "spm-2", leftLabel: "Renacuajo", leftEmoji: "🐟", rightLabel: "Rana", rightEmoji: "🐸" },
      { id: "spm-3", leftLabel: "Semilla", leftEmoji: "🌱", rightLabel: "Árbol", rightEmoji: "🌳" },
      { id: "spm-4", leftLabel: "Huevo", leftEmoji: "🥚", rightLabel: "Pollito", rightEmoji: "🐣" },
    ],
  },
  {
    id: "sample-baskets-sky-earth",
    kind: "baskets",
    title: "¿En el cielo o en la Tierra?",
    description: "Clasifica astros del espacio y tesoros de nuestro planeta.",
    relatedVideoId: "miralu-clouds-1",
    profileIds: [],
    origin: "sample",
    createdAt: 15,
    basketA: { label: "Cielo y espacio", emoji: "🪐" },
    basketB: { label: "Planeta Tierra", emoji: "🌍" },
    items: [
      { id: "ske-1", label: "Saturno", emoji: "🪐", basket: "A" },
      { id: "ske-2", label: "Árbol", emoji: "🌳", basket: "B" },
      { id: "ske-3", label: "Luna", emoji: "🌙", basket: "A" },
      { id: "ske-4", label: "Montaña", emoji: "⛰️", basket: "B" },
      { id: "ske-5", label: "Estrella", emoji: "⭐", basket: "A" },
      { id: "ske-6", label: "Flor", emoji: "🌸", basket: "B" },
    ],
  },
  {
    id: "sample-quiz-senses",
    kind: "quiz",
    title: "Los cinco sentidos en casa",
    description: "Descubre qué sentido usamos al oler flores, escuchar música o mirar colores.",
    relatedVideoId: "miralu-bells-1",
    profileIds: [],
    origin: "sample",
    createdAt: 16,
    questions: [
      {
        id: "ss-1",
        prompt: "¿Con qué sentido escuchamos el canto de un pajarito?",
        options: [
          { id: "ss-1a", label: "El oído", emoji: "👂" },
          { id: "ss-1b", label: "El olfato", emoji: "👃" },
        ],
        correctOptionId: "ss-1a",
      },
      {
        id: "ss-2",
        prompt: "¿Con qué sentido sentimos si una hoja está suave?",
        options: [
          { id: "ss-2a", label: "El tacto", emoji: "✋" },
          { id: "ss-2b", label: "El oído", emoji: "👂" },
        ],
        correctOptionId: "ss-2a",
      },
    ],
  },
  {
    id: "sample-pairs-rhymes",
    kind: "pairs",
    title: "Parejas que riman",
    description: "Une palabras suaves que terminan con el mismo sonido.",
    relatedVideoId: "miralu-story-lulo",
    profileIds: [],
    origin: "sample",
    createdAt: 17,
    pairs: [
      { id: "srp-1", leftLabel: "Gato", leftEmoji: "🐱", rightLabel: "Pato", rightEmoji: "🦆" },
      { id: "srp-2", leftLabel: "Sol", leftEmoji: "☀️", rightLabel: "Caracol", rightEmoji: "🐌" },
      { id: "srp-3", leftLabel: "Flor", leftEmoji: "🌸", rightLabel: "Tambor", rightEmoji: "🥁" },
      { id: "srp-4", leftLabel: "Mano", leftEmoji: "✋", rightLabel: "Banano", rightEmoji: "🍌" },
    ],
  },
  {
    id: "sample-baskets-garden-food",
    kind: "baskets",
    title: "¿Fruta o verdura del huerto?",
    description: "Ordena alimentos reales entre la canasta de frutas y la de verduras.",
    relatedVideoId: "miralu-seed-1",
    profileIds: [],
    origin: "sample",
    createdAt: 18,
    basketA: { label: "Frutas", emoji: "🍓" },
    basketB: { label: "Verduras", emoji: "🥕" },
    items: [
      { id: "sgf-1", label: "Manzana", emoji: "🍎", basket: "A" },
      { id: "sgf-2", label: "Zanahoria", emoji: "🥕", basket: "B" },
      { id: "sgf-3", label: "Banano", emoji: "🍌", basket: "A" },
      { id: "sgf-4", label: "Maíz", emoji: "🌽", basket: "B" },
      { id: "sgf-5", label: "Fresa", emoji: "🍓", basket: "A" },
      { id: "sgf-6", label: "Tomate", emoji: "🍅", basket: "B" },
    ],
  },
  {
    id: "sample-quiz-routine",
    kind: "quiz",
    title: "Mi rutina tranquila del día",
    description: "Pequeñas preguntas para acompañar los hábitos diarios en casa.",
    relatedVideoId: "miralu-stars-2",
    profileIds: [],
    origin: "sample",
    createdAt: 19,
    questions: [
      {
        id: "srt-1",
        prompt: "¿Qué hacemos después de desayunar para cuidar nuestros dientes?",
        options: [
          { id: "srt-1a", label: "Cepillarnos los dientes", emoji: "🪥" },
          { id: "srt-1b", label: "Ir a dormir", emoji: "🛏️" },
        ],
        correctOptionId: "srt-1a",
      },
      {
        id: "srt-2",
        prompt: "¿Qué momento tranquilo ayuda antes de dormir en la noche?",
        options: [
          { id: "srt-2a", label: "Leer un cuento suave", emoji: "📖" },
          { id: "srt-2b", label: "Correr rápido", emoji: "🏃" },
        ],
        correctOptionId: "srt-2a",
      },
    ],
  },
  ...EXTRA_SAMPLE_FAMILY_GAMES,
  ...BATCH2_SAMPLE_FAMILY_GAMES,
  ...BATCH3_SAMPLE_FAMILY_GAMES,
];

export class GameValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "GameValidationError";
  }
}

export type GamesStorage = Pick<Storage, "getItem" | "setItem">;

export interface GamesRepository {
  isBuiltinEnabled(profileId: string, gameId: BuiltinGameId): boolean;
  listEnabledBuiltinIds(profileId: string): readonly BuiltinGameId[];
  setBuiltinEnabled(profileId: string, gameId: BuiltinGameId, enabled: boolean): void;
  listFamilyGames(): readonly FamilyGame[];
  listApprovedFamilyGames(profileId: string): readonly FamilyGame[];
  isFamilyGameApproved(profileId: string, gameId: string): boolean;
  setFamilyGameApproved(profileId: string, gameId: string, approved: boolean): void;
  saveFamilyGame(input: SaveFamilyGameInput): FamilyGame;
  deleteFamilyGame(gameId: string): void;
}

function validateFamilyGame(input: SaveFamilyGameInput): SaveFamilyGameInput {
  const title = input.title.trim();
  if (!title) {
    throw new GameValidationError("Escribe un título para tu juego.");
  }

  if (input.kind === "quiz") {
    if (input.questions.length < 1) {
      throw new GameValidationError("Agrega al menos una pregunta.");
    }
    const cleanQuestions = input.questions.map((q, index) => {
      const prompt = q.prompt.trim();
      if (!prompt) {
        throw new GameValidationError(`Escribe el texto de la pregunta ${index + 1}.`);
      }
      const cleanOptions = q.options
        .map((o) => ({
          id: o.id,
          label: o.label.trim(),
          emoji: o.emoji.trim() || "🌱",
        }))
        .filter((o) => o.label.length > 0);
      if (cleanOptions.length < 2) {
        throw new GameValidationError(
          `La pregunta ${index + 1} necesita al menos 2 respuestas con texto.`,
        );
      }
      const hasCorrect = cleanOptions.some((o) => o.id === q.correctOptionId);
      if (!hasCorrect) {
        throw new GameValidationError(
          `Marca cuál es la respuesta correcta en la pregunta ${index + 1}.`,
        );
      }
      return {
        id: q.id,
        prompt,
        options: cleanOptions,
        correctOptionId: q.correctOptionId,
      };
    });

    return {
      ...input,
      title,
      description: input.description?.trim() || undefined,
      relatedVideoId: input.relatedVideoId || undefined,
      questions: cleanQuestions,
    };
  }

  if (input.kind === "pairs") {
    const cleanPairs = input.pairs
      .map((p) => ({
        id: p.id,
        leftLabel: p.leftLabel.trim(),
        leftEmoji: p.leftEmoji.trim() || "🌱",
        rightLabel: p.rightLabel.trim(),
        rightEmoji: p.rightEmoji.trim() || "🌱",
      }))
      .filter((p) => p.leftLabel.length > 0 && p.rightLabel.length > 0);
    if (cleanPairs.length < 2) {
      throw new GameValidationError("Agrega al menos 2 parejas completas.");
    }
    return {
      ...input,
      title,
      description: input.description?.trim() || undefined,
      relatedVideoId: input.relatedVideoId || undefined,
      pairs: cleanPairs,
    };
  }

  // baskets
  const labelA = input.basketA.label.trim();
  const labelB = input.basketB.label.trim();
  if (!labelA || !labelB) {
    throw new GameValidationError("Escribe el nombre de ambas canastas.");
  }
  const cleanItems = input.items
    .map((item) => ({
      id: item.id,
      label: item.label.trim(),
      emoji: item.emoji.trim() || "🌱",
      basket: item.basket,
    }))
    .filter((item) => item.label.length > 0);
  if (cleanItems.length < 2) {
    throw new GameValidationError("Agrega al menos 2 fichas para clasificar.");
  }
  return {
    ...input,
    title,
    description: input.description?.trim() || undefined,
    relatedVideoId: input.relatedVideoId || undefined,
    basketA: { label: labelA, emoji: input.basketA.emoji.trim() || "🧺" },
    basketB: { label: labelB, emoji: input.basketB.emoji.trim() || "🧺" },
    items: cleanItems,
  };
}

function seedSamples(defaultProfileIds: readonly string[]): FamilyGame[] {
  return SAMPLE_FAMILY_GAMES.map((game) => ({
    ...game,
    profileIds: [...defaultProfileIds],
  }));
}

function buildRepository(
  readFamily: () => FamilyGame[],
  writeFamily: (games: FamilyGame[]) => void,
  readDisabled: () => Record<string, BuiltinGameId[]>,
  writeDisabled: (map: Record<string, BuiltinGameId[]>) => void,
): GamesRepository {
  return {
    isBuiltinEnabled(profileId, gameId) {
      const disabled = readDisabled()[profileId] ?? [];
      return !disabled.includes(gameId);
    },

    listEnabledBuiltinIds(profileId) {
      const disabled = new Set(readDisabled()[profileId] ?? []);
      return MONTESSORI_GAME_CATALOG.map((g) => g.id).filter((id) => !disabled.has(id));
    },

    setBuiltinEnabled(profileId, gameId, enabled) {
      const map = { ...readDisabled() };
      const current = new Set<BuiltinGameId>(map[profileId] ?? []);
      if (enabled) current.delete(gameId);
      else current.add(gameId);
      map[profileId] = [...current];
      writeDisabled(map);
    },

    listFamilyGames() {
      return readFamily();
    },

    listApprovedFamilyGames(profileId) {
      return readFamily().filter((g) => g.profileIds.includes(profileId));
    },

    isFamilyGameApproved(profileId, gameId) {
      const game = readFamily().find((g) => g.id === gameId);
      return game ? game.profileIds.includes(profileId) : false;
    },

    setFamilyGameApproved(profileId, gameId, approved) {
      const next = readFamily().map((game) => {
        if (game.id !== gameId) return game;
        const set = new Set(game.profileIds);
        if (approved) set.add(profileId);
        else set.delete(profileId);
        return { ...game, profileIds: [...set] };
      });
      writeFamily(next);
    },

    saveFamilyGame(rawInput) {
      const validated = validateFamilyGame(rawInput);
      const current = readFamily();
      const existing = validated.id
        ? current.find((g) => g.id === validated.id)
        : undefined;

      const saved: FamilyGame = existing
        ? ({
            ...validated,
            id: existing.id,
            origin: existing.origin,
            createdAt: existing.createdAt,
          } as FamilyGame)
        : ({
            ...validated,
            id: `family-game-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            origin: "family",
            createdAt: Date.now(),
          } as FamilyGame);

      const next = existing
        ? current.map((g) => (g.id === existing.id ? saved : g))
        : [saved, ...current];
      writeFamily(next);
      return saved;
    },

    deleteFamilyGame(gameId) {
      writeFamily(readFamily().filter((g) => g.id !== gameId));
    },
  };
}

export function createMemoryGamesRepository(
  defaultProfileIds: readonly string[] = [],
): GamesRepository {
  let familyGames = seedSamples(defaultProfileIds);
  let disabledBuiltin: Record<string, BuiltinGameId[]> = {};
  return buildRepository(
    () => familyGames,
    (next) => {
      familyGames = next;
    },
    () => disabledBuiltin,
    (next) => {
      disabledBuiltin = next;
    },
  );
}

export function createLocalStorageGamesRepository(
  storage: GamesStorage,
  defaultProfileIds: readonly string[] = [],
): GamesRepository {
  const readFamily = (): FamilyGame[] => {
    try {
      const raw = storage.getItem(FAMILY_GAMES_STORAGE_KEY);
      if (!raw) {
        const seeded = seedSamples(defaultProfileIds);
        storage.setItem(FAMILY_GAMES_STORAGE_KEY, JSON.stringify(seeded));
        return seeded;
      }
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as FamilyGame[]) : seedSamples(defaultProfileIds);
    } catch {
      return seedSamples(defaultProfileIds);
    }
  };

  const writeFamily = (games: FamilyGame[]) => {
    try {
      storage.setItem(FAMILY_GAMES_STORAGE_KEY, JSON.stringify(games));
    } catch {
      // Ignore quota errors in private browsing
    }
  };

  const readDisabled = (): Record<string, BuiltinGameId[]> => {
    try {
      const raw = storage.getItem(DISABLED_BUILTIN_STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object"
        ? (parsed as Record<string, BuiltinGameId[]>)
        : {};
    } catch {
      return {};
    }
  };

  const writeDisabled = (map: Record<string, BuiltinGameId[]>) => {
    try {
      storage.setItem(DISABLED_BUILTIN_STORAGE_KEY, JSON.stringify(map));
    } catch {
      // Ignore quota errors
    }
  };

  return buildRepository(readFamily, writeFamily, readDisabled, writeDisabled);
}
