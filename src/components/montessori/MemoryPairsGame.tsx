import { useEffect, useState } from "react";
import { ArrowCounterClockwise, Leaf, Sparkle } from "@phosphor-icons/react";
import {
  createMemoryState,
  flipMemoryCard,
  isMemoryComplete,
  MEMORY_LEVEL_TITLES,
  resolveMemoryMismatch,
} from "../../montessori/montessori-curriculum";
import { NatureSymbolSvg } from "./NatureSymbols";

export function MemoryPairsGame() {
  const [levelIndex, setLevelIndex] = useState(0);
  const [state, setState] = useState(() => createMemoryState(0));
  const complete = isMemoryComplete(state);

  useEffect(() => {
    if (!state.pendingMismatch) return;
    const timer = window.setTimeout(() => {
      setState((current) => resolveMemoryMismatch(current));
    }, 900);
    return () => window.clearTimeout(timer);
  }, [state.pendingMismatch]);

  const switchLevel = (idx: number) => {
    setLevelIndex(idx);
    setState(createMemoryState(idx));
  };

  return (
    <div className="montessori-board">
      <div className="montessori-board-head">
        <div>
          <h3>Memorama de naturaleza</h3>
          <p className="child-subtitle">
            Destapa dos tarjetas de madera y encuentra los pares iguales con calma.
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

      <div className="level-pills" role="group" aria-label="Nivel de memoria">
        {MEMORY_LEVEL_TITLES.map((title, idx) => (
          <button
            key={title}
            type="button"
            className={`level-pill${levelIndex === idx ? " level-pill--active" : ""}`}
            aria-pressed={levelIndex === idx}
            onClick={() => switchLevel(idx)}
          >
            {title}
          </button>
        ))}
      </div>

      <div
        className={`memory-grid${state.cards.length >= 12 ? " memory-grid--large" : ""}`}
        role="group"
        aria-label="Tarjetas de memoria"
      >
        {state.cards.map((card) => {
          const isMatched = state.matchedSymbols.includes(card.symbol);
          const isRevealed = isMatched || state.flippedIds.includes(card.id);
          return (
            <button
              key={card.id}
              type="button"
              className={`memory-card${isRevealed ? " memory-card--open" : ""}${isMatched ? " memory-card--matched" : ""}`}
              aria-label={isRevealed ? `Tarjeta descubierta: ${card.symbol}` : "Voltear tarjeta"}
              disabled={isRevealed || state.pendingMismatch}
              onClick={() => setState((current) => flipMemoryCard(current, card.id))}
            >
              {isRevealed ? (
                <NatureSymbolSvg symbol={card.symbol} />
              ) : (
                <Leaf size={30} weight="duotone" aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>

      {complete && (
        <div className="activity-celebration" role="status" aria-live="polite">
          <div className="activity-celebration-icon" aria-hidden="true">
            <Sparkle size={28} weight="duotone" />
          </div>
          <div className="celebration-copy">
            <p className="activity-celebration-kicker">¡Excelente memoria!</p>
            <p className="activity-celebration-text">Encontraste todos los pares de la naturaleza.</p>
          </div>
          {levelIndex < MEMORY_LEVEL_TITLES.length - 1 && (
            <button
              type="button"
              className="btn-primary"
              onClick={() => switchLevel(levelIndex + 1)}
            >
              Siguiente nivel
            </button>
          )}
        </div>
      )}
    </div>
  );
}
