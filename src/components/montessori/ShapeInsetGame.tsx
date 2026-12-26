import { useCallback, useState } from "react";
import { ArrowCounterClockwise, Sun } from "@phosphor-icons/react";
import { usePointerDrag } from "../../hooks/usePointerDrag";
import {
  createShapeCompositionState,
  createShapeInsetState,
  isShapeCompositionComplete,
  isShapeInsetComplete,
  placeCompositionPiece,
  placeShapeInSlot,
  SHAPE_COMPOSITIONS,
  SHAPE_LEVELS,
  type ShapeId,
} from "../../montessori/montessori-activities";

const GENTLE_ROTATIONS = [-24, 18, -16, 26, -20, 22, -14, 15];

export function WoodenShapeSvg({
  shapeId,
  variant,
  fillOverride,
}: {
  shapeId: ShapeId;
  variant: "solid" | "slot";
  fillOverride?: string;
}) {
  const fill = variant === "solid" ? (fillOverride ?? "#D47555") : "none";
  const stroke = variant === "solid" ? "#7C4A32" : "currentColor";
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

const EXPERT_MODE_INDEX = SHAPE_LEVELS.length;

export function ShapeInsetGame() {
  const [levelIndex, setLevelIndex] = useState(0);
  const [state, setState] = useState(() => createShapeInsetState(0));
  const [selectedShape, setSelectedShape] = useState<ShapeId | null>(null);
  const [compIndex, setCompIndex] = useState(0);
  const [compState, setCompState] = useState(() =>
    createShapeCompositionState(SHAPE_COMPOSITIONS[0].id),
  );
  const [calmHint, setCalmHint] = useState<string | null>(null);

  const isExpertMode = levelIndex === EXPERT_MODE_INDEX;
  const activeLevel = SHAPE_LEVELS[levelIndex] ?? SHAPE_LEVELS[0];

  const complete = isExpertMode
    ? isShapeCompositionComplete(compState)
    : isShapeInsetComplete(state);

  const unplaced = state.shapes.filter((item) => !state.placedIds.includes(item.id));
  const unplacedCompSlots = compState.composition.slots.filter(
    (slot) => !compState.placedSlotIds.includes(slot.slotId),
  );

  const activeShape = isExpertMode
    ? selectedShape && unplacedCompSlots.some((s) => s.shapeId === selectedShape)
      ? selectedShape
      : (unplacedCompSlots[0]?.shapeId ?? null)
    : selectedShape && !state.placedIds.includes(selectedShape)
      ? selectedShape
      : (unplaced[0]?.id ?? null);

  const attemptPlace = useCallback(
    (shapeId: ShapeId, slotId: string) => {
      if (isExpertMode) {
        const result = placeCompositionPiece(compState, shapeId, slotId);
        setCompState(result.state);
        if (result.outcome === "matched") {
          setCalmHint(null);
          setSelectedShape(null);
        } else {
          setCalmHint("Esa figura va en otra parte del dibujo. ¡Observa el contorno!");
        }
        return;
      }

      const result = placeShapeInSlot(state, shapeId, slotId as ShapeId);
      setState(result.state);
      if (result.outcome === "matched") {
        setCalmHint(null);
        setSelectedShape(null);
      } else {
        setCalmHint("Esa pieza encaja en otra silueta. ¡Intenta arrastrarla a su forma!");
      }
    },
    [compState, isExpertMode, state],
  );

  const resolveDropTarget = useCallback((x: number, y: number): string | null => {
    for (const el of document.elementsFromPoint(x, y)) {
      const id = el.closest<HTMLElement>("[data-shape-slot]")?.dataset.shapeSlot;
      if (id) return id;
    }
    return null;
  }, []);

  const { drag, hoverTarget: hoverSlot, startDrag } = usePointerDrag<ShapeId, string>({
    resolveDropTarget,
    onDrop: attemptPlace,
    onTap: (shapeId) => {
      setSelectedShape(shapeId);
      setCalmHint(null);
    },
  });

  const switchLevel = (nextLevel: number) => {
    setLevelIndex(nextLevel);
    if (nextLevel === EXPERT_MODE_INDEX) {
      setCompState(createShapeCompositionState(SHAPE_COMPOSITIONS[compIndex].id));
    } else {
      setState(createShapeInsetState(nextLevel));
    }
    setSelectedShape(null);
    setCalmHint(null);
  };

  const switchComposition = (nextCompIdx: number) => {
    setCompIndex(nextCompIdx);
    setCompState(createShapeCompositionState(SHAPE_COMPOSITIONS[nextCompIdx].id));
    setSelectedShape(null);
    setCalmHint(null);
  };

  return (
    <div className="montessori-board">
      <div className="montessori-board-head">
        <div>
          <h3>Encaje de formas</h3>
          <p className="child-subtitle">
            {isExpertMode
              ? "Arma una escena completa encajando cada figura geométrica en el dibujo."
              : activeLevel.rotatePieces
                ? "Las piezas están giradas: observa bien su contorno y encájalas sin pistas."
                : activeLevel.hideSlotLabels
                  ? "Reconoce cada figura solo por su silueta en el tablero."
                  : "Arrastra cada figura de madera hasta su silueta en el tablero."}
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
        <button
          type="button"
          className={`level-pill${isExpertMode ? " level-pill--active" : ""}`}
          aria-pressed={isExpertMode}
          onClick={() => switchLevel(EXPERT_MODE_INDEX)}
        >
          Experto · Armar figuras
        </button>
      </div>

      {isExpertMode ? (
        <>
          <div className="level-pills" role="group" aria-label="Elegir dibujo para armar">
            {SHAPE_COMPOSITIONS.map((comp, idx) => (
              <button
                key={comp.id}
                type="button"
                className={`level-pill${compIndex === idx ? " level-pill--active" : ""}`}
                aria-pressed={compIndex === idx}
                onClick={() => switchComposition(idx)}
              >
                {comp.title}
              </button>
            ))}
          </div>

          <div
            className="shape-composition-stage"
            style={{
              background: `linear-gradient(180deg, ${compState.composition.skyTint} 0%, ${compState.composition.skyTint} 68%, ${compState.composition.groundTint} 68%, ${compState.composition.groundTint} 100%)`,
            }}
            role="group"
            aria-label={`Escena para armar: ${compState.composition.title}`}
          >
            {compState.composition.slots.map((slot) => {
              const placed = compState.placedSlotIds.includes(slot.slotId);
              const isHovered = hoverSlot === slot.slotId && !placed;
              return (
                <button
                  key={slot.slotId}
                  type="button"
                  data-shape-slot={slot.slotId}
                  className={`shape-composition-slot${placed ? " shape-composition-slot--placed" : ""}${isHovered ? " shape-composition-slot--hover" : ""}`}
                  style={{
                    left: `${(slot.x / 320) * 100}%`,
                    top: `${(slot.y / 220) * 100}%`,
                    width: `${(slot.size / 320) * 100}%`,
                    height: `${(slot.size / 220) * 100}%`,
                    transform: slot.rotation ? `rotate(${slot.rotation}deg)` : undefined,
                  }}
                  aria-label={`Espacio: ${slot.label}`}
                  disabled={placed}
                  onClick={() => {
                    if (activeShape) attemptPlace(activeShape, slot.slotId);
                  }}
                >
                  <WoodenShapeSvg
                    shapeId={slot.shapeId}
                    variant={placed ? "solid" : "slot"}
                    fillOverride={slot.fill}
                  />
                </button>
              );
            })}
          </div>
        </>
      ) : (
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
                {(!activeLevel.hideSlotLabels || placed) && <span>{slot.label}</span>}
              </button>
            );
          })}
        </div>
      )}

      {calmHint && (
        <p className="montessori-hint" role="status" aria-live="polite">
          {calmHint}
        </p>
      )}

      {complete ? (
        <div className="activity-celebration" role="status" aria-live="polite">
          <div className="activity-celebration-icon" aria-hidden="true">
            <Sun size={28} weight="duotone" />
          </div>
          <div className="celebration-copy">
            <p className="activity-celebration-kicker">¡Lo lograste!</p>
            <p className="activity-celebration-text">
              {isExpertMode
                ? `Armaste "${compState.composition.title}" con figuras geométricas.`
                : "Todas las formas están en su lugar."}
            </p>
          </div>
          {isExpertMode ? (
            compIndex < SHAPE_COMPOSITIONS.length - 1 && (
              <button
                type="button"
                className="btn-primary"
                onClick={() => switchComposition(compIndex + 1)}
              >
                Siguiente dibujo
              </button>
            )
          ) : (
            <button
              type="button"
              className="btn-primary"
              onClick={() => switchLevel(levelIndex + 1)}
            >
              {levelIndex < SHAPE_LEVELS.length - 1 ? "Siguiente nivel" : "Probar modo experto"}
            </button>
          )}
        </div>
      ) : isExpertMode ? (
        <div
          className="wooden-tray wooden-tray--pieces"
          role="group"
          aria-label="Figuras para armar el dibujo"
        >
          {unplacedCompSlots.map((slot) => {
            const isSelected = activeShape === slot.shapeId;
            const isBeingDragged = drag?.dragging && drag.payload === slot.shapeId;
            return (
              <button
                key={slot.slotId}
                type="button"
                className={`shape-piece draggable-piece${isSelected ? " shape-piece--selected" : ""}${isBeingDragged ? " draggable-piece--ghost" : ""}`}
                aria-label={`Arrastrar o elegir pieza: ${slot.label}`}
                aria-pressed={isSelected}
                onPointerDown={(event) => startDrag(slot.shapeId, event)}
              >
                <WoodenShapeSvg shapeId={slot.shapeId} variant="solid" fillOverride={slot.fill} />
                <span>{slot.label.split(" (")[0]}</span>
              </button>
            );
          })}
        </div>
      ) : (
        <div
          className={`wooden-tray wooden-tray--pieces${state.shapes.length > 4 ? " wooden-tray--many" : ""}`}
          role="group"
          aria-label="Formas para arrastrar"
        >
          {unplaced.map((piece, idx) => {
            const isSelected = activeShape === piece.id;
            const isBeingDragged = drag?.dragging && drag.payload === piece.id;
            const angle = activeLevel.rotatePieces
              ? GENTLE_ROTATIONS[idx % GENTLE_ROTATIONS.length]
              : 0;
            return (
              <button
                key={piece.id}
                type="button"
                className={`shape-piece draggable-piece${isSelected ? " shape-piece--selected" : ""}${isBeingDragged ? " draggable-piece--ghost" : ""}`}
                aria-label={`Arrastrar o elegir forma: ${piece.label}`}
                aria-pressed={isSelected}
                onPointerDown={(event) => startDrag(piece.id, event)}
              >
                <span
                  className="shape-piece-rotator"
                  style={angle ? { transform: `rotate(${angle}deg)` } : undefined}
                >
                  <WoodenShapeSvg shapeId={piece.id} variant="solid" />
                </span>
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
          <WoodenShapeSvg shapeId={drag.payload} variant="solid" />
        </div>
      )}
    </div>
  );
}
