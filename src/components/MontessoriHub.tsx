import { useRef, useState } from "react";
import {
  ArrowCounterClockwise,
  ArrowLeft,
  Eraser,
  PaintBrush,
  Palette,
  Shapes,
  Sparkle,
} from "@phosphor-icons/react";
import {
  CALM_CRAYONS,
  COLOR_SORTING_BOWLS,
  createColorSortingState,
  createShapeInsetState,
  isColorSortingComplete,
  isShapeInsetComplete,
  placeShapeInSlot,
  SHAPE_INSET_ITEMS,
  sortTokenIntoBowl,
  type MontessoriActivityId,
  type ShapeId,
} from "../montessori/montessori-activities";

function WoodenShapeSvg({
  shapeId,
  variant,
}: {
  shapeId: ShapeId;
  variant: "solid" | "slot";
}) {
  const fill = variant === "solid" ? "#D47555" : "none";
  const stroke = variant === "solid" ? "#A95539" : "currentColor";
  const dash = variant === "slot" ? "6 5" : undefined;

  return (
    <svg viewBox="0 0 100 100" className="montessori-shape-svg" aria-hidden="true">
      {shapeId === "circle" && (
        <circle
          cx="50"
          cy="50"
          r="34"
          fill={fill}
          stroke={stroke}
          strokeWidth={variant === "solid" ? 3 : 3.5}
          strokeDasharray={dash}
        />
      )}
      {shapeId === "triangle" && (
        <path
          d="M50 15L86 82H14L50 15Z"
          fill={fill}
          stroke={stroke}
          strokeWidth={variant === "solid" ? 3 : 3.5}
          strokeLinejoin="round"
          strokeDasharray={dash}
        />
      )}
      {shapeId === "square" && (
        <rect
          x="18"
          y="18"
          width="64"
          height="64"
          rx="10"
          fill={fill}
          stroke={stroke}
          strokeWidth={variant === "solid" ? 3 : 3.5}
          strokeDasharray={dash}
        />
      )}
      {shapeId === "semicircle" && (
        <path
          d="M14 68C14 42 30 24 50 24C70 24 86 42 86 68H14Z"
          fill={fill}
          stroke={stroke}
          strokeWidth={variant === "solid" ? 3 : 3.5}
          strokeLinejoin="round"
          strokeDasharray={dash}
        />
      )}
    </svg>
  );
}

function ShapeInsetActivity() {
  const [state, setState] = useState(() => createShapeInsetState());
  const [selectedShape, setSelectedShape] = useState<ShapeId | null>("circle");
  const [calmHint, setCalmHint] = useState<string | null>(null);
  const complete = isShapeInsetComplete(state);
  const unplaced = SHAPE_INSET_ITEMS.filter((item) => !state.placedIds.includes(item.id));
  const activeShape =
    selectedShape && !state.placedIds.includes(selectedShape)
      ? selectedShape
      : (unplaced[0]?.id ?? null);

  return (
    <div className="montessori-board">
      <div className="montessori-board-head">
        <div>
          <h3>Encaje de formas</h3>
          <p className="child-subtitle">
            Toca una forma de madera y luego toca su silueta en el tablero.
          </p>
        </div>
        <button
          type="button"
          className="btn-secondary"
          onClick={() => {
            setState(createShapeInsetState());
            setSelectedShape("circle");
            setCalmHint(null);
          }}
        >
          <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
          Reiniciar
        </button>
      </div>

      <div className="wooden-tray wooden-tray--slots" role="group" aria-label="Siluetas del tablero">
        {SHAPE_INSET_ITEMS.map((slot) => {
          const placed = state.placedIds.includes(slot.id);
          return (
            <button
              key={slot.id}
              type="button"
              className={`shape-slot${placed ? " shape-slot--placed" : ""}`}
              aria-label={`Silueta: ${slot.label}`}
              disabled={placed || !activeShape}
              onClick={() => {
                if (!activeShape) return;
                const result = placeShapeInSlot(state, activeShape, slot.id);
                setState(result.state);
                if (result.outcome === "matched") {
                  setCalmHint(null);
                } else {
                  setCalmHint("Prueba en otra silueta con calma.");
                }
              }}
            >
              <WoodenShapeSvg shapeId={slot.id} variant={placed ? "solid" : "slot"} />
              <span>{slot.label}</span>
            </button>
          );
        })}
      </div>

      {calmHint && (
        <p className="montessori-hint" role="status" aria-live="polite">
          {calmHint}
        </p>
      )}

      {complete ? (
        <div className="activity-celebration" role="status" aria-live="polite">
          <div className="activity-celebration-icon" aria-hidden="true">
            <Sparkle size={28} weight="duotone" />
          </div>
          <div>
            <p className="activity-celebration-kicker">¡Muy bien!</p>
            <p className="activity-celebration-text">
              Todas las formas están en su lugar.
            </p>
          </div>
        </div>
      ) : (
        <div className="wooden-tray wooden-tray--pieces" role="group" aria-label="Formas para encajar">
          {unplaced.map((piece) => {
            const isSelected = activeShape === piece.id;
            return (
              <button
                key={piece.id}
                type="button"
                className={`shape-piece${isSelected ? " shape-piece--selected" : ""}`}
                aria-label={`Elegir forma: ${piece.label}`}
                aria-pressed={isSelected}
                onClick={() => {
                  setSelectedShape(piece.id);
                  setCalmHint(null);
                }}
              >
                <WoodenShapeSvg shapeId={piece.id} variant="solid" />
                <span>{piece.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function ColorSortingActivity() {
  const [state, setState] = useState(() => createColorSortingState());
  const [selectedTokenId, setSelectedTokenId] = useState<string | null>(null);
  const [calmHint, setCalmHint] = useState<string | null>(null);
  const complete = isColorSortingComplete(state);
  const activeToken =
    state.remaining.find((item) => item.id === selectedTokenId) ??
    state.remaining[0] ??
    null;

  return (
    <div className="montessori-board">
      <div className="montessori-board-head">
        <div>
          <h3>Clasificar colores</h3>
          <p className="child-subtitle">
            Lleva cada ficha redonda al cuenco del mismo color.
          </p>
        </div>
        <button
          type="button"
          className="btn-secondary"
          onClick={() => {
            setState(createColorSortingState());
            setSelectedTokenId(null);
            setCalmHint(null);
          }}
        >
          <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
          Reiniciar
        </button>
      </div>

      <div className="color-bowls-grid" role="group" aria-label="Cuencos de colores">
        {COLOR_SORTING_BOWLS.map((bowl) => {
          const count = state.sortedByBowl[bowl.id];
          return (
            <button
              key={bowl.id}
              type="button"
              className="color-bowl-card"
              style={{ backgroundColor: bowl.surface, borderColor: bowl.fill }}
              aria-label={`Colocar en cuenco ${bowl.label}`}
              disabled={!activeToken}
              onClick={() => {
                if (!activeToken) return;
                const result = sortTokenIntoBowl(state, activeToken.id, bowl.id);
                setState(result.state);
                if (result.outcome === "matched") {
                  setSelectedTokenId(null);
                  setCalmHint(null);
                } else {
                  setCalmHint("Observa el color de la ficha e intenta en otro cuenco.");
                }
              }}
            >
              <span className="bowl-rim" style={{ backgroundColor: bowl.fill }} aria-hidden="true" />
              <span className="bowl-tokens" aria-hidden="true">
                {Array.from({ length: count }).map((_, idx) => (
                  <span
                    key={idx}
                    className="sorted-dot"
                    style={{ backgroundColor: bowl.fill }}
                  />
                ))}
              </span>
              <span className="bowl-label">{bowl.label}</span>
            </button>
          );
        })}
      </div>

      {calmHint && (
        <p className="montessori-hint" role="status" aria-live="polite">
          {calmHint}
        </p>
      )}

      {complete ? (
        <div className="activity-celebration" role="status" aria-live="polite">
          <div className="activity-celebration-icon" aria-hidden="true">
            <Sparkle size={28} weight="duotone" />
          </div>
          <div>
            <p className="activity-celebration-kicker">¡Qué armonía!</p>
            <p className="activity-celebration-text">
              Todos los colores están en su cuenco.
            </p>
          </div>
        </div>
      ) : (
        <div className="wooden-tray wooden-tray--tokens" role="group" aria-label="Fichas por ordenar">
          {state.remaining.map((token) => {
            const bowlMeta = COLOR_SORTING_BOWLS.find((b) => b.id === token.color)!;
            const isSelected = activeToken?.id === token.id;
            return (
              <button
                key={token.id}
                type="button"
                className={`color-token-btn${isSelected ? " color-token-btn--selected" : ""}`}
                aria-label={`Elegir ficha ${bowlMeta.label}`}
                aria-pressed={isSelected}
                onClick={() => {
                  setSelectedTokenId(token.id);
                  setCalmHint(null);
                }}
              >
                <span
                  className="color-token-circle"
                  style={{ backgroundColor: bowlMeta.fill }}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function CalmCanvasActivity() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawingRef = useRef(false);
  const [activeColor, setActiveColor] = useState<string>(CALM_CRAYONS[0].hex);
  const [erasing, setErasing] = useState(false);

  const getPoint = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (event.clientX - rect.left) * scaleX,
      y: (event.clientY - rect.top) * scaleY,
    };
  };

  const startStroke = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const pt = getPoint(event);
    if (!canvas || !ctx || !pt) return;
    canvas.setPointerCapture(event.pointerId);
    drawingRef.current = true;
    ctx.beginPath();
    ctx.moveTo(pt.x, pt.y);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = erasing ? 28 : 10;
    ctx.strokeStyle = erasing ? "#FFFDF9" : activeColor;
    ctx.lineTo(pt.x + 0.1, pt.y + 0.1);
    ctx.stroke();
  };

  const continueStroke = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    const ctx = canvasRef.current?.getContext("2d");
    const pt = getPoint(event);
    if (!ctx || !pt) return;
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
  };

  const endStroke = () => {
    drawingRef.current = false;
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  return (
    <div className="montessori-board">
      <div className="montessori-board-head">
        <div>
          <h3>Lienzo tranquilo</h3>
          <p className="child-subtitle">
            Elige un crayón y dibuja libremente lo que imaginaste.
          </p>
        </div>
        <button type="button" className="btn-secondary" onClick={clearCanvas}>
          <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
          Hoja limpia
        </button>
      </div>

      <div className="crayon-bar" role="group" aria-label="Crayones Montessori">
        {CALM_CRAYONS.map((crayon) => {
          const active = !erasing && activeColor === crayon.hex;
          return (
            <button
              key={crayon.id}
              type="button"
              className={`crayon-btn${active ? " crayon-btn--active" : ""}`}
              style={{ backgroundColor: crayon.hex }}
              aria-label={`Crayón ${crayon.label}`}
              aria-pressed={active}
              onClick={() => {
                setErasing(false);
                setActiveColor(crayon.hex);
              }}
            />
          );
        })}
        <button
          type="button"
          className={`btn-secondary btn-sm${erasing ? " crayon-eraser--active" : ""}`}
          aria-pressed={erasing}
          onClick={() => setErasing((current) => !current)}
        >
          <Eraser size={18} weight="duotone" aria-hidden="true" />
          Borrador
        </button>
      </div>

      <div className="calm-canvas-frame">
        <canvas
          ref={canvasRef}
          width={900}
          height={480}
          className="calm-canvas"
          aria-label="Hoja de dibujo libre"
          onPointerDown={startStroke}
          onPointerMove={continueStroke}
          onPointerUp={endStroke}
          onPointerCancel={endStroke}
        />
      </div>
    </div>
  );
}

const ACTIVITY_CARDS: readonly {
  id: MontessoriActivityId;
  title: string;
  subtitle: string;
  tone: string;
  icon: typeof Shapes;
}[] = [
  {
    id: "shape-inset",
    title: "Encaje de formas",
    subtitle: "Encuentra la silueta de cada figura de madera",
    tone: "terracotta",
    icon: Shapes,
  },
  {
    id: "color-sorting",
    title: "Clasificar colores",
    subtitle: "Ordena las fichas suaves en su cuenco",
    tone: "sage",
    icon: Palette,
  },
  {
    id: "calm-canvas",
    title: "Lienzo tranquilo",
    subtitle: "Dibuja libremente con crayones cálidos",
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
        {activeId === "shape-inset" && <ShapeInsetActivity />}
        {activeId === "color-sorting" && <ColorSortingActivity />}
        {activeId === "calm-canvas" && <CalmCanvasActivity />}
      </section>
    );
  }

  return (
    <section className="montessori-hub" aria-labelledby="montessori-hub-title">
      <div className="child-hero">
        <h2 id="montessori-hub-title">Actividades tranquilas para {profileLabel}</h2>
        <p className="child-subtitle">
          Elige una actividad Montessori para explorar a tu propio ritmo.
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
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
