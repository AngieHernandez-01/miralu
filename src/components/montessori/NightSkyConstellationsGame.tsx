import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle, SpeakerHigh } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  CONSTELLATION_LEVELS,
  isCorrectConstellation,
} from "../../montessori/montessori-music-nature-pack";

export function NightSkyConstellationsGame() {
  const [levelIdx, setLevelIdx] = useState(0);
  const [idx, setIdx] = useState(0);
  const [feedback, setFeedback] = useState("Observa las estrellas unidas en el cielo nocturno y descubre qué figura forman.");

  const level = CONSTELLATION_LEVELS[levelIdx] ?? CONSTELLATION_LEVELS[0];
  const current = level.items[idx] ?? null;
  const done = idx >= level.items.length;

  const switchLevel = (nextIdx: number) => {
    setLevelIdx(nextIdx);
    setIdx(0);
    setFeedback("Observa las estrellas unidas en el cielo nocturno y descubre qué figura forman.");
  };

  const choose = (label: string) => {
    if (!current) return;
    if (isCorrectConstellation(current, label)) {
      setFeedback(current.fact);
      speakCalmSpanish(current.fact);
      setIdx((i) => i + 1);
    } else {
      const msg = `Pista: ${current.clue}`;
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  return (
    <div className="discovery-game">
      <div className="level-pills" role="group" aria-label="Nivel de Estrellas y constelaciones">
        {CONSTELLATION_LEVELS.map((lvl) => (
          <button
            key={lvl.id}
            type="button"
            className={`level-pill${levelIdx === lvl.index ? " level-pill--active" : ""}`}
            aria-pressed={levelIdx === lvl.index}
            onClick={() => switchLevel(lvl.index)}
          >
            {lvl.label}
          </button>
        ))}
      </div>

      {done || !current ? (
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Qué gran observador del cielo!</h3>
          <p>Reconociste las figuras luminosas de las estrellas con calma.</p>
          <button type="button" className="btn-primary" onClick={() => switchLevel(levelIdx)}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Mirar el cielo otra vez
          </button>
        </div>
      ) : (
        <>
          <div className="discovery-prompt-card">
            <span className="discovery-bowl-tag">
              Constelación {idx + 1} de {level.items.length}
            </span>
            <svg
              width="200"
              height="156"
              viewBox="0 0 200 156"
              role="img"
              aria-label="Mapa de estrellas en cielo nocturno"
              style={{ borderRadius: "18px", background: "#23374B", display: "block", margin: "0.4rem auto" }}
            >
              {current.edges.map(([a, b], edgeIdx) => (
                <line
                  key={edgeIdx}
                  x1={current.stars[a].x}
                  y1={current.stars[a].y}
                  x2={current.stars[b].x}
                  y2={current.stars[b].y}
                  stroke="rgba(246,210,139,0.55)"
                  strokeWidth="2.5"
                  strokeDasharray="4 4"
                />
              ))}
              {current.stars.map((s, sIdx) => (
                <circle key={sIdx} cx={s.x} cy={s.y} r="6.5" fill="#F6D28B" stroke="#FFFDF9" strokeWidth="1.5" />
              ))}
            </svg>
            <strong>¿Qué figura forman estas estrellas?</strong>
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
            {current.options.map((opt) => (
              <button
                key={opt}
                type="button"
                className="discovery-sound-card"
                onClick={() => choose(opt)}
              >
                <strong>{opt}</strong>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
