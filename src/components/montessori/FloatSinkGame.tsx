import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle, Drop } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  FLOAT_SINK_LEVELS,
  getFloatSinkLevel,
  isCorrectProgressiveFloatSinkChoice,
  type FloatSinkOutcome,
  type ProgressiveFloatSinkItem,
} from "../../montessori/progressive-levels-data";

const INITIAL_FEEDBACK =
  "Elige si este objeto flota arriba del agua o baja despacito al fondo.";

export function FloatSinkGame() {
  const [levelIndex, setLevelIndex] = useState(0);
  const [index, setIndex] = useState(0);
  const [placed, setPlaced] = useState<readonly ProgressiveFloatSinkItem[]>([]);
  const [feedback, setFeedback] = useState<string>(INITIAL_FEEDBACK);

  const level = getFloatSinkLevel(levelIndex);
  const current = level.items[index] ?? null;
  const done = placed.length >= level.items.length;

  const switchLevel = (nextIndex: number) => {
    setLevelIndex(nextIndex);
    setIndex(0);
    setPlaced([]);
    setFeedback(INITIAL_FEEDBACK);
  };

  const handleChoice = (choice: FloatSinkOutcome) => {
    if (!current || done) return;
    if (isCorrectProgressiveFloatSinkChoice(current, choice)) {
      const nextPlaced = [...placed, current];
      setPlaced(nextPlaced);
      setFeedback(current.reason);
      speakCalmSpanish(current.reason);
      setIndex((i) => i + 1);
    } else {
      const hint =
        choice === "float"
          ? `Mmm... ${current.label} pesa un poquito más. Prueba si se hunde.`
          : `Mmm... ${current.label} es muy ligero para el agua. Prueba si flota arriba.`;
      setFeedback(hint);
      speakCalmSpanish(hint);
    }
  };

  const reset = () => {
    setIndex(0);
    setPlaced([]);
    setFeedback(INITIAL_FEEDBACK);
  };

  const floating = placed.filter((i) => i.outcome === "float");
  const sunken = placed.filter((i) => i.outcome === "sink");

  return (
    <div className="discovery-game">
      <div className="level-pills" role="group" aria-label="Nivel de flotación">
        {FLOAT_SINK_LEVELS.map((lvl) => (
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

      <div className="discovery-bowl" aria-label="Tazón de agua Montessori">
        <div className="discovery-bowl-surface">
          <span className="discovery-bowl-tag">Flota arriba</span>
          <div className="discovery-bowl-items">
            {floating.map((item) => (
              <span key={item.id} className="discovery-token" title={item.label}>
                <span aria-hidden="true">{item.emoji}</span>
                <small>{item.label}</small>
              </span>
            ))}
          </div>
        </div>
        <div className="discovery-bowl-bottom">
          <span className="discovery-bowl-tag">Se hunde al fondo</span>
          <div className="discovery-bowl-items">
            {sunken.map((item) => (
              <span key={item.id} className="discovery-token" title={item.label}>
                <span aria-hidden="true">{item.emoji}</span>
                <small>{item.label}</small>
              </span>
            ))}
          </div>
        </div>
      </div>

      <p className="discovery-feedback" role="status" aria-live="polite">
        <Drop size={18} weight="duotone" aria-hidden="true" />
        {feedback}
      </p>

      {done ? (
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Qué buen experimento!</h3>
          <p>Descubriste qué objetos flotan y cuáles bajan al fondo del agua.</p>
          <button type="button" className="btn-primary" onClick={reset}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Probar otra vez
          </button>
        </div>
      ) : (
        current && (
          <div className="discovery-prompt-card">
            <span className="discovery-bowl-tag">
              Objeto {index + 1} de {level.items.length}
            </span>
            <div className="discovery-active-item">
              <span className="discovery-active-emoji" aria-hidden="true">
                {current.emoji}
              </span>
              <strong>{current.label}</strong>
            </div>
            <div className="discovery-choice-row">
              <button
                type="button"
                className="btn-primary btn-lg"
                onClick={() => handleChoice("float")}
              >
                Flota arriba
              </button>
              <button
                type="button"
                className="btn-secondary btn-lg"
                onClick={() => handleChoice("sink")}
              >
                Se hunde al fondo
              </button>
            </div>
          </div>
        )
      )}
    </div>
  );
}
