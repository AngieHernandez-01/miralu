import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import { ODD_ONE_ROUNDS } from "../../montessori/montessori-curriculum-plus";

export function OddOneOutGame() {
  const [idx, setIdx] = useState(0);
  const [feedback, setFeedback] = useState("Observa las cuatro tarjetas y toca la que pertenece a otro grupo.");

  const round = ODD_ONE_ROUNDS[idx] ?? null;
  const done = idx >= ODD_ONE_ROUNDS.length;

  const choose = (itemId: string, label: string) => {
    if (!round) return;
    if (itemId === round.oddId) {
      const msg = `¡Muy bien! ${round.reason}`;
      setFeedback(msg);
      speakCalmSpanish(msg);
      setIdx((i) => i + 1);
    } else {
      const msg = `${label} sí pertenece al grupo. Busca cuál es diferente.`;
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  const reset = () => {
    setIdx(0);
    setFeedback("Observa las cuatro tarjetas y toca la que pertenece a otro grupo.");
  };

  if (done || !round) {
    return (
      <div className="discovery-game">
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Qué gran mente lógica!</h3>
          <p>Encontraste el atributo diferente en cada grupo.</p>
          <button type="button" className="btn-primary" onClick={reset}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Jugar otra vez
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="discovery-game">
      <div className="discovery-prompt-card">
        <p className="three-period-prompt-text">{round.prompt}</p>
        <p className="discovery-feedback" role="status" aria-live="polite">
          {feedback}
        </p>
      </div>

      <div className="discovery-trays discovery-trays--two">
        {round.items.map((item) => (
          <button
            key={item.id}
            type="button"
            className="discovery-sound-card"
            onClick={() => choose(item.id, item.label)}
          >
            <span className="discovery-tray-emoji" aria-hidden="true">
              {item.emoji}
            </span>
            <strong>{item.label}</strong>
          </button>
        ))}
      </div>
    </div>
  );
}
