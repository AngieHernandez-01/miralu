import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle, SpeakerHigh } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  COLOR_MIXING_LEVELS,
  getColorMixingLevel,
  getColorMixOptions,
  isCorrectColorMix,
  type ColorMixId,
} from "../../montessori/montessori-garden-pack";

function SwatchCircle({ hex, label }: { hex: string; label: string }) {
  return (
    <span
      style={{
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "0.35rem",
      }}
    >
      <span
        aria-hidden="true"
        style={{
          width: "54px",
          height: "54px",
          borderRadius: "50%",
          backgroundColor: hex,
          border: "2px solid rgba(36, 79, 68, 0.18)",
          boxShadow: "inset 0 2px 6px rgba(255,255,255,0.45)",
        }}
      />
      <small>{label}</small>
    </span>
  );
}

export function ColorMixingGame() {
  const [levelIdx, setLevelIdx] = useState(0);
  const [roundIdx, setRoundIdx] = useState(0);
  const [feedback, setFeedback] = useState("Combina dos gotitas de acuarela y descubre qué color aparece.");

  const level = getColorMixingLevel(levelIdx);
  const round = level.rounds[roundIdx] ?? null;
  const done = roundIdx >= level.rounds.length;

  const switchLevel = (nextIdx: number) => {
    setLevelIdx(nextIdx);
    setRoundIdx(0);
    setFeedback("Combina dos gotitas de acuarela y descubre qué color aparece.");
  };

  const choose = (candidateId: ColorMixId) => {
    if (!round) return;
    if (isCorrectColorMix(round.id, candidateId)) {
      setFeedback(round.fact);
      speakCalmSpanish(round.fact);
      setRoundIdx((i) => i + 1);
    } else {
      const msg = `Prueba de nuevo: si mezclamos ${round.first.label.toLowerCase()} con ${round.second.label.toLowerCase()}, ¿qué tono nace?`;
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  return (
    <div className="discovery-game">
      <div className="level-pills" role="group" aria-label="Nivel de Mezcla de colores">
        {COLOR_MIXING_LEVELS.map((lvl) => (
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
          <h3>¡Qué bonita paleta de acuarela!</h3>
          <p>Descubriste cómo nacen nuevos colores al mezclar con calma.</p>
          <button type="button" className="btn-primary" onClick={() => switchLevel(levelIdx)}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Mezclar otra vez
          </button>
        </div>
      ) : (
        <>
          <div className="discovery-prompt-card">
            <span className="discovery-bowl-tag">
              Mezcla {roundIdx + 1} de {level.rounds.length}
            </span>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "1rem",
                margin: "0.5rem 0",
              }}
            >
              <SwatchCircle hex={round.first.hex} label={round.first.label} />
              <strong style={{ fontSize: "1.4rem" }}>+</strong>
              <SwatchCircle hex={round.second.hex} label={round.second.label} />
              <strong style={{ fontSize: "1.4rem" }}>= ?</strong>
            </div>
            <strong>
              ¿Qué color resulta al mezclar {round.first.label.toLowerCase()} y {round.second.label.toLowerCase()}?
            </strong>
            <button
              type="button"
              className="btn-secondary btn-sm"
              onClick={() =>
                speakCalmSpanish(
                  `¿Qué color aparece cuando mezclamos ${round.first.label} con ${round.second.label}?`,
                )
              }
            >
              <SpeakerHigh size={16} weight="duotone" aria-hidden="true" />
              Escuchar pregunta
            </button>
            <p className="discovery-feedback" role="status" aria-live="polite">
              {feedback}
            </p>
          </div>

          <div className="discovery-trays discovery-trays--three">
            {getColorMixOptions(round).map((opt) => (
              <button
                key={opt.id}
                type="button"
                className="discovery-sound-card"
                onClick={() => choose(opt.id)}
              >
                <SwatchCircle hex={opt.hex} label={opt.label} />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
