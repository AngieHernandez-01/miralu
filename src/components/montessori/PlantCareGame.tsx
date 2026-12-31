import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle, SpeakerHigh } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  getNextExpectedPlantCareStep,
  isNextPlantCareStep,
  isPlantCareComplete,
  PLANT_CARE_STEPS,
  PLANT_CARE_TRAY_ORDER,
  type PlantCareStep,
} from "../../montessori/montessori-life-pack";

const TRAY_STEPS: readonly PlantCareStep[] = PLANT_CARE_TRAY_ORDER.map((id) => {
  const found = PLANT_CARE_STEPS.find((step) => step.id === id);
  return found ?? PLANT_CARE_STEPS[0];
});

export function PlantCareGame() {
  const [placedIds, setPlacedIds] = useState<readonly string[]>([]);
  const [feedback, setFeedback] = useState(
    "Acompaña a nuestra planta paso a paso con calma y cariño.",
  );

  const done = isPlantCareComplete(placedIds);
  const expectedStep = getNextExpectedPlantCareStep(placedIds);

  const chooseStep = (step: PlantCareStep) => {
    if (done || placedIds.includes(step.id)) return;

    if (isNextPlantCareStep(placedIds, step.id)) {
      const nextPlaced = [...placedIds, step.id];
      setPlacedIds(nextPlaced);
      const msg = `${step.label}. ${step.tip}`;
      setFeedback(msg);
      speakCalmSpanish(msg);
    } else if (expectedStep) {
      const msg = `Primero hacemos el paso ${expectedStep.order}: ${expectedStep.label.toLowerCase()}.`;
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  const listenHint = () => {
    if (expectedStep) {
      speakCalmSpanish(
        `Paso ${expectedStep.order}. ${expectedStep.label}. ${expectedStep.tip}`,
      );
    } else {
      speakCalmSpanish("Nuestra planta está cuidada y feliz.");
    }
  };

  const reset = () => {
    setPlacedIds([]);
    setFeedback("Acompaña a nuestra planta paso a paso con calma y cariño.");
  };

  return (
    <div className="discovery-game">
      <div className="discovery-prompt-card" style={{ backgroundColor: "#EAF3EC" }}>
        <span className="discovery-bowl-tag">
          Cuidar nuestra planta ({placedIds.length} de {PLANT_CARE_STEPS.length})
        </span>
        <span className="discovery-active-emoji" aria-hidden="true">
          🌱
        </span>
        <strong>¿Qué hacemos para cuidar nuestra planta?</strong>
        <button type="button" className="btn-secondary btn-sm" onClick={listenHint}>
          <SpeakerHigh size={16} weight="duotone" aria-hidden="true" />
          Escuchar pista
        </button>

        <div className="discovery-tray-pills" aria-label="Pasos completados">
          {PLANT_CARE_STEPS.map((slot) => {
            const placed = placedIds.includes(slot.id);
            return (
              <span key={slot.id} className="discovery-token">
                <span aria-hidden="true">{placed ? slot.emoji : "○"}</span>
                <small>{placed ? slot.label : `Paso ${slot.order}`}</small>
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
          <h3>¡Nuestra planta se ve muy feliz!</h3>
          <p>Observar, regar poquito, acercar a la luz y limpiar sus hojas la hace crecer fuerte.</p>
          <button type="button" className="btn-primary" onClick={reset}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Cuidar otra vez
          </button>
        </div>
      ) : (
        <div className="discovery-trays discovery-trays--two">
          {TRAY_STEPS.map((step) => {
            const used = placedIds.includes(step.id);
            return (
              <button
                key={step.id}
                type="button"
                className={`discovery-sound-card${used ? " discovery-slot--placed" : ""}`}
                disabled={used}
                onClick={() => chooseStep(step)}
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
