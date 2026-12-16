import { useEffect, useState } from "react";
import { ArrowCounterClockwise, Sparkle } from "@phosphor-icons/react";
import {
  createShapeInsetState,
  isShapeInsetComplete,
  placeShapeInSlot,
  SHAPE_LEVELS,
  type ShapeId,
} from "../../montessori/montessori-activities";

export function WoodenShapeSvg({
  shapeId,
  variant,
}: {
  shapeId: ShapeId;
  variant: "solid" | "slot";
}) {
  const fill = variant === "solid" ? "#D47555" : "none";
  const stroke = variant === "solid" ? "#9C4A2F" : "currentColor";
  const dash = variant === "slot" ? "6 5" : undefined;

  return (
    <svg viewBox="0 0 100 100" className="montessori-shape-svg" aria-hidden="true">
      {shapeId === "circle" && (
        <circle cx="50" cy="50" r="34" fill={fill} stroke={stroke} strokeWidth={3.5} strokeDasharray={dash} />
      )}
      {shapeId === "triangle" && (
        <path
          d="M50 14L86 82H14L50 14Z"
          fill={fill}
          stroke={stroke}
          strokeWidth={3.5}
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
          strokeWidth={3.5}
          strokeDasharray={dash}
        />
      )}
      {shapeId === "semicircle" && (
        <path
          d="M14 68C14 40 30 22 50 22C70 22 86 40 86 68H14Z"
          fill={fill}
          stroke={stroke}
          strokeWidth={3.5}
          strokeLinejoin="round"
          strokeDasharray={dash}
        />
      )}
      {shapeId === "star" && (
        <path
          d="M50 12L61 36L88 39L68 57L73 84L50 71L27 84L32 57L12 39L39 36L50 12Z"
          fill={fill}
          stroke={stroke}
          strokeWidth={3.5}
          strokeLinejoin="round"
          strokeDasharray={dash}
        />
      )}
      {shapeId === "heart" && (
        <path
          d="M50 84C50 84 16 62 16 38C16 25 26 16 37 16C44 16 48 20 50 24C52 20 56 16 63 16C74 16 84 25 84 38C84 62 50 84 50 84Z"
          fill={fill}
          stroke={stroke}
          strokeWidth={3.5}
          strokeLinejoin="round"
          strokeDasharray={dash}
        />
      )}
      {shapeId === "leaf" && (
        <path
          d="M22 78C20 44 44 18 78 20C80 54 56 80 22 78Z"
          fill={fill}
          stroke={stroke}
          strokeWidth={3.5}
          strokeLinejoin="round"
          strokeDasharray={dash}
        />
      )}
      {shapeId === "diamond" && (
        <path
          d="M50 12L84 50L50 88L16 50L50 12Z"
          fill={fill}
          stroke={stroke}
          strokeWidth={3.5}
          strokeLinejoin="round"
          strokeDasharray={dash}
        />
      )}
      {shapeId === "pentagon" && (
        <path
          d="M50 14L84 40L71 82H29L16 40L50 14Z"
          fill={fill}
          stroke={stroke}
          strokeWidth={3.5}
          strokeLinejoin="round"
          strokeDasharray={dash}
        />
      )}
      {shapeId === "oval" && (
        <ellipse
          cx="50"
          cy="50"
          rx="38"
          ry="25"
          fill={fill}
          stroke={stroke}
          strokeWidth={3.5}
          strokeDasharray={dash}
        />
      )}
    </svg>
  );
}

interface DragState {
  shapeId: ShapeId;
  x: number;
  y: number;
  startX: number;
  startY: number;
  dragging: boolean;
}

export function ShapeInsetGame() {
  const [levelIndex, setLevelIndex] = useState(0);
  const [state, setState] = useState(() => createShapeInsetState(0));
  const [selectedShape, setSelectedShape] = useState<ShapeId | null>(null);
  const [drag, setDrag] = useState<DragState | null>(null);
  const [hoverSlot, setHoverSlot] = useState<ShapeId | null>(null);
  const [calmHint, setCalmHint] = useState<string | null>(null);

  const complete = isShapeInsetComplete(state);
  const unplaced = state.shapes.filter((item) => !state.placedIds.includes(item.id));
  const activeShape =
    selectedShape && !state.placedIds.includes(selectedShape)
      ? selectedShape
      : (unplaced[0]?.id ?? null);

  const attemptPlace = (shapeId: ShapeId, slotId: ShapeId) => {
    const result = placeShapeInSlot(state, shapeId, slotId);
    setState(result.state);
    if (result.outcome === "matched") {
      setCalmHint(null);
      setSelectedShape(null);
    } else {
      setCalmHint("Esa pieza encaja en otra silueta. ¡Intenta arrastrarla a su forma!");
    }
  };

  useEffect(() => {
    if (!drag) return;

    const findDropSlot = (x: number, y: number): ShapeId | null => {
      const elements = document.elementsFromPoint(x, y);
      for (const el of elements) {
        const slotEl = el.closest<HTMLElement>("[data-shape-slot]");
        const id = slotEl?.dataset.shapeSlot as ShapeId | undefined;
        if (id) return id;
      }
      return null;
    };

    const handleMove = (event: PointerEvent) => {
      const moved =
        drag.dragging ||
        Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) > 6;
      setDrag((prev) =>
        prev ? { ...prev, x: event.clientX, y: event.clientY, dragging: moved } : null,
      );
      if (moved) {
        setHoverSlot(findDropSlot(event.clientX, event.clientY));
      }
    };

    const handleUp = (event: PointerEvent) => {
      if (drag.dragging) {
        const target = findDropSlot(event.clientX, event.clientY);
        if (target) attemptPlace(drag.shapeId, target);
      } else {
        setSelectedShape(drag.shapeId);
        setCalmHint(null);
      }
      setDrag(null);
      setHoverSlot(null);
    };

    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerup", handleUp);
    window.addEventListener("pointercancel", handleUp);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerup", handleUp);
      window.removeEventListener("pointercancel", handleUp);
    };
  }, [drag, state]);

  const switchLevel = (nextLevel: number) => {
    setLevelIndex(nextLevel);
    setState(createShapeInsetState(nextLevel));
    setSelectedShape(null);
    setCalmHint(null);
  };

  return (
    <div className="montessori-board">
      <div className="montessori-board-head">
        <div>
          <h3>Encaje de formas</h3>
          <p className="child-subtitle">
            Arrastra cada figura de madera hasta su silueta en el tablero.
          </p>
        </div>
        <button
          type="button"
          className="btn-secondary"
          onClick={() => switchLevel(levelIndex)}
        >
          <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
          Reiniciar
        </button>
      </div>

      <div className="level-pills" role="group" aria-label="Elegir nivel de formas">
        {SHAPE_LEVELS.map((lvl) => (
          <button
            key={lvl.index}
            type="button"
            className={`level-pill${levelIndex === lvl.index ? " level-pill--active" : ""}`}
            aria-pressed={levelIndex === lvl.index}
            onClick={() => switchLevel(lvl.index)}
          >
            {lvl.title}
          </button>
        ))}
      </div>

      <div
        className={`wooden-tray wooden-tray--slots${state.shapes.length > 4 ? " wooden-tray--many" : ""}`}
        role="group"
        aria-label="Siluetas del tablero"
      >
        {state.shapes.map((slot) => {
          const placed = state.placedIds.includes(slot.id);
          const isHovered = hoverSlot === slot.id && !placed;
          return (
            <button
              key={slot.id}
              type="button"
              data-shape-slot={slot.id}
              className={`shape-slot${placed ? " shape-slot--placed" : ""}${isHovered ? " shape-slot--hover" : ""}`}
              aria-label={`Silueta: ${slot.label}`}
              disabled={placed}
              onClick={() => {
                if (activeShape) attemptPlace(activeShape, slot.id);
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
          <div className="celebration-copy">
            <p className="activity-celebration-kicker">¡Lo lograste!</p>
            <p className="activity-celebration-text">
              Todas las formas están en su lugar.
            </p>
          </div>
          {levelIndex < SHAPE_LEVELS.length - 1 && (
            <button
              type="button"
              className="btn-primary"
              onClick={() => switchLevel(levelIndex + 1)}
            >
              Siguiente nivel
            </button>
          )}
        </div>
      ) : (
        <div
          className={`wooden-tray wooden-tray--pieces${state.shapes.length > 4 ? " wooden-tray--many" : ""}`}
          role="group"
          aria-label="Formas para arrastrar"
        >
          {unplaced.map((piece) => {
            const isSelected = activeShape === piece.id;
            const isBeingDragged = drag?.dragging && drag.shapeId === piece.id;
            return (
              <button
                key={piece.id}
                type="button"
                className={`shape-piece draggable-piece${isSelected ? " shape-piece--selected" : ""}${isBeingDragged ? " draggable-piece--ghost" : ""}`}
                aria-label={`Arrastrar o elegir forma: ${piece.label}`}
                aria-pressed={isSelected}
                onPointerDown={(event) => {
                  event.preventDefault();
                  setDrag({
                    shapeId: piece.id,
                    x: event.clientX,
                    y: event.clientY,
                    startX: event.clientX,
                    startY: event.clientY,
                    dragging: false,
                  });
                }}
              >
                <WoodenShapeSvg shapeId={piece.id} variant="solid" />
                <span>{piece.label}</span>
              </button>
            );
          })}
        </div>
      )}

      {drag?.dragging && (
        <div
          className="floating-drag-piece"
          style={{ left: drag.x, top: drag.y }}
          aria-hidden="true"
        >
          <WoodenShapeSvg shapeId={drag.shapeId} variant="solid" />
        </div>
      )}
    </div>
  );
}
