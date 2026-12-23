import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import { MOON_PHASES, type MoonPhaseStep } from "../../montessori/montessori-cosmic";

const SHUFFLED_PHASES: readonly MoonPhaseStep[] = [
  MOON_PHASES[2],
  MOON_PHASES[0],
  MOON_PHASES[3],
  MOON_PHASES[1],
];

export function MoonPhasesGame() {
  const [placed, setPlaced] = useState<readonly MoonPhaseStep[]>([]);
  const [feedback, setFeedback] = useState("Toca las fases de la luna en orden: desde luna nueva hasta cuarto menguante.");

  const nextOrder = placed.length + 1;
  const done = placed.length >= MOON_PHASES.length;

  const choose = (phase: MoonPhaseStep) => {
    if (done || placed.some((p) => p.id === phase.id)) return;
    if (phase.order === nextOrder) {
      setPlaced((prev) => [...prev, phase]);
      setFeedback(`${phase.label}: ${phase.description}`);
      speakCalmSpanish(`${phase.label}. ${phase.description}`);
    } else {
      const expected = MOON_PHASES.find((m) => m.order === nextOrder);
      const msg = expected
        ? `Ahora sigue el paso ${nextOrder}: ${expected.label}.`
        : "Prueba con otra fase.";
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  const reset = () => {
    setPlaced([]);
    setFeedback("Toca las fases de la luna en orden: desde luna nueva hasta cuarto menguante.");
  };

  return (
    <div className="discovery-game">
      <div className="discovery-prompt-card">
        <span className="discovery-bowl-tag">Ciclo lunar ({placed.length} de 4)</span>
        <div className="discovery-tray-pills">
          {MOON_PHASES.map((slot) => {
            const found = placed.find((p) => p.order === slot.order);
            return (
              <span key={slot.id} className="discovery-token">
                <span aria-hidden="true">{found ? found.emoji : "○"}</span>
                <small>{found ? found.label : `Paso ${slot.order}`}</small>
              </span>
            );
          })}
        </div>
        <p className="discovery-feedback" role="status" aria-live="polite">
          {feedback}
        </p>
      </div>

      {done ? (
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Ciclo lunar completo!</h3>
          <p>Ahora puedes mirar la luna en la noche y reconocer en qué fase está.</p>
          <button type="button" className="btn-primary" onClick={reset}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Ordenar otra vez
          </button>
        </div>
      ) : (
        <div className="discovery-trays discovery-trays--two">
          {SHUFFLED_PHASES.map((phase) => {
            const used = placed.some((p) => p.id === phase.id);
            return (
              <button
                key={phase.id}
                type="button"
                className={`discovery-sound-card${used ? " discovery-slot--placed" : ""}`}
                disabled={used}
                onClick={() => choose(phase)}
              >
                <span className="discovery-tray-emoji" aria-hidden="true">
                  {phase.emoji}
                </span>
                <strong>{phase.label}</strong>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
