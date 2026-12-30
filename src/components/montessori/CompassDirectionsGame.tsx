import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle, SpeakerHigh } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  COMPASS_LEVELS,
  getCompassLevel,
  isCorrectDirection,
  type DirectionId,
} from "../../montessori/montessori-garden-pack";

export function CompassDirectionsGame() {
  const [levelIdx, setLevelIdx] = useState(0);
  const [roundIdx, setRoundIdx] = useState(0);
  const [feedback, setFeedback] = useState("Mira el árbol en el centro y descubre dónde está cada elemento.");

  const level = getCompassLevel(levelIdx);
  const round = level.rounds[roundIdx] ?? null;
  const done = roundIdx >= level.rounds.length;

  const switchLevel = (nextIdx: number) => {
    setLevelIdx(nextIdx);
    setRoundIdx(0);
    setFeedback("Mira el árbol en el centro y descubre dónde está cada elemento.");
  };

  const choose = (directionId: DirectionId) => {
    if (!round) return;
    if (isCorrectDirection(round, directionId)) {
      setFeedback(round.fact);
      speakCalmSpanish(round.fact);
      setRoundIdx((i) => i + 1);
    } else {
      const msg = `Observa el árbol del centro: ¿dónde ves a ${round.subjectLabel}?`;
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  return (
    <div className="discovery-game">
      <div className="level-pills" role="group" aria-label="Nivel de orientación espacial">
        {COMPASS_LEVELS.map((lvl) => (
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

      {done || !round ? (
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Qué buena orientación espacial!</h3>
          <p>Ubicaste arriba, abajo, izquierda y derecha observando el paisaje con calma.</p>
          <button type="button" className="btn-primary" onClick={() => switchLevel(levelIdx)}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Explorar otra vez
          </button>
        </div>
      ) : (
        <>
          <div className="discovery-prompt-card">
            <span className="discovery-bowl-tag">
              Escena {roundIdx + 1} de {level.rounds.length}
            </span>
            <div
              aria-label={`Paisaje con un árbol en el centro y ${round.subjectLabel}`}
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                gridTemplateRows: "1fr 1fr 1fr",
                alignItems: "center",
                justifyItems: "center",
                width: "210px",
                height: "170px",
                margin: "0.5rem auto",
                borderRadius: "20px",
                background: "linear-gradient(180deg, #E7F1F6 0%, #FAF6EE 55%, #EAF3EC 100%)",
                border: "1px solid rgba(36, 79, 68, 0.12)",
                fontSize: "2.1rem",
              }}
            >
              <span />
              <span aria-hidden="true">{round.direction === "up" ? round.subjectEmoji : ""}</span>
              <span />
              <span aria-hidden="true">{round.direction === "left" ? round.subjectEmoji : ""}</span>
              <span aria-hidden="true" style={{ fontSize: "2.6rem" }}>🌳</span>
              <span aria-hidden="true">{round.direction === "right" ? round.subjectEmoji : ""}</span>
              <span />
              <span aria-hidden="true">{round.direction === "down" ? round.subjectEmoji : ""}</span>
              <span />
            </div>
            <strong>{round.prompt}</strong>
            <button
              type="button"
              className="btn-secondary btn-sm"
              onClick={() => speakCalmSpanish(round.prompt)}
            >
              <SpeakerHigh size={16} weight="duotone" aria-hidden="true" />
              Escuchar pregunta
            </button>
            <p className="discovery-feedback" role="status" aria-live="polite">
              {feedback}
            </p>
          </div>

          <div
            className={`discovery-trays ${level.directions.length <= 2 ? "discovery-trays--two" : "discovery-trays--two"}`}
          >
            {level.directions.map((dir) => (
              <button
                key={dir.id}
                type="button"
                className="discovery-sound-card"
                onClick={() => choose(dir.id)}
              >
                <strong>{dir.label}</strong>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
