import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  getHealthyPlateLevel,
  HEALTHY_PLATE_LEVELS,
  isHealthyPlateComplete,
  type ProgressiveHealthyFood,
} from "../../montessori/progressive-levels-data";

export function HealthyPlateGame() {
  const [levelIndex, setLevelIndex] = useState(0);
  const [served, setServed] = useState<readonly ProgressiveHealthyFood[]>([]);
  const [feedback, setFeedback] = useState(() => getHealthyPlateLevel(0).prompt);

  const level = getHealthyPlateLevel(levelIndex);
  const done = isHealthyPlateComplete(
    level,
    served.map((item) => item.id),
  );

  const switchLevel = (nextIndex: number) => {
    const nextLevel = getHealthyPlateLevel(nextIndex);
    setLevelIndex(nextIndex);
    setServed([]);
    setFeedback(nextLevel.prompt);
  };

  const addFood = (item: ProgressiveHealthyFood) => {
    if (served.some((f) => f.id === item.id)) return;
    setServed((prev) => [...prev, item]);
    setFeedback(`${item.label}: ${item.note}`);
    speakCalmSpanish(`${item.label}. ${item.note}`);
  };

  const reset = () => {
    setServed([]);
    setFeedback(level.prompt);
  };

  const trayClass =
    level.foods.length === 3
      ? "discovery-trays discovery-trays--three"
      : "discovery-trays discovery-trays--two";

  return (
    <div className="discovery-game">
      <div className="level-pills" role="group" aria-label="Nivel de plato saludable">
        {HEALTHY_PLATE_LEVELS.map((lvl) => (
          <button
            key={lvl.id}
            type="button"
            className={`level-pill${levelIndex === lvl.index ? " level-pill--active" : ""}`}
            aria-pressed={levelIndex === lvl.index}
            onClick={() => switchLevel(lvl.index)}
          >
            {lvl.label}
          </button>
        ))}
      </div>

      <div className="discovery-prompt-card">
        <span className="discovery-bowl-tag">
          Mi plato de colores ({served.length} de {level.foods.length})
        </span>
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
          <h3>{level.completionTitle}</h3>
          <p>{level.completionText}</p>
          <button type="button" className="btn-primary" onClick={reset}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Armar otro plato
          </button>
        </div>
      ) : (
        <div className={trayClass}>
          {level.foods.map((item) => {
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
                <small>{item.groupLabel}</small>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
