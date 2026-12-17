import { useState } from "react";
import { ArrowCounterClockwise, Cloud, Sparkle } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";

type BreathPhase = "ready" | "inhale" | "exhale" | "done";
const TOTAL_BREATHS = 3;

export function CalmBreathingGame() {
  const [phase, setPhase] = useState<BreathPhase>("ready");
  const [breathCount, setBreathCount] = useState(0);

  const handleInhale = () => {
    setPhase("inhale");
    speakCalmSpanish("Toma aire despacito, como una nube que crece.");
  };

  const handleExhale = () => {
    const nextCount = breathCount + 1;
    setBreathCount(nextCount);
    if (nextCount >= TOTAL_BREATHS) {
      setPhase("done");
      speakCalmSpanish("Muy bien. Suelta el aire suave y siente tu calma.");
    } else {
      setPhase("exhale");
      speakCalmSpanish("Suelta el aire despacito.");
    }
  };

  const reset = () => {
    setPhase("ready");
    setBreathCount(0);
  };

  return (
    <div className="montessori-board">
      <div className="montessori-board-head">
        <div>
          <h3>Respira con la nube</h3>
          <p className="child-subtitle">
            Acompaña a la nube a crecer y suavizarse con tres respiraciones a tu propio ritmo.
          </p>
        </div>
        <button type="button" className="btn-secondary btn-sm" onClick={reset}>
          <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
          Volver a empezar
        </button>
      </div>

      <div className="breathing-stage" aria-live="polite">
        <div
          className={`breathing-cloud breathing-cloud--${phase}`}
          aria-hidden="true"
        >
          <Cloud size={92} weight="duotone" />
        </div>

        <p className="breathing-cue">
          {phase === "ready" && "Toca «Tomar aire» cuando estés listo."}
          {phase === "inhale" && "Toma aire despacito por la nariz…"}
          {phase === "exhale" && "Suelta el aire suave por la boca…"}
          {phase === "done" && "Tu nube descansa tranquila en el cielo."}
        </p>

        <div className="breathing-dots" aria-label={`${breathCount} de ${TOTAL_BREATHS} respiraciones`}>
          {Array.from({ length: TOTAL_BREATHS }).map((_, idx) => (
            <span
              key={idx}
              className={`breathing-dot${idx < breathCount ? " breathing-dot--filled" : ""}`}
            />
          ))}
        </div>

        {phase === "done" ? (
          <div className="activity-celebration" role="status">
            <div className="activity-celebration-icon" aria-hidden="true">
              <Sparkle size={28} weight="duotone" />
            </div>
            <div className="celebration-copy">
              <p className="activity-celebration-kicker">¡Qué calma tan bonita!</p>
              <p className="activity-celebration-text">
                Hiciste tres respiraciones suaves a tu propio ritmo.
              </p>
            </div>
            <button type="button" className="btn-primary" onClick={reset}>
              Respirar otra vez
            </button>
          </div>
        ) : (
          <div className="breathing-controls">
            {phase !== "inhale" ? (
              <button type="button" className="btn-primary btn-lg" onClick={handleInhale}>
                Tomar aire suave
              </button>
            ) : (
              <button type="button" className="btn-warm btn-lg" onClick={handleExhale}>
                Soltar aire despacito
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
