import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle, SpeakerHigh } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  getScrambledWaterCycleStages,
  isNextWaterCycleStage,
  WATER_CYCLE_STAGES,
  type WaterCycleStage,
} from "../../montessori/montessori-science-pack";

const SCRAMBLED_STAGES = getScrambledWaterCycleStages();
const INITIAL_FEEDBACK =
  "Construye el viaje del agua paso a paso: desde que el sol la entibia hasta que vuelve al mar.";

export function WaterCycleGame() {
  const [placed, setPlaced] = useState<readonly WaterCycleStage[]>([]);
  const [feedback, setFeedback] = useState(INITIAL_FEEDBACK);

  const nextOrder = placed.length + 1;
  const done = placed.length >= WATER_CYCLE_STAGES.length;
  const latestStage = placed[placed.length - 1] ?? null;

  const choose = (stage: WaterCycleStage) => {
    if (done || placed.some((p) => p.id === stage.id)) return;
    if (isNextWaterCycleStage(placed.length, stage.id)) {
      setPlaced((prev) => [...prev, stage]);
      const msg = `${stage.label}: ${stage.description}`;
      setFeedback(msg);
      speakCalmSpanish(msg);
    } else {
      const expected = WATER_CYCLE_STAGES.find((s) => s.order === nextOrder);
      const msg = expected
        ? `Primero sucede el paso ${nextOrder}: ${expected.label.toLowerCase()}.`
        : "Prueba con otra etapa del viaje del agua.";
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  const reset = () => {
    setPlaced([]);
    setFeedback(INITIAL_FEEDBACK);
  };

  return (
    <div className="discovery-game">
      <div className="discovery-prompt-card">
        <span className="discovery-bowl-tag">
          Viaje del agua ({placed.length} de {WATER_CYCLE_STAGES.length})
        </span>
        <div className="discovery-tray-pills">
          {WATER_CYCLE_STAGES.map((slot) => {
            const found = placed.find((p) => p.order === slot.order);
            return (
              <span key={slot.id} className="discovery-token">
                <span aria-hidden="true">{found ? found.emoji : "💧"}</span>
                <small>{found ? found.label : `Etapa ${slot.order}`}</small>
              </span>
            );
          })}
        </div>
        {latestStage && (
          <span className="discovery-bowl-tag">{latestStage.journeyText}</span>
        )}
        <button
          type="button"
          className="btn-secondary btn-sm"
          onClick={() => speakCalmSpanish(feedback)}
        >
          <SpeakerHigh size={16} weight="duotone" aria-hidden="true" />
          Escuchar viaje
        </button>
        <p className="discovery-feedback" role="status" aria-live="polite">
          {feedback}
        </p>
      </div>

      {done ? (
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡El ciclo del agua gira sin parar!</h3>
          <p>
            El sol entibia, el vapor sube, la nube regala lluvia y el río vuelve al mar.
          </p>
          <button type="button" className="btn-primary" onClick={reset}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Recorrer otra vez
          </button>
        </div>
      ) : (
        <div className="discovery-trays discovery-trays--two">
          {SCRAMBLED_STAGES.map((stage) => {
            const used = placed.some((p) => p.id === stage.id);
            return (
              <button
                key={stage.id}
                type="button"
                className={`discovery-sound-card${used ? " discovery-slot--placed" : ""}`}
                disabled={used}
                onClick={() => choose(stage)}
              >
                <span className="discovery-tray-emoji" aria-hidden="true">
                  {stage.emoji}
                </span>
                <strong>{stage.label}</strong>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
