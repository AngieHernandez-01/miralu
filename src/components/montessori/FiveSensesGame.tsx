import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  FIVE_SENSES,
  isCorrectSenseMatch,
  SENSE_EXPERIENCES,
  type SenseId,
} from "../../montessori/montessori-batch-extra";

export function FiveSensesGame() {
  const [idx, setIdx] = useState(0);
  const [feedback, setFeedback] = useState("¿Qué sentido usamos principalmente en cada momento?");

  const current = SENSE_EXPERIENCES[idx] ?? null;
  const done = idx >= SENSE_EXPERIENCES.length;

  const choose = (senseId: SenseId, label: string) => {
    if (!current || done) return;
    if (isCorrectSenseMatch(current.id, senseId)) {
      const msg = `¡Exacto! Para ${current.label.toLowerCase()} usamos el sentido de ${label.toLowerCase()}.`;
      setFeedback(msg);
      speakCalmSpanish(msg);
      setIdx((i) => i + 1);
    } else {
      const msg = `Piensa con calma: para ${current.label.toLowerCase()}, ¿qué sentido nos ayuda?`;
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  const reset = () => {
    setIdx(0);
    setFeedback("¿Qué sentido usamos principalmente en cada momento?");
  };

  return (
    <div className="discovery-game">
      {!done && current ? (
        <>
          <div className="discovery-prompt-card">
            <span className="discovery-active-emoji" aria-hidden="true">
              {current.emoji}
            </span>
            <strong>{current.label}</strong>
            <p className="discovery-feedback" role="status" aria-live="polite">
              {feedback}
            </p>
          </div>

          <div className="discovery-sound-grid">
            {FIVE_SENSES.map((sense) => (
              <button
                key={sense.id}
                type="button"
                className="discovery-sound-card"
                onClick={() => choose(sense.id, sense.label)}
              >
                <span className="discovery-tray-emoji" aria-hidden="true">
                  {sense.emoji}
                </span>
                <strong>{sense.label}</strong>
              </button>
            ))}
          </div>
        </>
      ) : (
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Los cinco sentidos completos!</h3>
          <p>Vista, oído, olfato, gusto y tacto nos conectan con el mundo.</p>
          <button type="button" className="btn-primary" onClick={reset}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Jugar de nuevo
          </button>
        </div>
      )}
    </div>
  );
}
