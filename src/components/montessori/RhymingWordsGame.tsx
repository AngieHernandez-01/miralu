import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle, SpeakerHigh } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import { isCorrectRhyme, RHYME_ROUNDS } from "../../montessori/montessori-batch-extra";

export function RhymingWordsGame() {
  const [idx, setIdx] = useState(0);
  const [feedback, setFeedback] = useState("Escucha el sonido final y elige la palabra que rima.");

  const round = RHYME_ROUNDS[idx] ?? null;
  const done = idx >= RHYME_ROUNDS.length;

  const choose = (optionId: string, label: string) => {
    if (!round) return;
    if (isCorrectRhyme(round.id, optionId)) {
      const msg = `¡Sí! ${round.word} rima con ${label.toLowerCase()}.`;
      setFeedback(msg);
      speakCalmSpanish(msg);
      setIdx((i) => i + 1);
    } else {
      const msg = `Escuchemos otra vez: ${round.word.toLowerCase()}... ¿cuál termina parecido?`;
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  const reset = () => {
    setIdx(0);
    setFeedback("Escucha el sonido final y elige la palabra que rima.");
  };

  if (done || !round) {
    return (
      <div className="discovery-game">
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Qué buen oído para las rimas!</h3>
          <p>Escuchaste los sonidos finales con mucha atención.</p>
          <button type="button" className="btn-primary" onClick={reset}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Rimar otra vez
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="discovery-game">
      <div className="discovery-prompt-card">
        <span className="discovery-active-emoji" aria-hidden="true">
          {round.emoji}
        </span>
        <strong>¿Qué rima con «{round.word}»?</strong>
        <button
          type="button"
          className="btn-secondary btn-sm"
          onClick={() => speakCalmSpanish(round.word)}
        >
          <SpeakerHigh size={16} weight="duotone" aria-hidden="true" />
          Escuchar palabra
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
            onClick={() => choose(opt.id, opt.label)}
          >
            <span className="discovery-tray-emoji" aria-hidden="true">
              {opt.emoji}
            </span>
            <strong>{opt.label}</strong>
          </button>
        ))}
      </div>
    </div>
  );
}
