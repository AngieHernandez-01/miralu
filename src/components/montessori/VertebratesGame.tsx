import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle, SpeakerHigh } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  BACKBONE_ANIMALS,
  BACKBONE_CATEGORIES,
  isCorrectBackboneGroup,
  type BackboneGroup,
} from "../../montessori/montessori-science-pack";

const INITIAL_FEEDBACK =
  "Observa cada animal y elige si tiene columna vertebral o no tiene huesos por dentro.";

export function VertebratesGame() {
  const [idx, setIdx] = useState(0);
  const [feedback, setFeedback] = useState(INITIAL_FEEDBACK);

  const animal = BACKBONE_ANIMALS[idx] ?? null;
  const done = idx >= BACKBONE_ANIMALS.length;

  const choose = (group: BackboneGroup) => {
    if (!animal) return;
    if (isCorrectBackboneGroup(animal.id, group)) {
      const msg = `¡Muy bien! ${animal.fact}`;
      setFeedback(msg);
      speakCalmSpanish(msg);
      setIdx((current) => current + 1);
    } else {
      const hint =
        animal.group === "vertebrate"
          ? `Piensa con calma: el ${animal.label.toLowerCase()} tiene huesitos y columna por dentro.`
          : `Piensa con calma: ${animal.label.toLowerCase()} no tiene columna ni huesitos por dentro.`;
      setFeedback(hint);
      speakCalmSpanish(hint);
    }
  };

  const reset = () => {
    setIdx(0);
    setFeedback(INITIAL_FEEDBACK);
  };

  if (done || !animal) {
    return (
      <div className="discovery-game">
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Excelente observación animal!</h3>
          <p>
            Clasificaste animales con columna y sin columna cuidando cada detalle.
          </p>
          <button type="button" className="btn-primary" onClick={reset}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Clasificar otra vez
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="discovery-game">
      <div className="discovery-prompt-card">
        <span className="discovery-bowl-tag">
          Animal {idx + 1} de {BACKBONE_ANIMALS.length}
        </span>
        <span className="discovery-active-emoji" aria-hidden="true">
          {animal.emoji}
        </span>
        <strong>{animal.label}</strong>
        <button
          type="button"
          className="btn-secondary btn-sm"
          onClick={() => speakCalmSpanish(`${animal.label}. ¿Tiene columna o no tiene columna?`)}
        >
          <SpeakerHigh size={16} weight="duotone" aria-hidden="true" />
          Escuchar animal
        </button>
        <p className="discovery-feedback" role="status" aria-live="polite">
          {feedback}
        </p>
      </div>

      <div className="discovery-trays discovery-trays--two">
        {BACKBONE_CATEGORIES.map((category) => (
          <button
            key={category.id}
            type="button"
            className="discovery-sound-card"
            onClick={() => choose(category.id)}
          >
            <span className="discovery-tray-emoji" aria-hidden="true">
              {category.emoji}
            </span>
            <strong>{category.label}</strong>
            <small>{category.subtitle}</small>
          </button>
        ))}
      </div>
    </div>
  );
}
