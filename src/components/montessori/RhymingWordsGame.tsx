import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle, SpeakerHigh } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  getRhymeLevel,
  isCorrectRhymeChoice,
  RHYME_LEVELS,
} from "../../montessori/progressive-levels-data";

const INITIAL_FEEDBACK = "Escucha el sonido final y elige la palabra que rima.";

export function RhymingWordsGame() {
  const [levelIndex, setLevelIndex] = useState(0);
  const [idx, setIdx] = useState(0);
  const [feedback, setFeedback] = useState(INITIAL_FEEDBACK);

  const level = getRhymeLevel(levelIndex);
  const round = level.rounds[idx] ?? null;
  const done = idx >= level.rounds.length;

  const switchLevel = (nextIndex: number) => {
    setLevelIndex(nextIndex);
    setIdx(0);
    setFeedback(INITIAL_FEEDBACK);
  };

  const choose = (optionId: string, label: string) => {
    if (!round) return;
    if (isCorrectRhymeChoice(round, optionId)) {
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
    setFeedback(INITIAL_FEEDBACK);
  };

  const levelSelector = (
    <div className="level-pills" role="group" aria-label="Nivel de rimas">
      {RHYME_LEVELS.map((lvl) => (
        <button
          key={lvl.id}
          type="button"
          className={`level-pill${levelIndex === lvl.index ? " level-pill--active" : ""}`}
          aria-pressed={levelIndex === lvl.index}
          onClick={() => switchLevel(lvl.index)}
        >
          {lvl.label}
        </button>
      ))}
    </div>
  );

  if (done || !round) {
    return (
      <div className="discovery-game">
        {levelSelector}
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

  const trayClass =
    round.options.length === 2
      ? "discovery-trays discovery-trays--two"
      : "discovery-trays discovery-trays--three";

  return (
    <div className="discovery-game">
      {levelSelector}

      <div className="discovery-prompt-card">
        <span className="discovery-bowl-tag">
          Rima {idx + 1} de {level.rounds.length}
        </span>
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

      <div className={trayClass}>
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
