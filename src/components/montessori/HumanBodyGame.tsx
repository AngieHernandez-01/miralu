import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import { HUMAN_BODY_PARTS, type BodyPartItem } from "../../montessori/montessori-batch-extra";

export function HumanBodyGame() {
  const [idx, setIdx] = useState(0);
  const [foundIds, setFoundIds] = useState<readonly string[]>([]);
  const [feedback, setFeedback] = useState("Escucha la pista y toca qué parte de nuestro cuerpo es.");

  const target = HUMAN_BODY_PARTS[idx] ?? null;
  const done = foundIds.length >= HUMAN_BODY_PARTS.length;

  const choose = (part: BodyPartItem) => {
    if (!target || done) return;
    if (part.id === target.id) {
      setFoundIds((prev) => [...prev, part.id]);
      setIdx((i) => i + 1);
      setFeedback(part.fact);
      speakCalmSpanish(part.fact);
    } else {
      const msg = `Esa parte son ${part.label.toLowerCase()}. Busquemos: ${target.clue}.`;
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  const reset = () => {
    setIdx(0);
    setFoundIds([]);
    setFeedback("Escucha la pista y toca qué parte de nuestro cuerpo es.");
  };

  return (
    <div className="discovery-game">
      {!done && target ? (
        <>
          <div className="discovery-prompt-card">
            <span className="discovery-bowl-tag">Cuerpo humano</span>
            <p className="three-period-prompt-text">{target.clue}</p>
            <p className="discovery-feedback" role="status" aria-live="polite">
              {feedback}
            </p>
          </div>

          <div className="discovery-sound-grid">
            {HUMAN_BODY_PARTS.map((part) => {
              const found = foundIds.includes(part.id);
              return (
                <button
                  key={part.id}
                  type="button"
                  className={`discovery-sound-card${found ? " discovery-slot--placed" : ""}`}
                  disabled={found}
                  onClick={() => choose(part)}
                >
                  <span className="discovery-tray-emoji" aria-hidden="true">
                    {part.emoji}
                  </span>
                  <strong>{part.label}</strong>
                </button>
              );
            })}
          </div>
        </>
      ) : (
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Conoces muy bien tu cuerpo!</h3>
          <p>Ojos, oídos, manos, nariz y corazón trabajan juntos cada día.</p>
          <button type="button" className="btn-primary" onClick={reset}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Jugar otra vez
          </button>
        </div>
      )}
    </div>
  );
}
