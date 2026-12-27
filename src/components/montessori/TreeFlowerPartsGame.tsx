import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle, SpeakerHigh } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  BOTANICAL_PARTS,
  isCorrectBotanicalPart,
  type BotanicalPart,
} from "../../montessori/montessori-science-pack";

const INITIAL_FEEDBACK =
  "Lee o escucha la pista botánica y toca la parte del árbol o la flor que corresponde.";

export function TreeFlowerPartsGame() {
  const [idx, setIdx] = useState(0);
  const [foundIds, setFoundIds] = useState<readonly string[]>([]);
  const [feedback, setFeedback] = useState(INITIAL_FEEDBACK);

  const target = BOTANICAL_PARTS[idx] ?? null;
  const done = idx >= BOTANICAL_PARTS.length;

  const choose = (part: BotanicalPart) => {
    if (!target || foundIds.includes(part.id)) return;
    if (isCorrectBotanicalPart(target.id, part.id)) {
      setFoundIds((prev) => [...prev, part.id]);
      const msg = `¡Sí! ${part.label}. ${part.fact}`;
      setFeedback(msg);
      speakCalmSpanish(msg);
      setIdx((current) => current + 1);
    } else {
      const msg = `Esa parte es ${part.label.toLowerCase()}. Escuchemos la pista otra vez: ${target.clue}`;
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  const reset = () => {
    setIdx(0);
    setFoundIds([]);
    setFeedback(INITIAL_FEEDBACK);
  };

  if (done || !target) {
    return (
      <div className="discovery-game">
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Conoces cada parte del árbol y la flor!</h3>
          <p>
            Desde las raíces bajo la tierra hasta los pétalos suaves, cada parte cumple una misión.
          </p>
          <button type="button" className="btn-primary" onClick={reset}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Explorar otra vez
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="discovery-game">
      <div className="discovery-prompt-card">
        <span className="discovery-bowl-tag">
          Pista {idx + 1} de {BOTANICAL_PARTS.length} ·{" "}
          {target.plantType === "tree" ? "El árbol" : "La flor"}
        </span>
        <strong>«{target.clue}»</strong>
        <button
          type="button"
          className="btn-secondary btn-sm"
          onClick={() => speakCalmSpanish(target.clue)}
        >
          <SpeakerHigh size={16} weight="duotone" aria-hidden="true" />
          Escuchar pista
        </button>
        <p className="discovery-feedback" role="status" aria-live="polite">
          {feedback}
        </p>
      </div>

      <div className="discovery-trays discovery-trays--three">
        {BOTANICAL_PARTS.map((part) => {
          const used = foundIds.includes(part.id);
          return (
            <button
              key={part.id}
              type="button"
              className={`discovery-sound-card${used ? " discovery-slot--placed" : ""}`}
              disabled={used}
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
    </div>
  );
}
