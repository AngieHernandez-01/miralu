import { useState } from "react";
import {
  ArrowLeft,
  Brain,
  Calculator,
  Cards,
  HouseLine,
  PaintBrush,
  Palette,
  PencilLine,
  PuzzlePiece,
  Shapes,
  Stack,
  TextAa,
} from "@phosphor-icons/react";
import { CalmStudioCanvas } from "./montessori/CalmStudioCanvas";
import { ColorSortingGame } from "./montessori/ColorSortingGame";
import { CountingSeedsGame } from "./montessori/CountingSeedsGame";
import { MemoryPairsGame } from "./montessori/MemoryPairsGame";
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
  | "counting-seeds"
  | "phonics-letters"
  | "pattern-sequence"
  | "memory-pairs"
  | "shape-inset"
  | "color-sorting"
  | "wooden-puzzle";

const ACTIVITY_CARDS: readonly {
  id: HubActivityId;
  area: string;
  title: string;
  subtitle: string;
  badge: string;
  tone: "terracotta" | "sage" | "sky" | "honey" | "plum";
  icon: typeof Shapes;
}[] = [
  {
    id: "calm-canvas",
    area: "Arte y motricidad",
    title: "Libro de colorear",
    subtitle: "Colorea croquis con 1 toque o pinta con crayón, acuarela y sellos",
    badge: "5 croquis + hoja libre",
    tone: "honey",
    icon: PaintBrush,
  },
  {
    id: "pink-tower",
    area: "Sensorial · Clásico",
    title: "La Torre Rosa",
    subtitle: "Ordena bloques de madera del más grande al más pequeño",
    badge: "2 niveles · 4 y 6 bloques",
    tone: "terracotta",
    icon: Stack,
  },
  {
    id: "sandpaper-trace",
    area: "Pre-escritura",
    title: "Letras y números de lija",
    subtitle: "Traza vocales y números gigantes con el dedo y voz guía",
    badge: "Vocales + 1 al 5",
    tone: "plum",
    icon: PencilLine,
  },
  {
    id: "practical-life",
    area: "Vida práctica",
    title: "¿Dónde va cada cosa?",
    subtitle: "Ordena objetos cotidianos entre cocina, jardín y habitación",
    badge: "9 objetos · Orden diario",
    tone: "sage",
    icon: HouseLine,
  },
  {
    id: "counting-seeds",
    area: "Matemáticas",
    title: "Contar con semillas",
    subtitle: "Asocia números con cantidades reales y haz primeras sumas",
    badge: "3 niveles · 1–10 y sumas",
    tone: "sage",
    icon: Calculator,
  },
  {
    id: "phonics-letters",
    area: "Lenguaje",
    title: "Vocales y letras",
    subtitle: "Escucha y arrastra la letra inicial de cada palabra ilustrada",
    badge: "Vocales + consonantes",
    tone: "plum",
    icon: TextAa,
  },
  {
    id: "pattern-sequence",
    area: "Lógica",
    title: "Secuencias y patrones",
    subtitle: "Descubre el orden que se repite y completa la serie",
    badge: "3 niveles · AB, AAB, ABC",
    tone: "sky",
    icon: Brain,
  },
  {
    id: "memory-pairs",
    area: "Memoria",
    title: "Memorama de naturaleza",
    subtitle: "Encuentra los pares iguales de tarjetas de madera",
    badge: "3, 4 y 6 pares",
    tone: "sage",
    icon: Cards,
  },
  {
    id: "wooden-puzzle",
    area: "Espacial",
    title: "Rompecabezas de madera",
    subtitle: "Arrastra las piezas para armar ilustraciones completas",
    badge: "Mariposa · Jardín",
    tone: "sky",
    icon: PuzzlePiece,
  },
  {
    id: "shape-inset",
    area: "Sensorial",
    title: "Encaje de formas",
    subtitle: "Arrastra figuras de madera hasta su silueta exacta",
    badge: "3 niveles · 10 formas",
    tone: "terracotta",
    icon: Shapes,
  },
  {
    id: "color-sorting",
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

  return (
    <section className="montessori-hub" aria-labelledby="montessori-hub-title">
      <div className="child-hero">
        <h2 id="montessori-hub-title">Rincón Montessori de {profileLabel}</h2>
        <p className="child-subtitle">
          Aprende matemáticas, letras, lógica, vida práctica, memoria y arte a tu propio ritmo.
        </p>
      </div>

      <ul className="montessori-cards-grid">
        {ACTIVITY_CARDS.map((card) => {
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
