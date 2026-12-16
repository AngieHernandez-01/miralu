import { useEffect, useState } from "react";
import { Sparkle } from "@phosphor-icons/react";
import {
  checkPatternAnswer,
  PATTERN_LEVELS,
  type PatternSymbol,
} from "../../montessori/montessori-curriculum";
import { NatureSymbolSvg } from "./NatureSymbols";

interface PatternDrag {
  symbol: PatternSymbol;
  x: number;
  y: number;
  startX: number;
  startY: number;
  dragging: boolean;
}

export function PatternSequenceGame() {
  const [levelIndex, setLevelIndex] = useState(0);
  const [roundIndex, setRoundIndex] = useState(0);
  const [solved, setSolved] = useState(false);
  const [hint, setHint] = useState<string | null>(null);
  const [drag, setDrag] = useState<PatternDrag | null>(null);
  const [hoverTarget, setHoverTarget] = useState(false);

  const level = PATTERN_LEVELS[levelIndex];
  const round = level.rounds[roundIndex];

  const attemptChoice = (symbol: PatternSymbol) => {
    if (checkPatternAnswer(round, symbol)) {
      setSolved(true);
      setHint(null);
    } else {
      setHint("Mira el orden que se repite y vuelve a intentarlo.");
    }
  };

  useEffect(() => {
    if (!drag) return;

    const isOverTarget = (x: number, y: number) =>
      document.elementsFromPoint(x, y).some((el) => el.closest("[data-pattern-slot]"));

    const handleMove = (event: PointerEvent) => {
      const moved =
        drag.dragging ||
        Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) > 6;
      setDrag((prev) =>
        prev ? { ...prev, x: event.clientX, y: event.clientY, dragging: moved } : null,
      );
      if (moved) setHoverTarget(isOverTarget(event.clientX, event.clientY));
    };

    const handleUp = (event: PointerEvent) => {
      if (drag.dragging) {
        if (isOverTarget(event.clientX, event.clientY)) {
          attemptChoice(drag.symbol);
        }
      } else {
        attemptChoice(drag.symbol);
      }
      setDrag(null);
      setHoverTarget(false);
    };

    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerup", handleUp);
    window.addEventListener("pointercancel", handleUp);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerup", handleUp);
      window.removeEventListener("pointercancel", handleUp);
    };
  }, [drag, round]);

  const switchLevel = (idx: number) => {
    setLevelIndex(idx);
    setRoundIndex(0);
    setSolved(false);
    setHint(null);
  };

  const nextRound = () => {
    if (roundIndex < level.rounds.length - 1) {
      setRoundIndex(roundIndex + 1);
      setSolved(false);
      setHint(null);
    } else if (levelIndex < PATTERN_LEVELS.length - 1) {
      switchLevel(levelIndex + 1);
    } else {
      setRoundIndex(0);
      setSolved(false);
      setHint(null);
    }
  };

  return (
    <div className="montessori-board">
      <div className="montessori-board-head">
        <div>
          <h3>Secuencias y patrones</h3>
          <p className="child-subtitle">
            Observa el orden y arrastra la figura que sigue en el espacio vacío.
          </p>
        </div>
      </div>

      <div className="level-pills" role="group" aria-label="Nivel de patrones">
        {PATTERN_LEVELS.map((lvl) => (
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

      <div className="pattern-strip" aria-label="Secuencia actual">
        {round.sequence.map((symbol, idx) => (
          <div key={`${round.id}-${idx}`} className="pattern-tile">
            <NatureSymbolSvg symbol={symbol} />
          </div>
        ))}
        <div
          data-pattern-slot="true"
          className={`pattern-tile pattern-tile--slot${solved ? " pattern-tile--solved" : ""}${hoverTarget ? " shape-slot--hover" : ""}`}
        >
          {solved ? <NatureSymbolSvg symbol={round.answer} /> : <span className="pattern-q">?</span>}
        </div>
      </div>

      {hint && (
        <p className="montessori-hint" role="status" aria-live="polite">
          {hint}
        </p>
      )}

      {solved ? (
        <div className="activity-celebration" role="status" aria-live="polite">
          <div className="activity-celebration-icon" aria-hidden="true">
            <Sparkle size={28} weight="duotone" />
          </div>
          <div className="celebration-copy">
            <p className="activity-celebration-kicker">¡Descubriste el patrón!</p>
            <p className="activity-celebration-text">Tu secuencia quedó completa.</p>
          </div>
          <button type="button" className="btn-primary" onClick={nextRound}>
            Siguiente patrón
          </button>
        </div>
      ) : (
        <div className="pattern-choices" role="group" aria-label="Opciones para completar">
          {round.choices.map((symbol) => {
            const isDragged = drag?.dragging && drag.symbol === symbol;
            return (
              <button
                key={symbol}
                type="button"
                className={`pattern-choice-btn draggable-piece${isDragged ? " draggable-piece--ghost" : ""}`}
                aria-label={`Elegir ${symbol}`}
                onPointerDown={(event) => {
                  event.preventDefault();
                  setDrag({
                    symbol,
                    x: event.clientX,
                    y: event.clientY,
                    startX: event.clientX,
                    startY: event.clientY,
                    dragging: false,
                  });
                }}
              >
                <NatureSymbolSvg symbol={symbol} />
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
          <NatureSymbolSvg symbol={drag.symbol} />
        </div>
      )}
    </div>
  );
}
