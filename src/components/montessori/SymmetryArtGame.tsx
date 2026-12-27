import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  getSymmetryLevel,
  isCorrectSymmetryChoice,
  SYMMETRY_LEVELS,
  type ProgressiveSymmetryFigure,
} from "../../montessori/progressive-levels-data";

const INITIAL_FEEDBACK = "Elige la figura que completa el espejo simétrico.";

export function SymmetryArtGame() {
  const [levelIndex, setLevelIndex] = useState(0);
  const [idx, setIdx] = useState(0);
  const [feedback, setFeedback] = useState(INITIAL_FEEDBACK);

  const level = getSymmetryLevel(levelIndex);
  const round = level.rounds[idx] ?? null;
  const done = idx >= level.rounds.length;

  const switchLevel = (nextIndex: number) => {
    setLevelIndex(nextIndex);
    setIdx(0);
    setFeedback(INITIAL_FEEDBACK);
  };

  const choose = (item: ProgressiveSymmetryFigure) => {
    if (!round || done) return;
    if (isCorrectSymmetryChoice(round, item.id)) {
      const msg = `¡Perfecto! Los dos lados de ${item.label.toLowerCase()} son iguales como un espejo.`;
      setFeedback(msg);
      speakCalmSpanish(msg);
      setIdx((i) => i + 1);
    } else {
      const msg = `Observa el lado izquierdo: buscamos la pareja simétrica de ${round.target.label.toLowerCase()}.`;
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  const reset = () => {
    setIdx(0);
    setFeedback(INITIAL_FEEDBACK);
  };

  const levelSelector = (
    <div className="level-pills" role="group" aria-label="Nivel de simetría">
      {SYMMETRY_LEVELS.map((lvl) => (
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
          <h3>¡Simetría perfecta!</h3>
          <p>Completaste las formas espejo con mucha atención.</p>
          <button type="button" className="btn-primary" onClick={reset}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Jugar otra vez
          </button>
        </div>
      </div>
    );
  }

  const trayClass =
    round.choices.length === 2
      ? "discovery-trays discovery-trays--two"
      : "discovery-trays discovery-trays--three";

  return (
    <div className="discovery-game">
      {levelSelector}

      <div className="discovery-prompt-card" style={{ backgroundColor: round.target.tint }}>
        <span className="discovery-bowl-tag">
          Espejo {idx + 1} de {level.rounds.length}
        </span>
        <div className="discovery-tray-pills">
          <span className="discovery-active-emoji" aria-hidden="true">
            {round.target.emoji}
          </span>
          <span className="discovery-bowl-tag">|</span>
          <span className="discovery-active-emoji discovery-emoji--faded" aria-hidden="true">
            ?
          </span>
        </div>
        <p className="discovery-feedback" role="status" aria-live="polite">
          {feedback}
        </p>
      </div>

      <div className={trayClass}>
        {round.choices.map((item) => (
          <button
            key={item.id}
            type="button"
            className="discovery-sound-card"
            onClick={() => choose(item)}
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
