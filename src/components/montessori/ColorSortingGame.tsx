import { useEffect, useState } from "react";
import { ArrowCounterClockwise, Sparkle } from "@phosphor-icons/react";
import {
  COLOR_LEVELS,
  createColorSortingState,
  isColorSortingComplete,
  sortTokenIntoBowl,
  type SortingColorId,
} from "../../montessori/montessori-activities";

interface TokenDrag {
  tokenId: string;
  color: SortingColorId;
  fill: string;
  x: number;
  y: number;
  startX: number;
  startY: number;
  dragging: boolean;
}

export function ColorSortingGame() {
  const [levelIndex, setLevelIndex] = useState(0);
  const [state, setState] = useState(() => createColorSortingState(0));
  const [selectedTokenId, setSelectedTokenId] = useState<string | null>(null);
  const [drag, setDrag] = useState<TokenDrag | null>(null);
  const [hoverBowl, setHoverBowl] = useState<SortingColorId | null>(null);
  const [calmHint, setCalmHint] = useState<string | null>(null);

  const complete = isColorSortingComplete(state);
  const activeToken =
    state.remaining.find((item) => item.id === selectedTokenId) ??
    state.remaining[0] ??
    null;

  const attemptSort = (tokenId: string, bowlId: SortingColorId) => {
    const result = sortTokenIntoBowl(state, tokenId, bowlId);
    setState(result.state);
    if (result.outcome === "matched") {
      setSelectedTokenId(null);
      setCalmHint(null);
    } else {
      setCalmHint("Mira el color de la ficha y arrástrala al cuenco igual.");
    }
  };

  useEffect(() => {
    if (!drag) return;

    const findDropBowl = (x: number, y: number): SortingColorId | null => {
      const elements = document.elementsFromPoint(x, y);
      for (const el of elements) {
        const bowlEl = el.closest<HTMLElement>("[data-color-bowl]");
        const id = bowlEl?.dataset.colorBowl as SortingColorId | undefined;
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
        setHoverBowl(findDropBowl(event.clientX, event.clientY));
      }
    };

    const handleUp = (event: PointerEvent) => {
      if (drag.dragging) {
        const target = findDropBowl(event.clientX, event.clientY);
        if (target) attemptSort(drag.tokenId, target);
      } else {
        setSelectedTokenId(drag.tokenId);
        setCalmHint(null);
      }
      setDrag(null);
      setHoverBowl(null);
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
    setState(createColorSortingState(nextLevel));
    setSelectedTokenId(null);
    setCalmHint(null);
  };

  return (
    <div className="montessori-board">
      <div className="montessori-board-head">
        <div>
          <h3>Clasificar colores</h3>
          <p className="child-subtitle">
            Arrastra cada ficha redonda hasta el cuenco de su mismo color.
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

      <div className="level-pills" role="group" aria-label="Elegir nivel de colores">
        {COLOR_LEVELS.map((lvl) => (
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
        className={`color-bowls-grid${state.bowls.length > 3 ? " color-bowls-grid--five" : ""}`}
        role="group"
        aria-label="Cuencos de colores"
      >
        {state.bowls.map((bowl) => {
          const count = state.sortedByBowl[bowl.id];
          const isHovered = hoverBowl === bowl.id;
          return (
            <button
              key={bowl.id}
              type="button"
              data-color-bowl={bowl.id}
              className={`color-bowl-card${isHovered ? " color-bowl-card--hover" : ""}`}
              style={{ backgroundColor: bowl.surface, borderColor: bowl.fill }}
              aria-label={`Colocar en cuenco ${bowl.label}`}
              disabled={!activeToken}
              onClick={() => {
                if (activeToken) attemptSort(activeToken.id, bowl.id);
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
          <div className="celebration-copy">
            <p className="activity-celebration-kicker">¡Qué armonía!</p>
            <p className="activity-celebration-text">
              Todos los colores están en su cuenco.
            </p>
          </div>
          {levelIndex < COLOR_LEVELS.length - 1 && (
            <button
              type="button"
              className="btn-primary"
              onClick={() => switchLevel(levelIndex + 1)}
            >
              Siguiente nivel (5 colores)
            </button>
          )}
        </div>
      ) : (
        <div className="wooden-tray wooden-tray--tokens" role="group" aria-label="Fichas para arrastrar">
          {state.remaining.map((token) => {
            const bowlMeta = state.bowls.find((b) => b.id === token.color)!;
            const isSelected = activeToken?.id === token.id;
            const isBeingDragged = drag?.dragging && drag.tokenId === token.id;
            return (
              <button
                key={token.id}
                type="button"
                className={`color-token-btn draggable-piece${isSelected ? " color-token-btn--selected" : ""}${isBeingDragged ? " draggable-piece--ghost" : ""}`}
                aria-label={`Arrastrar ficha ${bowlMeta.label}`}
                aria-pressed={isSelected}
                onPointerDown={(event) => {
                  event.preventDefault();
                  setDrag({
                    tokenId: token.id,
                    color: token.color,
                    fill: bowlMeta.fill,
                    x: event.clientX,
                    y: event.clientY,
                    startX: event.clientX,
                    startY: event.clientY,
                    dragging: false,
                  });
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

      {drag?.dragging && (
        <div
          className="floating-drag-token"
          style={{ left: drag.x, top: drag.y, backgroundColor: drag.fill }}
          aria-hidden="true"
        />
      )}
    </div>
  );
}
