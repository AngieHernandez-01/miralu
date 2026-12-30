import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle, SpeakerHigh } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  BATCH2_FIVE_SENSES,
  FIVE_SENSES_LEVELS,
  getFiveSensesLevel,
  isCorrectProgressiveSenseMatch,
  type Batch2SenseId,
} from "../../montessori/progressive-levels-batch2";

export function FiveSensesGame() {
  const [levelIdx, setLevelIdx] = useState(0);
  const [idx, setIdx] = useState(0);
  const [feedback, setFeedback] = useState("Elige qué sentido usamos en cada experiencia del día.");

  const level = getFiveSensesLevel(levelIdx);
  const current = level.experiences[idx] ?? null;
  const done = idx >= level.experiences.length;

  const resetForLevel = (nextIdx: number) => {
    setLevelIdx(nextIdx);
    setIdx(0);
    setFeedback("Elige qué sentido usamos en cada experiencia del día.");
  };

  const choose = (senseId: Batch2SenseId) => {
    if (!current) return;
    if (isCorrectProgressiveSenseMatch(current, senseId)) {
      setFeedback(current.note);
      speakCalmSpanish(current.note);
      setIdx((i) => i + 1);
    } else {
      const msg = `Pensemos con calma: ¿qué sentido usamos para ${current.label.toLowerCase()}?`;
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  return (
    <div className="discovery-game">
      <div className="level-pills" role="group" aria-label="Nivel de Los cinco sentidos">
        {FIVE_SENSES_LEVELS.map((lvl) => (
          <button
            key={lvl.id}
            type="button"
            className={`level-pill${levelIdx === lvl.index ? " level-pill--active" : ""}`}
            aria-pressed={levelIdx === lvl.index}
            onClick={() => resetForLevel(lvl.index)}
          >
            {lvl.label}
          </button>
        ))}
      </div>

      {done || !current ? (
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Qué bien usas tus cinco sentidos!</h3>
          <p>Vista, oído, olfato, gusto y tacto nos conectan con el mundo.</p>
          <button type="button" className="btn-primary" onClick={() => resetForLevel(levelIdx)}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Explorar otra vez
          </button>
        </div>
      ) : (
        <>
          <div className="discovery-prompt-card">
            <span className="discovery-bowl-tag">
              Experiencia {idx + 1} de {level.experiences.length}
            </span>
            <span className="discovery-active-emoji" aria-hidden="true">
              {current.emoji}
            </span>
            <strong>{current.label}</strong>
            <button
              type="button"
              className="btn-secondary btn-sm"
              onClick={() => speakCalmSpanish(`${current.label}. ¿Qué sentido usamos?`)}
            >
              <SpeakerHigh size={16} weight="duotone" aria-hidden="true" />
              Escuchar experiencia
            </button>
            <p className="discovery-feedback" role="status" aria-live="polite">
              {feedback}
            </p>
          </div>

          <div className="discovery-trays discovery-trays--three">
            {BATCH2_FIVE_SENSES.map((sense) => (
              <button
                key={sense.id}
                type="button"
                className="discovery-sound-card"
                onClick={() => choose(sense.id)}
              >
                <span className="discovery-tray-emoji" aria-hidden="true">
                  {sense.emoji}
                </span>
                <strong>{sense.label}</strong>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
