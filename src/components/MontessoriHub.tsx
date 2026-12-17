import { useState } from "react";
import {
  ArrowLeft,
  BellSimple,
  Brain,
  Calculator,
  Cards,
  Cloud,
  HouseLine,
  PaintBrush,
  Palette,
  PencilLine,
  Plant,
  PuzzlePiece,
  Shapes,
  Stack,
  Swatches,
  TextAa,
} from "@phosphor-icons/react";
import { CalmBreathingGame } from "./montessori/CalmBreathingGame";
import { CalmStudioCanvas } from "./montessori/CalmStudioCanvas";
import { ColorGradingGame } from "./montessori/ColorGradingGame";
import { ColorSortingGame } from "./montessori/ColorSortingGame";
import { CountingSeedsGame } from "./montessori/CountingSeedsGame";
import { MemoryPairsGame } from "./montessori/MemoryPairsGame";
import { MontessoriBellsGame } from "./montessori/MontessoriBellsGame";
import { NatureCyclesGame } from "./montessori/NatureCyclesGame";
import { PatternSequenceGame } from "./montessori/PatternSequenceGame";
import { PhonicsLettersGame } from "./montessori/PhonicsLettersGame";
import { PinkTowerGame } from "./montessori/PinkTowerGame";
import { PracticalLifeGame } from "./montessori/PracticalLifeGame";
import { SandpaperTraceGame } from "./montessori/SandpaperTraceGame";
import { ShapeInsetGame } from "./montessori/ShapeInsetGame";
import { WoodenPuzzleGame } from "./montessori/WoodenPuzzleGame";

type HubActivityId =
  | "calm-canvas"
  | "pink-tower"
  | "sandpaper-trace"
  | "practical-life"
  | "nature-cycles"
  | "color-grading"
  | "montessori-bells"
  | "calm-breathing"
  | "counting-seeds"
  | "phonics-letters"
  | "pattern-sequence"
  | "memory-pairs"
  | "shape-inset"
  | "color-sorting"
  | "wooden-puzzle";

type AreaFilterId = "all" | "sensorial" | "nature" | "literacy" | "art";

const AREA_FILTERS: readonly { id: AreaFilterId; label: string }[] = [
  { id: "all", label: "Todas" },
  { id: "sensorial", label: "Sensorial" },
  { id: "nature", label: "Naturaleza y calma" },
  { id: "literacy", label: "Letras y números" },
  { id: "art", label: "Arte y espacio" },
];

const ACTIVITY_CARDS: readonly {
  id: HubActivityId;
  areaGroup: Exclude<AreaFilterId, "all">;
  area: string;
  title: string;
  subtitle: string;
  badge: string;
  tone: "terracotta" | "sage" | "sky" | "honey" | "plum";
  icon: typeof Shapes;
}[] = [
  {
    id: "calm-canvas",
    areaGroup: "art",
    area: "Arte y motricidad",
    title: "Libro de colorear",
    subtitle: "Colorea croquis con 1 toque o pinta con crayón, acuarela y sellos",
    badge: "5 croquis + hoja libre",
    tone: "honey",
    icon: PaintBrush,
  },
  {
    id: "nature-cycles",
    areaGroup: "nature",
    area: "Ciencia y naturaleza",
    title: "Ciclos de la naturaleza",
    subtitle: "Ordena cómo crecen las plantas, las mariposas y el agua",
    badge: "3 ciclos · 4 etapas",
    tone: "sage",
    icon: Plant,
  },
  {
    id: "color-grading",
    areaGroup: "sensorial",
    area: "Sensorial · Caja III",
    title: "Degradado de tonos",
    subtitle: "Ordena tablillas del mismo color del tono más claro al más oscuro",
    badge: "3 paletas · 4 y 5 tonos",
    tone: "terracotta",
    icon: Swatches,
  },
  {
    id: "montessori-bells",
    areaGroup: "sensorial",
    area: "Auditivo y música",
    title: "Campanas Montessori",
    subtitle: "Escucha notas suaves para emparejar sonidos o tocar libremente",
    badge: "Emparejar + tocar libre",
    tone: "honey",
    icon: BellSimple,
  },
  {
    id: "calm-breathing",
    areaGroup: "nature",
    area: "Calma y respiración",
    title: "Respira con la nube",
    subtitle: "Acompaña a una nube suave con tres respiraciones a tu ritmo",
    badge: "3 respiraciones suaves",
    tone: "sky",
    icon: Cloud,
  },
  {
    id: "pink-tower",
    areaGroup: "sensorial",
    area: "Sensorial · Clásico",
    title: "La Torre Rosa",
    subtitle: "Ordena bloques de madera del más grande al más pequeño",
    badge: "2 niveles · 4 y 6 bloques",
    tone: "terracotta",
    icon: Stack,
  },
  {
    id: "sandpaper-trace",
    areaGroup: "literacy",
    area: "Pre-escritura",
    title: "Letras y números de lija",
    subtitle: "Traza vocales y números gigantes con el dedo y voz guía",
    badge: "Vocales + 1 al 5",
    tone: "plum",
    icon: PencilLine,
  },
  {
    id: "practical-life",
    areaGroup: "nature",
    area: "Vida práctica",
    title: "¿Dónde va cada cosa?",
    subtitle: "Ordena objetos cotidianos entre cocina, jardín y habitación",
    badge: "9 objetos · Orden diario",
    tone: "sage",
    icon: HouseLine,
  },
  {
    id: "counting-seeds",
    areaGroup: "literacy",
    area: "Matemáticas",
    title: "Contar con semillas",
    subtitle: "Asocia números con cantidades reales y haz primeras sumas",
    badge: "3 niveles · 1–10 y sumas",
    tone: "sage",
    icon: Calculator,
  },
  {
    id: "phonics-letters",
    areaGroup: "literacy",
    area: "Lenguaje",
    title: "Vocales y letras",
    subtitle: "Escucha y arrastra la letra inicial de cada palabra ilustrada",
    badge: "Vocales + consonantes",
    tone: "plum",
    icon: TextAa,
  },
  {
    id: "pattern-sequence",
    areaGroup: "literacy",
    area: "Lógica",
    title: "Secuencias y patrones",
    subtitle: "Descubre el orden que se repite y completa la serie",
    badge: "3 niveles · AB, AAB, ABC",
    tone: "sky",
    icon: Brain,
  },
  {
    id: "memory-pairs",
    areaGroup: "nature",
    area: "Memoria",
    title: "Memorama de naturaleza",
    subtitle: "Encuentra los pares iguales de tarjetas de madera",
    badge: "3, 4 y 6 pares",
    tone: "sage",
    icon: Cards,
  },
  {
    id: "wooden-puzzle",
    areaGroup: "art",
    area: "Espacial",
    title: "Rompecabezas de madera",
    subtitle: "Arrastra las piezas para armar ilustraciones completas",
    badge: "Mariposa · Jardín",
    tone: "sky",
    icon: PuzzlePiece,
  },
  {
    id: "shape-inset",
    areaGroup: "sensorial",
    area: "Sensorial",
    title: "Encaje de formas",
    subtitle: "Arrastra figuras de madera hasta su silueta exacta",
    badge: "3 niveles · 10 formas",
    tone: "terracotta",
    icon: Shapes,
  },
  {
    id: "color-sorting",
    areaGroup: "sensorial",
    area: "Sensorial",
    title: "Clasificar colores",
    subtitle: "Arrastra cada ficha hacia su cuenco de color",
    badge: "3 y 5 colores",
    tone: "terracotta",
    icon: Palette,
  },
];

export function MontessoriHub({ profileLabel }: { profileLabel: string }) {
  const [activeId, setActiveId] = useState<HubActivityId | null>(null);
  const [areaFilter, setAreaFilter] = useState<AreaFilterId>("all");

  if (activeId) {
    return (
      <section className="montessori-workspace" aria-label="Actividad Montessori">
        <button
          type="button"
          className="back-to-library"
          onClick={() => setActiveId(null)}
        >
          <ArrowLeft size={22} weight="bold" aria-hidden="true" />
          Volver a actividades
        </button>
        {activeId === "calm-canvas" && <CalmStudioCanvas />}
        {activeId === "nature-cycles" && <NatureCyclesGame />}
        {activeId === "color-grading" && <ColorGradingGame />}
        {activeId === "montessori-bells" && <MontessoriBellsGame />}
        {activeId === "calm-breathing" && <CalmBreathingGame />}
        {activeId === "pink-tower" && <PinkTowerGame />}
        {activeId === "sandpaper-trace" && <SandpaperTraceGame />}
        {activeId === "practical-life" && <PracticalLifeGame />}
        {activeId === "counting-seeds" && <CountingSeedsGame />}
        {activeId === "phonics-letters" && <PhonicsLettersGame />}
        {activeId === "pattern-sequence" && <PatternSequenceGame />}
        {activeId === "memory-pairs" && <MemoryPairsGame />}
        {activeId === "wooden-puzzle" && <WoodenPuzzleGame />}
        {activeId === "shape-inset" && <ShapeInsetGame />}
        {activeId === "color-sorting" && <ColorSortingGame />}
      </section>
    );
  }

  const visibleCards =
    areaFilter === "all"
      ? ACTIVITY_CARDS
      : ACTIVITY_CARDS.filter((card) => card.areaGroup === areaFilter);

  return (
    <section className="montessori-hub" aria-labelledby="montessori-hub-title">
      <div className="child-hero">
        <h2 id="montessori-hub-title">Rincón Montessori de {profileLabel}</h2>
        <p className="child-subtitle">
          Aprende naturaleza, sonidos, colores, letras, números y arte a tu propio ritmo.
        </p>
      </div>

      <div className="montessori-area-filters" role="group" aria-label="Filtrar actividades por área">
        {AREA_FILTERS.map((filter) => (
          <button
            key={filter.id}
            type="button"
            className={`level-pill${areaFilter === filter.id ? " level-pill--active" : ""}`}
            aria-pressed={areaFilter === filter.id}
            onClick={() => setAreaFilter(filter.id)}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <ul className="montessori-cards-grid">
        {visibleCards.map((card) => {
          const Icon = card.icon;
          return (
            <li key={card.id}>
              <button
                type="button"
                className={`montessori-card montessori-card--${card.tone}`}
                onClick={() => setActiveId(card.id)}
              >
                <div className="montessori-card-top">
                  <span className="montessori-card-icon" aria-hidden="true">
                    <Icon size={34} weight="duotone" />
                  </span>
                  <span className="montessori-card-area">{card.area}</span>
                </div>
                <span className="montessori-card-title">{card.title}</span>
                <span className="montessori-card-subtitle">{card.subtitle}</span>
                <span className="montessori-card-badge">{card.badge}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
