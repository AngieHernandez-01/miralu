import { useState } from "react";
import {
  ArrowCounterClockwise,
  CheckCircle,
  SpeakerHigh,
} from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  isCorrectOpposite,
  OPPOSITE_ROUNDS,
} from "../../montessori/montessori-language-pack";

const INITIAL_HINT = "Observa con calma y elige la tarjeta que muestra lo contrario.";

export function OppositesGame() {
  const [idx, setIdx] = useState(0);
  const [feedback, setFeedback] = useState(INITIAL_HINT);

  const round = OPPOSITE_ROUNDS[idx] ?? null;
  const done = idx >= OPPOSITE_ROUNDS.length;

  const chooseOption = (optionId: string, label: string) => {
    if (!round || done) return;

    if (isCorrectOpposite(round.id, optionId)) {
      const msg = `¡Exacto! Lo opuesto de ${round.promptWord.toLowerCase()} es ${label.toLowerCase()}. ${round.explanation}`;
      setFeedback(msg);
      speakCalmSpanish(msg);
      setIdx((prev) => prev + 1);
    } else {
      const msg = `Pensemos con calma: si algo está ${round.promptWord.toLowerCase()}, ¿cuál tarjeta muestra lo contrario?`;
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  const reset = () => {
    setIdx(0);
    setFeedback(INITIAL_HINT);
  };

  if (done || !round) {
    return (
      <div className="discovery-game">
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Descubriste todos los opuestos!</h3>
          <p>
            Lleno y vacío, abierto y cerrado, día y noche: observar contrastes nos ayuda a entender el mundo.
          </p>
          <button type="button" className="btn-primary" onClick={reset}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Jugar de nuevo
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="discovery-game">
      <div className="discovery-prompt-card">
        <span className="discovery-bowl-tag">
          Pareja {idx + 1} de {OPPOSITE_ROUNDS.length}
        </span>
        <span className="discovery-active-emoji" aria-hidden="true">
          {round.promptEmoji}
        </span>
        <strong>¿Cuál es el opuesto de «{round.promptWord}»?</strong>
        <span className="discovery-token">{round.promptCaption}</span>
        <button
          type="button"
          className="btn-secondary btn-sm"
          onClick={() =>
            speakCalmSpanish(
              `${round.promptWord}. ${round.promptCaption}. ¿Cuál es su opuesto?`,
            )
          }
        >
          <SpeakerHigh size={16} weight="duotone" aria-hidden="true" />
          Escuchar pista
        </button>
        <p className="discovery-feedback" role="status" aria-live="polite">
          {feedback}
        </p>
      </div>

      <div className="discovery-trays discovery-trays--three">
        {round.options.map((opt) => (
          <button
            key={opt.id}
            type="button"
            className="discovery-sound-card"
            onClick={() => chooseOption(opt.id, opt.label)}
          >
            <span className="discovery-tray-emoji" aria-hidden="true">
              {opt.emoji}
            </span>
            <strong>{opt.label}</strong>
            <small>{opt.caption}</small>
          </button>
        ))}
      </div>
    </div>
  );
}
