import { useCallback, useState } from "react";
import { ArrowCounterClockwise, Sparkle } from "@phosphor-icons/react";
import { usePointerDrag } from "../../hooks/usePointerDrag";
import {
  createPinkTowerState,
  expectedNextTowerSize,
  isPinkTowerComplete,
  PINK_TOWER_LEVELS,
  placePinkTowerBlock,
} from "../../montessori/montessori-advanced";

function blockWidthPercent(size: number, total: number): number {
  return Math.round(34 + (size / total) * 62);
}

export function PinkTowerGame() {
  const [levelIndex, setLevelIndex] = useState(0);
  const [state, setState] = useState(() => createPinkTowerState(0));
  const [calmHint, setCalmHint] = useState<string | null>(null);

  const complete = isPinkTowerComplete(state);
  const expected = expectedNextTowerSize(state);

  const attemptPlace = useCallback(
    (blockSize: number) => {
      const result = placePinkTowerBlock(state, blockSize);
      setState(result.state);
      if (result.outcome === "matched") {
        setCalmHint(null);
      } else {
        setCalmHint("Busca primero el bloque más grande que queda para hacer una base firme.");
      }
    },
    [state],
  );

  const resolveDropTarget = useCallback((x: number, y: number) => {
    const over = document
      .elementsFromPoint(x, y)
      .some((el) => el.closest("[data-tower-base]"));
    return over ? "tower" : null;
  }, []);

  const { drag, hoverTarget, startDrag } = usePointerDrag<number, "tower">({
    resolveDropTarget,
    onDrop: (size) => attemptPlace(size),
    onTap: (size) => attemptPlace(size),
  });

  const switchLevel = (idx: number) => {
    setLevelIndex(idx);
    setState(createPinkTowerState(idx));
    setCalmHint(null);
  };

  return (
    <div className="montessori-board">
      <div className="montessori-board-head">
        <div>
          <h3>La Torre Rosa</h3>
          <p className="child-subtitle">
            Arrastra los bloques de madera desde el más grande abajo hasta el más pequeño arriba.
          </p>
        </div>
        <button
          type="button"
          className="btn-secondary btn-sm"
          onClick={() => switchLevel(levelIndex)}
        >
          <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
          Reiniciar
        </button>
      </div>

      <div className="level-pills" role="group" aria-label="Nivel de la Torre Rosa">
        {PINK_TOWER_LEVELS.map((lvl) => (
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
        data-tower-base="true"
        className={`pink-tower-stage${hoverTarget ? " shape-slot--hover" : ""}`}
        aria-label="Base de la Torre Rosa"
      >
        {!complete && expected !== null && (
          <div
            className="pink-tower-ghost"
            style={{ width: `${blockWidthPercent(expected, state.totalBlocks)}%` }}
            aria-hidden="true"
          >
            Siguiente bloque
          </div>
        )}
        <div className="pink-tower-stack">
          {[...state.placedSizes].reverse().map((size) => (
            <div
              key={size}
              className="pink-tower-block pink-tower-block--placed"
              style={{ width: `${blockWidthPercent(size, state.totalBlocks)}%` }}
            />
          ))}
        </div>
        <div className="pink-tower-floor" aria-hidden="true" />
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
            <p className="activity-celebration-kicker">¡Torre en equilibrio!</p>
            <p className="activity-celebration-text">
              Ordenaste cada bloque del más grande al más pequeño.
            </p>
          </div>
          {levelIndex < PINK_TOWER_LEVELS.length - 1 && (
            <button
              type="button"
              className="btn-primary"
              onClick={() => switchLevel(levelIndex + 1)}
            >
              Nivel 2 (6 bloques)
            </button>
          )}
        </div>
      ) : (
        <div className="pink-tower-tray" role="group" aria-label="Bloques para arrastrar">
          {state.remainingSizes.map((size) => {
            const isDragged = drag?.dragging && drag.payload === size;
            const px = 42 + size * 14;
            return (
              <button
                key={size}
                type="button"
                className={`pink-tower-piece draggable-piece${isDragged ? " draggable-piece--ghost" : ""}`}
                style={{ width: px, height: Math.max(44, Math.round(px * 0.56)) }}
                aria-label={`Bloque tamaño ${size}`}
                onPointerDown={(event) => startDrag(size, event)}
              />
            );
          })}
        </div>
      )}

      {drag?.dragging && (
        <div
          className="floating-drag-tower"
          style={{
            left: drag.x,
            top: drag.y,
            width: 48 + drag.payload * 14,
            height: 44,
          }}
          aria-hidden="true"
        />
      )}
    </div>
  );
}
