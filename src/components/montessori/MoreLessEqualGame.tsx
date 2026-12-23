import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  isCorrectComparison,
  MORE_LESS_ROUNDS,
  type CompareAnswer,
} from "../../montessori/montessori-curriculum-plus";

export function MoreLessEqualGame() {
  const [roundIdx, setRoundIdx] = useState(0);
  const [feedback, setFeedback] = useState("Observa las dos bandejas y elige dónde hay más, o si tienen igual.");

  const round = MORE_LESS_ROUNDS[roundIdx] ?? null;
  const done = roundIdx >= MORE_LESS_ROUNDS.length;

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

  const reset = () => {
    setRoundIdx(0);
    setFeedback("Observa las dos bandejas y elige dónde hay más, o si tienen igual.");
  };

  if (done || !round) {
    return (
      <div className="discovery-game">
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Qué buena mirada matemática!</h3>
          <p>Comparaste cantidades con mucha atención y calma.</p>
          <button type="button" className="btn-primary" onClick={reset}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Practicar otra vez
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="discovery-game">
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
          <strong>{round.leftCount}</strong>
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
          <strong>{round.rightCount}</strong>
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
    </div>
  );
}
