import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import { HEALTHY_FOODS, type HealthyFoodItem } from "../../montessori/montessori-batch-extra";

export function HealthyPlateGame() {
  const [served, setServed] = useState<readonly HealthyFoodItem[]>([]);
  const [feedback, setFeedback] = useState(
    "Arma una merienda equilibrada tocando fruta, verdura, cereal y agua fresca.",
  );

  const done = served.length >= HEALTHY_FOODS.length;

  const addFood = (item: HealthyFoodItem) => {
    if (served.some((f) => f.id === item.id)) return;
    setServed((prev) => [...prev, item]);
    setFeedback(`${item.label}: ${item.note}`);
    speakCalmSpanish(`${item.label}. ${item.note}`);
  };

  const reset = () => {
    setServed([]);
    setFeedback("Arma una merienda equilibrada tocando fruta, verdura, cereal y agua fresca.");
  };

  return (
    <div className="discovery-game">
      <div className="discovery-prompt-card">
        <span className="discovery-bowl-tag">Mi plato de colores ({served.length} de 4)</span>
        <div className="discovery-tray-pills">
          {served.length === 0 ? (
            <span className="discovery-token">🍽️ Plato listo para servir</span>
          ) : (
            served.map((item) => (
              <span key={item.id} className="discovery-token">
                <span aria-hidden="true">{item.emoji}</span>
                <small>{item.label}</small>
              </span>
            ))
          )}
        </div>
        <p className="discovery-feedback" role="status" aria-live="polite">
          {feedback}
        </p>
      </div>

      {done ? (
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Qué merienda tan colorida!</h3>
          <p>Fruta, verdura, cereal y agua fresca ayudan a crecer sanos y fuertes.</p>
          <button type="button" className="btn-primary" onClick={reset}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Armar otro plato
          </button>
        </div>
      ) : (
        <div className="discovery-trays discovery-trays--two">
          {HEALTHY_FOODS.map((item) => {
            const added = served.some((f) => f.id === item.id);
            return (
              <button
                key={item.id}
                type="button"
                className={`discovery-sound-card${added ? " discovery-slot--placed" : ""}`}
                disabled={added}
                onClick={() => addFood(item)}
              >
                <span className="discovery-tray-emoji" aria-hidden="true">
                  {item.emoji}
                </span>
                <strong>{item.label}</strong>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
