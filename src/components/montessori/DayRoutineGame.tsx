import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import { DAILY_ROUTINE_STEPS, type DailyStep } from "../../montessori/montessori-batch-extra";

const SCRAMBLED_STEPS: readonly DailyStep[] = [
  DAILY_ROUTINE_STEPS[2],
  DAILY_ROUTINE_STEPS[0],
  DAILY_ROUTINE_STEPS[3],
  DAILY_ROUTINE_STEPS[1],
];

export function DayRoutineGame() {
  const [placed, setPlaced] = useState<readonly DailyStep[]>([]);
  const [feedback, setFeedback] = useState("Ordena tu día tranquilo desde que sale el sol hasta buenas noches.");

  const nextOrder = placed.length + 1;
  const done = placed.length >= DAILY_ROUTINE_STEPS.length;

  const choose = (step: DailyStep) => {
    if (done || placed.some((p) => p.id === step.id)) return;
    if (step.order === nextOrder) {
      setPlaced((prev) => [...prev, step]);
      setFeedback(`${step.label}: ${step.note}`);
      speakCalmSpanish(`${step.label}. ${step.note}`);
    } else {
      const expected = DAILY_ROUTINE_STEPS.find((s) => s.order === nextOrder);
      const msg = expected
        ? `Primero ocurre el paso ${nextOrder}: ${expected.label}.`
        : "Prueba con otro momento del día.";
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  const reset = () => {
    setPlaced([]);
    setFeedback("Ordena tu día tranquilo desde que sale el sol hasta buenas noches.");
  };

  return (
    <div className="discovery-game">
      <div className="discovery-prompt-card">
        <span className="discovery-bowl-tag">Mi día en orden ({placed.length} de 4)</span>
        <div className="discovery-tray-pills">
          {DAILY_ROUTINE_STEPS.map((slot) => {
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
          <h3>¡Día ordenado con calma!</h3>
          <p>Tener un ritmo claro da seguridad y alegría en casa.</p>
          <button type="button" className="btn-primary" onClick={reset}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Ordenar otra vez
          </button>
        </div>
      ) : (
        <div className="discovery-trays discovery-trays--two">
          {SCRAMBLED_STEPS.map((step) => {
            const used = placed.some((p) => p.id === step.id);
            return (
              <button
                key={step.id}
                type="button"
                className={`discovery-sound-card${used ? " discovery-slot--placed" : ""}`}
                disabled={used}
                onClick={() => choose(step)}
              >
                <span className="discovery-tray-emoji" aria-hidden="true">
                  {step.emoji}
                </span>
                <strong>{step.label}</strong>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
