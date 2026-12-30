import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle, SpeakerHigh } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  PLANT_PARTS_LEVELS,
  type PlantPartCard,
} from "../../montessori/progressive-levels-batch3";

export function PlantPartsGame() {
  const [levelIdx, setLevelIdx] = useState(0);
  const [idx, setIdx] = useState(0);
  const [feedback, setFeedback] = useState("Lee o escucha la pista y elige la parte de la planta.");

  const level = PLANT_PARTS_LEVELS[levelIdx] ?? PLANT_PARTS_LEVELS[0];
  const current = level.parts[idx] ?? null;
  const done = idx >= level.parts.length;

  const resetForLevel = (nextIdx: number) => {
    setLevelIdx(nextIdx);
    setIdx(0);
    setFeedback("Lee o escucha la pista y elige la parte de la planta.");
  };

  const choose = (part: PlantPartCard) => {
    if (!current) return;
    if (part.id === current.id) {
      setFeedback(part.fact);
      speakCalmSpanish(part.fact);
      setIdx((i) => i + 1);
    } else {
      const msg = `Esa parte es: ${part.label}. Escuchemos la pista con calma.`;
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  return (
    <div className="discovery-game">
      <div className="level-pills" role="group" aria-label="Nivel de Partes de la planta">
        {PLANT_PARTS_LEVELS.map((lvl) => (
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
          <h3>¡Excelente trabajo de botánica!</h3>
          <p>Reconociste cómo cada parte ayuda a la planta a crecer sana.</p>
          <button type="button" className="btn-primary" onClick={() => resetForLevel(levelIdx)}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Explorar otra vez
          </button>
        </div>
      ) : (
        <>
          <div className="discovery-prompt-card">
            <span className="discovery-bowl-tag">
              Parte {idx + 1} de {level.parts.length}
            </span>
            <strong>{current.clue}</strong>
            <button
              type="button"
              className="btn-secondary btn-sm"
              onClick={() => speakCalmSpanish(current.clue)}
            >
              <SpeakerHigh size={16} weight="duotone" aria-hidden="true" />
              Escuchar pista
            </button>
            <p className="discovery-feedback" role="status" aria-live="polite">
              {feedback}
            </p>
          </div>

          <div className="discovery-trays discovery-trays--three">
            {level.parts.map((part) => (
              <button
                key={part.id}
                type="button"
                className="discovery-sound-card"
                onClick={() => choose(part)}
              >
                <span className="discovery-tray-emoji" aria-hidden="true">
                  {part.emoji}
                </span>
                <strong>{part.label}</strong>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
