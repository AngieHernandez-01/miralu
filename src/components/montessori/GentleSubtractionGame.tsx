import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  expectedSubtractionResult,
  SUBTRACTION_ROUNDS,
} from "../../montessori/montessori-curriculum-plus";

export function GentleSubtractionGame() {
  const [idx, setIdx] = useState(0);
  const [feedback, setFeedback] = useState("Cuenta cuántos quedan después de guardar los que están más claros.");

  const round = SUBTRACTION_ROUNDS[idx] ?? null;
  const done = idx >= SUBTRACTION_ROUNDS.length;

  const choose = (value: number) => {
    if (!round) return;
    const expected = expectedSubtractionResult(round);
    if (value === expected) {
      const msg = `¡Sí! Si quitamos ${round.takeAway} de ${round.start}, quedan ${expected}.`;
      setFeedback(msg);
      speakCalmSpanish(msg);
      setIdx((i) => i + 1);
    } else {
      const msg = `Contemos los que siguen aquí uno por uno. Son ${expected}.`;
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  const reset = () => {
    setIdx(0);
    setFeedback("Cuenta cuántos quedan después de guardar los que están más claros.");
  };

  if (done || !round) {
    return (
      <div className="discovery-game">
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Primeras restas completadas!</h3>
          <p>Contaste cuántos elementos quedan con mucha calma.</p>
          <button type="button" className="btn-primary" onClick={reset}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Jugar de nuevo
          </button>
        </div>
      </div>
    );
  }

  const remaining = expectedSubtractionResult(round);

  return (
    <div className="discovery-game">
      <div className="discovery-prompt-card">
        <p className="three-period-prompt-text">{round.story}</p>
        <div className="discovery-tray-pills">
          {Array.from({ length: round.start }).map((_, itemIndex) => (
            <span
              key={itemIndex}
              className={`discovery-tray-emoji${itemIndex >= remaining ? " discovery-emoji--faded" : ""}`}
              aria-hidden="true"
            >
              {round.emoji}
            </span>
          ))}
        </div>
        <p className="discovery-feedback" role="status" aria-live="polite">
          {feedback}
        </p>
      </div>

      <div className="discovery-choice-row">
        {round.options.map((opt) => (
          <button
            key={opt}
            type="button"
            className="btn-primary btn-lg"
            onClick={() => choose(opt)}
          >
            Quedan {opt}
          </button>
        ))}
      </div>
    </div>
  );
}
