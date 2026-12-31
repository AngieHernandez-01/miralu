import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle, SpeakerHigh } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  getSeedToTableLevel,
  getSeedToTableOptions,
  isCorrectSeedOrigin,
  SEED_TO_TABLE_LEVELS,
  type FoodOriginId,
} from "../../montessori/montessori-garden-pack";

export function SeedToTableGame() {
  const [levelIdx, setLevelIdx] = useState(0);
  const [itemIdx, setItemIdx] = useState(0);
  const [feedback, setFeedback] = useState("Observa el alimento y descubre de dónde viene en la naturaleza.");

  const level = getSeedToTableLevel(levelIdx);
  const current = level.items[itemIdx] ?? null;
  const done = itemIdx >= level.items.length;

  const switchLevel = (nextIdx: number) => {
    setLevelIdx(nextIdx);
    setItemIdx(0);
    setFeedback("Observa el alimento y descubre de dónde viene en la naturaleza.");
  };

  const choose = (originId: FoodOriginId) => {
    if (!current) return;
    if (isCorrectSeedOrigin(current.id, originId)) {
      setFeedback(current.fact);
      speakCalmSpanish(current.fact);
      setItemIdx((i) => i + 1);
    } else {
      const msg = `Pista suave: ${current.clue}`;
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  const reset = () => {
    setItemIdx(0);
    setFeedback("Observa el alimento y descubre de dónde viene en la naturaleza.");
  };

  return (
    <div className="discovery-game">
      <div className="level-pills" role="group" aria-label="Nivel de Del campo a la mesa">
        {SEED_TO_TABLE_LEVELS.map((lvl) => (
          <button
            key={lvl.id}
            type="button"
            className={`level-pill${levelIdx === lvl.index ? " level-pill--active" : ""}`}
            aria-pressed={levelIdx === lvl.index}
            onClick={() => switchLevel(lvl.index)}
          >
            {lvl.label}
          </button>
        ))}
      </div>

      {done || !current ? (
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Conociste el origen de cada alimento!</h3>
          <p>La naturaleza y el campo nos regalan alimentos frescos cada día.</p>
          <button type="button" className="btn-primary" onClick={reset}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Explorar otra vez
          </button>
        </div>
      ) : (
        <>
          <div className="discovery-prompt-card">
            <span className="discovery-bowl-tag">
              Alimento {itemIdx + 1} de {level.items.length}
            </span>
            <span className="discovery-active-emoji" aria-hidden="true">
              {current.foodEmoji}
            </span>
            <strong>¿De dónde viene: {current.foodLabel}?</strong>
            <button
              type="button"
              className="btn-secondary btn-sm"
              onClick={() => speakCalmSpanish(`¿De dónde viene ${current.foodLabel}? ${current.clue}`)}
            >
              <SpeakerHigh size={16} weight="duotone" aria-hidden="true" />
              Escuchar pista
            </button>
            <p className="discovery-feedback" role="status" aria-live="polite">
              {feedback}
            </p>
          </div>

          <div className="discovery-trays discovery-trays--three">
            {getSeedToTableOptions(current).map((opt) => (
              <button
                key={opt.id}
                type="button"
                className="discovery-sound-card"
                onClick={() => choose(opt.id)}
              >
                <span className="discovery-tray-emoji" aria-hidden="true">
                  {opt.emoji}
                </span>
                <strong>{opt.label}</strong>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
