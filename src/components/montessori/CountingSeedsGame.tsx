import { useState } from "react";
import {
  ArrowCounterClockwise,
  MinusCircle,
  PlusCircle,
  SpeakerHigh,
  Sparkle,
} from "@phosphor-icons/react";
import { speakCalmSpanish, useSpeechAvailable } from "../../montessori/calm-speech";
import {
  COUNTING_LEVEL_TITLES,
  COUNTING_ROUNDS,
} from "../../montessori/montessori-curriculum";

export function CountingSeedsGame() {
  const speechAvailable = useSpeechAvailable();
  const [levelIndex, setLevelIndex] = useState(0);
  const [roundIndex, setRoundIndex] = useState(0);
  const [placedCount, setPlacedCount] = useState(0);

  const rounds = COUNTING_ROUNDS[levelIndex];
  const round = rounds[roundIndex];
  const isComplete = placedCount === round.target;
  const isTooMany = placedCount > round.target;

  const switchLevel = (nextLevel: number) => {
    setLevelIndex(nextLevel);
    setRoundIndex(0);
    setPlacedCount(0);
  };

  const nextRound = () => {
    if (roundIndex < rounds.length - 1) {
      setRoundIndex(roundIndex + 1);
      setPlacedCount(0);
    } else if (levelIndex < COUNTING_ROUNDS.length - 1) {
      switchLevel(levelIndex + 1);
    } else {
      setRoundIndex(0);
      setPlacedCount(0);
    }
  };

  return (
    <div className="montessori-board">
      <div className="montessori-board-head">
        <div>
          <h3>Contar con semillas</h3>
          <p className="child-subtitle">{round.prompt}</p>
        </div>
        <div className="studio-top-actions">
          {speechAvailable && (
            <button
              type="button"
              className="btn-secondary btn-sm"
              aria-label="Escuchar instrucción"
              onClick={() => speakCalmSpanish(round.prompt)}
            >
              <SpeakerHigh size={18} weight="duotone" aria-hidden="true" />
              Escuchar
            </button>
          )}
          <button
            type="button"
            className="btn-secondary btn-sm"
            onClick={() => setPlacedCount(0)}
          >
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Vaciar
          </button>
        </div>
      </div>

      <div className="level-pills" role="group" aria-label="Nivel de conteo">
        {COUNTING_LEVEL_TITLES.map((title, idx) => (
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

      <div className="counting-stage">
        <div className="counting-target-card">
          {round.addendA !== undefined && round.addendB !== undefined ? (
            <div className="addition-visual">
              <div className="addition-group">
                <span className="addition-num">{round.addendA}</span>
                <div className="mini-seeds">
                  {Array.from({ length: round.addendA }).map((_, i) => (
                    <span key={i} className="mini-seed" />
                  ))}
                </div>
              </div>
              <span className="addition-op">+</span>
              <div className="addition-group">
                <span className="addition-num">{round.addendB}</span>
                <div className="mini-seeds">
                  {Array.from({ length: round.addendB }).map((_, i) => (
                    <span key={i} className="mini-seed mini-seed--alt" />
                  ))}
                </div>
              </div>
              <span className="addition-op">=</span>
              <span className="addition-result">{isComplete ? round.target : "?"}</span>
            </div>
          ) : (
            <div className="counting-number-display">
              <span className="big-number">{round.target}</span>
              <span className="counting-progress-label">
                Llevas <strong>{placedCount}</strong> {placedCount === 1 ? "semilla" : "semillas"}
              </span>
            </div>
          )}
        </div>

        <div className="seed-tray" role="group" aria-label="Toca los huecos para poner o quitar semillas">
          {Array.from({ length: Math.max(round.target, placedCount) }).map((_, idx) => {
            const filled = idx < placedCount;
            const extra = idx >= round.target;
            return (
              <button
                key={idx}
                type="button"
                className={`seed-slot${filled ? " seed-slot--filled" : ""}${extra ? " seed-slot--extra" : ""}`}
                aria-label={filled ? `Quitar semilla ${idx + 1}` : `Poner semilla ${idx + 1}`}
                onClick={() => {
                  const next = filled ? Math.max(0, placedCount - 1) : Math.min(12, placedCount + 1);
                  setPlacedCount(next);
                  if (next > placedCount) speakCalmSpanish(String(next));
                }}
              >
                {filled && <span className="wooden-seed" />}
              </button>
            );
          })}
        </div>

        <div className="seed-controls">
          <button
            type="button"
            className="btn-secondary btn-lg"
            disabled={placedCount === 0}
            onClick={() => setPlacedCount((c) => Math.max(0, c - 1))}
          >
            <MinusCircle size={22} weight="duotone" aria-hidden="true" />
            Quitar 1 semilla
          </button>
          <button
            type="button"
            className="btn-primary btn-lg"
            disabled={placedCount >= 12}
            onClick={() => {
              const next = Math.min(12, placedCount + 1);
              setPlacedCount(next);
              speakCalmSpanish(String(next));
            }}
          >
            <PlusCircle size={22} weight="duotone" aria-hidden="true" />
            Poner 1 semilla
          </button>
        </div>

        {isTooMany && (
          <p className="montessori-hint" role="status" aria-live="polite">
            Hay {placedCount - round.target} de más. Quita {placedCount - round.target} para llegar a {round.target}.
          </p>
        )}

        {isComplete && (
          <div className="activity-celebration" role="status" aria-live="polite">
            <div className="activity-celebration-icon" aria-hidden="true">
              <Sparkle size={28} weight="duotone" />
            </div>
            <div className="celebration-copy">
              <p className="activity-celebration-kicker">¡Exacto! Son {round.target}</p>
              <p className="activity-celebration-text">
                Contaste cada semilla con mucha atención.
              </p>
            </div>
            <button type="button" className="btn-primary" onClick={nextRound}>
              Siguiente reto
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
