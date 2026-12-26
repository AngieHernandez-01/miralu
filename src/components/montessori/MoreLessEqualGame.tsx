import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  isCorrectComparison,
  MORE_LESS_LEVELS,
  type CompareAnswer,
} from "../../montessori/montessori-curriculum-plus";

export function MoreLessEqualGame() {
  const [levelIndex, setLevelIndex] = useState(0);
  const [roundIdx, setRoundIdx] = useState(0);
  const [feedback, setFeedback] = useState("Observa las dos bandejas y elige dónde hay más, o si tienen igual.");

  const level = MORE_LESS_LEVELS[levelIndex] ?? MORE_LESS_LEVELS[0];
  const round = level.rounds[roundIdx] ?? null;
  const done = roundIdx >= level.rounds.length;

  const switchLevel = (nextLevel: number) => {
    setLevelIndex(nextLevel);
    setRoundIdx(0);
    setFeedback("Observa las dos bandejas y elige dónde hay más, o si tienen igual.");
  };

  const pick = (choice: CompareAnswer) => {
    if (!round) return;
    if (isCorrectComparison(round.id, choice)) {
      const msg =
        choice === "equal"
          ? `¡Muy bien! Las dos bandejas tienen ${round.leftCount} ${round.itemName}.`
          : `¡Exacto! Esa bandeja tiene más ${round.itemName}.`;
      setFeedback(msg);
      speakCalmSpanish(msg);
      setRoundIdx((i) => i + 1);
    } else {
      const msg = `Cuenta despacito cada bandeja: ${round.leftCount} a la izquierda y ${round.rightCount} a la derecha.`;
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  const reset = () => switchLevel(levelIndex);

  return (
    <div className="discovery-game">
      <div className="level-pills" role="group" aria-label="Elegir nivel de comparación">
        {MORE_LESS_LEVELS.map((lvl) => (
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

      {done || !round ? (
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Qué buena mirada matemática!</h3>
          <p>Comparaste cantidades con mucha atención y calma.</p>
          <div className="discovery-choice-row">
            <button type="button" className="btn-secondary" onClick={reset}>
              <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
              Practicar otra vez
            </button>
            {levelIndex < MORE_LESS_LEVELS.length - 1 && (
              <button type="button" className="btn-primary" onClick={() => switchLevel(levelIndex + 1)}>
                Siguiente nivel
              </button>
            )}
          </div>
        </div>
      ) : (
        <>
          <div className="discovery-trays discovery-trays--two">
            <div className="discovery-prompt-card">
              <span className="discovery-bowl-tag">Bandeja izquierda</span>
              <div className="discovery-tray-pills">
                {Array.from({ length: round.leftCount }).map((_, idx) => (
                  <span key={idx} className="discovery-tray-emoji" aria-hidden="true">
                    {round.emoji}
                  </span>
                ))}
              </div>
              {!level.hideCountNumbers && <strong>{round.leftCount}</strong>}
            </div>

            <div className="discovery-prompt-card">
              <span className="discovery-bowl-tag">Bandeja derecha</span>
              <div className="discovery-tray-pills">
                {Array.from({ length: round.rightCount }).map((_, idx) => (
                  <span key={idx} className="discovery-tray-emoji" aria-hidden="true">
                    {round.emoji}
                  </span>
                ))}
              </div>
              {!level.hideCountNumbers && <strong>{round.rightCount}</strong>}
            </div>
          </div>

          <p className="discovery-feedback" role="status" aria-live="polite">
            {feedback}
          </p>

          <div className="discovery-choice-row">
            <button type="button" className="btn-secondary" onClick={() => pick("left")}>
              Más a la izquierda
            </button>
            <button type="button" className="btn-primary" onClick={() => pick("equal")}>
              Tienen igual
            </button>
            <button type="button" className="btn-secondary" onClick={() => pick("right")}>
              Más a la derecha
            </button>
          </div>
        </>
      )}
    </div>
  );
}
