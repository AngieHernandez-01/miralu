import { useState } from "react";
import {
  ArrowLeft,
  PaintBrush,
  Palette,
  PuzzlePiece,
  Shapes,
} from "@phosphor-icons/react";
import type { MontessoriActivityId } from "../montessori/montessori-activities";
import { CalmStudioCanvas } from "./montessori/CalmStudioCanvas";
import { ColorSortingGame } from "./montessori/ColorSortingGame";
import { ShapeInsetGame } from "./montessori/ShapeInsetGame";
import { WoodenPuzzleGame } from "./montessori/WoodenPuzzleGame";

const ACTIVITY_CARDS: readonly {
  id: MontessoriActivityId;
  title: string;
  subtitle: string;
  badge: string;
  tone: "terracotta" | "sage" | "sky" | "honey";
  icon: typeof Shapes;
}[] = [
  {
    id: "shape-inset",
    title: "Encaje de formas",
    subtitle: "Arrastra figuras de madera hasta su silueta",
    badge: "3 niveles · hasta 8 formas",
    tone: "terracotta",
    icon: Shapes,
  },
  {
    id: "color-sorting",
    title: "Clasificar colores",
    subtitle: "Arrastra cada ficha hacia su cuenco de color",
    badge: "3 y 5 colores",
    tone: "sage",
    icon: Palette,
  },
  {
    id: "wooden-puzzle",
    title: "Rompecabezas de madera",
    subtitle: "Arma ilustraciones pieza por pieza arrastrando",
    badge: "Mariposa · Jardín",
    tone: "sky",
    icon: PuzzlePiece,
  },
  {
    id: "calm-canvas",
    title: "Taller de dibujo",
    subtitle: "10 crayones, acuarela, sellos y plantillas",
    badge: "Libre o para colorear",
    tone: "honey",
    icon: PaintBrush,
  },
];

export function MontessoriHub({ profileLabel }: { profileLabel: string }) {
  const [activeId, setActiveId] = useState<MontessoriActivityId | null>(null);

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
        {activeId === "shape-inset" && <ShapeInsetGame />}
        {activeId === "color-sorting" && <ColorSortingGame />}
        {activeId === "wooden-puzzle" && <WoodenPuzzleGame />}
        {activeId === "calm-canvas" && <CalmStudioCanvas />}
      </section>
    );
  }

  return (
    <section className="montessori-hub" aria-labelledby="montessori-hub-title">
      <div className="child-hero">
        <h2 id="montessori-hub-title">Actividades tranquilas para {profileLabel}</h2>
        <p className="child-subtitle">
          Arrastra, encaja, ordena y dibuja a tu propio ritmo.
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
                <span className="montessori-card-icon" aria-hidden="true">
                  <Icon size={38} weight="duotone" />
                </span>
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
