import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  PHOTOSYNTHESIS_INGREDIENTS,
  type PhotosynthesisIngredient,
} from "../../montessori/montessori-cosmic";

const PLANT_STAGES = [
  { emoji: "🌰", label: "Semillita dormida en la tierra" },
  { emoji: "🌱", label: "Brote verde bebiendo agua" },
  { emoji: "🌿", label: "Hojas recibiendo la luz del sol" },
  { emoji: "🌸", label: "¡Planta fuerte y en flor gracias a la fotosíntesis!" },
];

export function PhotosynthesisGame() {
  const [addedIds, setAddedIds] = useState<readonly PhotosynthesisIngredient["id"][]>([]);
  const [feedback, setFeedback] = useState(
    "Dale a la plantita los tres ingredientes de la fotosíntesis: agua, luz del sol y aire limpio.",
  );

  const stage = PLANT_STAGES[Math.min(addedIds.length, PLANT_STAGES.length - 1)];
  const done = addedIds.length >= PHOTOSYNTHESIS_INGREDIENTS.length;

  const giveIngredient = (ingredient: PhotosynthesisIngredient) => {
    if (addedIds.includes(ingredient.id)) return;
    setAddedIds((prev) => [...prev, ingredient.id]);
    setFeedback(ingredient.explanation);
    speakCalmSpanish(ingredient.explanation);
  };

  const reset = () => {
    setAddedIds([]);
    setFeedback(
      "Dale a la plantita los tres ingredientes de la fotosíntesis: agua, luz del sol y aire limpio.",
    );
  };

  return (
    <div className="discovery-game">
      <div className="discovery-prompt-card">
        <span className="discovery-bowl-tag">Fotosíntesis · Botánica</span>
        <span className="discovery-active-emoji" aria-hidden="true">
          {stage.emoji}
        </span>
        <strong>{stage.label}</strong>
        <p className="discovery-feedback" role="status" aria-live="polite">
          {feedback}
        </p>
      </div>

      {done ? (
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡La planta preparó su alimento!</h3>
          <p>Agua + luz del sol + aire limpio = fotosíntesis y aire fresco para todos.</p>
          <button type="button" className="btn-primary" onClick={reset}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Cultivar otra vez
          </button>
        </div>
      ) : (
        <div className="discovery-trays discovery-trays--three">
          {PHOTOSYNTHESIS_INGREDIENTS.map((ing) => {
            const added = addedIds.includes(ing.id);
            return (
              <button
                key={ing.id}
                type="button"
                className={`discovery-sound-card${added ? " discovery-slot--placed" : ""}`}
                disabled={added}
                onClick={() => giveIngredient(ing)}
              >
                <span className="discovery-tray-emoji" aria-hidden="true">
                  {ing.emoji}
                </span>
                <strong>{ing.label}</strong>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
