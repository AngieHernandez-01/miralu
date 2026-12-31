import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle, SpeakerHigh } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  SOLAR_SYSTEM_LEVELS,
  type SolarBodyCard,
} from "../../montessori/progressive-levels-batch3";

export function SolarSystemGame() {
  const [levelIdx, setLevelIdx] = useState(0);
  const [idx, setIdx] = useState(0);
  const [feedback, setFeedback] = useState("Escucha la pista sobre el espacio y elige el astro correcto.");

  const level = SOLAR_SYSTEM_LEVELS[levelIdx] ?? SOLAR_SYSTEM_LEVELS[0];
  const current = level.bodies[idx] ?? null;
  const done = idx >= level.bodies.length;

  const resetForLevel = (nextIdx: number) => {
    setLevelIdx(nextIdx);
    setIdx(0);
    setFeedback("Escucha la pista sobre el espacio y elige el astro correcto.");
  };

  const choose = (body: SolarBodyCard) => {
    if (!current) return;
    if (body.id === current.id) {
      setFeedback(body.fact);
      speakCalmSpanish(body.fact);
      setIdx((i) => i + 1);
    } else {
      const msg = `Ese astro es: ${body.label}. Probemos de nuevo con calma.`;
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  return (
    <div className="discovery-game">
      <div className="level-pills" role="group" aria-label="Nivel de El sistema solar">
        {SOLAR_SYSTEM_LEVELS.map((lvl) => (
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
          <h3>¡Maravilloso viaje espacial!</h3>
          <p>Descubriste el Sol, la Tierra, la Luna y nuestros vecinos del universo.</p>
          <button type="button" className="btn-primary" onClick={() => resetForLevel(levelIdx)}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Viajar otra vez
          </button>
        </div>
      ) : (
        <>
          <div className="discovery-prompt-card">
            <span className="discovery-bowl-tag">
              Astro {idx + 1} de {level.bodies.length}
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
            {level.bodies.map((body) => (
              <button
                key={body.id}
                type="button"
                className="discovery-sound-card"
                onClick={() => choose(body)}
              >
                <span className="discovery-tray-emoji" aria-hidden="true">
                  {body.emoji}
                </span>
                <strong>{body.label}</strong>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
