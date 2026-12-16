import { useEffect, useState } from "react";
import { ArrowCounterClockwise, Sparkle } from "@phosphor-icons/react";
import {
  createWoodenPuzzleState,
  isWoodenPuzzleComplete,
  placePuzzlePiece,
  WOODEN_PUZZLES,
} from "../../montessori/montessori-activities";

const QUADRANT_VIEWBOX = [
  "0 0 160 120",
  "160 0 160 120",
  "0 120 160 120",
  "160 120 160 120",
] as const;

function PuzzleSceneArtwork({
  theme,
  quadrant,
  faded = false,
}: {
  theme: "butterfly" | "garden";
  quadrant: number;
  faded?: boolean;
}) {
  return (
    <svg
      viewBox={QUADRANT_VIEWBOX[quadrant]}
      className={`puzzle-svg${faded ? " puzzle-svg--faded" : ""}`}
      aria-hidden="true"
    >
      {theme === "butterfly" ? (
        <>
          <rect width="320" height="240" fill="#FBF4E4" />
          <circle cx="272" cy="48" r="28" fill="#F4CE75" />
          <path d="M0 190C80 168 180 168 320 188V240H0V190Z" fill="#C7DEC9" />
          {/* Left wings */}
          <ellipse cx="108" cy="102" rx="52" ry="42" transform="rotate(-18 108 102)" fill="#E28858" />
          <ellipse cx="116" cy="154" rx="40" ry="30" transform="rotate(14 116 154)" fill="#ECA66C" />
          <circle cx="96" cy="96" r="14" fill="#FBF0D1" />
          <circle cx="112" cy="154" r="10" fill="#FBF0D1" />
          {/* Right wings */}
          <ellipse cx="212" cy="102" rx="52" ry="42" transform="rotate(18 212 102)" fill="#E28858" />
          <ellipse cx="204" cy="154" rx="40" ry="30" transform="rotate(-14 204 154)" fill="#ECA66C" />
          <circle cx="224" cy="96" r="14" fill="#FBF0D1" />
          <circle cx="208" cy="154" r="10" fill="#FBF0D1" />
          {/* Body & antennae */}
          <rect x="150" y="76" width="20" height="96" rx="10" fill="#2B4D42" />
          <circle cx="160" cy="68" r="14" fill="#2B4D42" />
          <path d="M154 56C146 38 134 34 128 38" stroke="#2B4D42" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M166 56C174 38 186 34 192 38" stroke="#2B4D42" strokeWidth="4" strokeLinecap="round" fill="none" />
        </>
      ) : (
        <>
          <rect width="320" height="240" fill="#E6F2F7" />
          <circle cx="68" cy="54" r="30" fill="#F3CA6A" />
          <path d="M196 58C196 48 206 42 216 42C222 32 236 28 248 32C260 35 268 44 270 54C280 56 286 64 286 72H196V58Z" fill="#FFFDF9" />
          <path d="M0 166C90 140 210 144 320 164V240H0V166Z" fill="#B6D4BE" />
          <path d="M0 198C110 182 220 184 320 196V240H0V198Z" fill="#89B59B" />
          {/* Cozy little house + flower */}
          <rect x="180" y="128" width="84" height="68" rx="8" fill="#FAF2E4" stroke="#C9B496" strokeWidth="4" />
          <path d="M168 134L222 86L276 134H168Z" fill="#D47555" />
          <rect x="208" y="156" width="26" height="40" rx="6" fill="#6F5643" />
          <path d="M98 196V124" stroke="#2F5D50" strokeWidth="6" strokeLinecap="round" />
          <circle cx="98" cy="108" r="16" fill="#E39072" />
          <circle cx="82" cy="120" r="14" fill="#E39072" />
          <circle cx="114" cy="120" r="14" fill="#E39072" />
          <circle cx="98" cy="118" r="11" fill="#F4CE72" />
        </>
      )}
    </svg>
  );
}

interface PuzzleDrag {
  pieceIndex: number;
  x: number;
  y: number;
  startX: number;
  startY: number;
  dragging: boolean;
}

export function WoodenPuzzleGame() {
  const [puzzleId, setPuzzleId] = useState(WOODEN_PUZZLES[0].id);
  const [state, setState] = useState(() => createWoodenPuzzleState(WOODEN_PUZZLES[0].id));
  const [selectedPiece, setSelectedPiece] = useState<number | null>(null);
  const [drag, setDrag] = useState<PuzzleDrag | null>(null);
  const [hoverSlot, setHoverSlot] = useState<number | null>(null);
  const [calmHint, setCalmHint] = useState<string | null>(null);

  const puzzleDef = WOODEN_PUZZLES.find((p) => p.id === puzzleId) ?? WOODEN_PUZZLES[0];
  const complete = isWoodenPuzzleComplete(state);
  const unplaced = state.trayOrder.filter((idx) => !state.placedSlots.includes(idx));
  const activePiece =
    selectedPiece !== null && !state.placedSlots.includes(selectedPiece)
      ? selectedPiece
      : (unplaced[0] ?? null);

  const attemptPlace = (pieceIndex: number, slotIndex: number) => {
    const result = placePuzzlePiece(state, pieceIndex, slotIndex);
    setState(result.state);
    if (result.outcome === "matched") {
      setCalmHint(null);
      setSelectedPiece(null);
    } else {
      setCalmHint("Mira el dibujo suave del fondo para encontrar dónde encaja esta pieza.");
    }
  };

  useEffect(() => {
    if (!drag) return;

    const findSlot = (x: number, y: number): number | null => {
      const elements = document.elementsFromPoint(x, y);
      for (const el of elements) {
        const slotEl = el.closest<HTMLElement>("[data-puzzle-slot]");
        if (slotEl?.dataset.puzzleSlot !== undefined) {
          return Number.parseInt(slotEl.dataset.puzzleSlot, 10);
        }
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
        setHoverSlot(findSlot(event.clientX, event.clientY));
      }
    };

    const handleUp = (event: PointerEvent) => {
      if (drag.dragging) {
        const target = findSlot(event.clientX, event.clientY);
        if (target !== null) attemptPlace(drag.pieceIndex, target);
      } else {
        setSelectedPiece(drag.pieceIndex);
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

  const switchPuzzle = (nextId: string) => {
    setPuzzleId(nextId);
    setState(createWoodenPuzzleState(nextId));
    setSelectedPiece(null);
    setCalmHint(null);
  };

  return (
    <div className="montessori-board">
      <div className="montessori-board-head">
        <div>
          <h3>Rompecabezas de madera</h3>
          <p className="child-subtitle">
            Arrastra cada pieza sobre el tablero para completar la ilustración.
          </p>
        </div>
        <button
          type="button"
          className="btn-secondary"
          onClick={() => switchPuzzle(puzzleId)}
        >
          <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
          Reiniciar
        </button>
      </div>

      <div className="level-pills" role="group" aria-label="Elegir rompecabezas">
        {WOODEN_PUZZLES.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`level-pill${puzzleId === item.id ? " level-pill--active" : ""}`}
            aria-pressed={puzzleId === item.id}
            onClick={() => switchPuzzle(item.id)}
          >
            {item.title}
          </button>
        ))}
      </div>

      <div className="puzzle-board-grid" role="group" aria-label="Tablero del rompecabezas">
        {[0, 1, 2, 3].map((slotIndex) => {
          const placed = state.placedSlots.includes(slotIndex);
          const isHovered = hoverSlot === slotIndex && !placed;
          return (
            <button
              key={slotIndex}
              type="button"
              data-puzzle-slot={slotIndex}
              className={`puzzle-slot${placed ? " puzzle-slot--placed" : ""}${isHovered ? " puzzle-slot--hover" : ""}`}
              aria-label={`Espacio ${slotIndex + 1} del rompecabezas`}
              disabled={placed}
              onClick={() => {
                if (activePiece !== null) attemptPlace(activePiece, slotIndex);
              }}
            >
              <PuzzleSceneArtwork
                theme={puzzleDef.theme}
                quadrant={slotIndex}
                faded={!placed}
              />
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
            <p className="activity-celebration-kicker">¡Cuadro completo!</p>
            <p className="activity-celebration-text">
              Armaste "{puzzleDef.title}" pieza por pieza.
            </p>
          </div>
        </div>
      ) : (
        <div className="puzzle-tray" role="group" aria-label="Piezas para arrastrar">
          {unplaced.map((pieceIndex) => {
            const isSelected = activePiece === pieceIndex;
            const isBeingDragged = drag?.dragging && drag.pieceIndex === pieceIndex;
            return (
              <button
                key={pieceIndex}
                type="button"
                className={`puzzle-piece draggable-piece${isSelected ? " puzzle-piece--selected" : ""}${isBeingDragged ? " draggable-piece--ghost" : ""}`}
                aria-label={`Arrastrar pieza ${pieceIndex + 1}`}
                aria-pressed={isSelected}
                onPointerDown={(event) => {
                  event.preventDefault();
                  setDrag({
                    pieceIndex,
                    x: event.clientX,
                    y: event.clientY,
                    startX: event.clientX,
                    startY: event.clientY,
                    dragging: false,
                  });
                }}
              >
                <PuzzleSceneArtwork theme={puzzleDef.theme} quadrant={pieceIndex} />
              </button>
            );
          })}
        </div>
      )}

      {drag?.dragging && (
        <div
          className="floating-drag-puzzle"
          style={{ left: drag.x, top: drag.y }}
          aria-hidden="true"
        >
          <PuzzleSceneArtwork theme={puzzleDef.theme} quadrant={drag.pieceIndex} />
        </div>
      )}
    </div>
  );
}
