import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  ANIMAL_HOMES_LEVELS,
  getAnimalHomesLevel,
  isCorrectProgressiveAnimalHome,
  type ProgressiveAnimalItem,
  type ProgressiveHabitatId,
} from "../../montessori/progressive-levels-data";

const INITIAL_FEEDBACK = "¿En qué hogar natural vive cada animal?";

export function AnimalHomesGame() {
  const [levelIndex, setLevelIndex] = useState(0);
  const [idx, setIdx] = useState(0);
  const [sorted, setSorted] = useState<readonly ProgressiveAnimalItem[]>([]);
  const [feedback, setFeedback] = useState(INITIAL_FEEDBACK);

  const level = getAnimalHomesLevel(levelIndex);
  const current = level.animals[idx] ?? null;
  const done = sorted.length >= level.animals.length;

  const switchLevel = (nextIndex: number) => {
    setLevelIndex(nextIndex);
    setIdx(0);
    setSorted([]);
    setFeedback(INITIAL_FEEDBACK);
  };

  const pickHome = (homeId: ProgressiveHabitatId) => {
    if (!current || done) return;
    if (isCorrectProgressiveAnimalHome(current, homeId)) {
      const msg = `¡Sí! ${current.fact}`;
      setSorted((prev) => [...prev, current]);
      setIdx((i) => i + 1);
      setFeedback(msg);
      speakCalmSpanish(msg);
    } else {
      const msg = `Piensa con calma: ¿dónde descansa ${current.label.toLowerCase()}?`;
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  const reset = () => {
    setIdx(0);
    setSorted([]);
    setFeedback(INITIAL_FEEDBACK);
  };

  return (
    <div className="discovery-game">
      <div className="level-pills" role="group" aria-label="Nivel de hogares de animales">
        {ANIMAL_HOMES_LEVELS.map((lvl) => (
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

      {!done && current && (
        <div className="discovery-prompt-card">
          <span className="discovery-bowl-tag">
            Animal {idx + 1} de {level.animals.length}
          </span>
          <div className="discovery-active-item">
            <span className="discovery-active-emoji" aria-hidden="true">
              {current.emoji}
            </span>
            <strong>{current.label}</strong>
          </div>
          <p className="discovery-feedback" role="status" aria-live="polite">
            {feedback}
          </p>
        </div>
      )}

      <div className="discovery-trays discovery-trays--two">
        {level.habitats.map((home) => {
          const items = sorted.filter((a) => a.homeId === home.id);
          return (
            <button
              key={home.id}
              type="button"
              className="discovery-tray-btn"
              style={{ backgroundColor: home.tint }}
              disabled={done}
              onClick={() => pickHome(home.id)}
            >
              <span className="discovery-tray-emoji" aria-hidden="true">
                {home.emoji}
              </span>
              <strong>{home.label}</strong>
              <div className="discovery-tray-pills">
                {items.map((item) => (
                  <span key={item.id} className="discovery-mini-chip">
                    {item.emoji}
                  </span>
                ))}
              </div>
            </button>
          );
        })}
      </div>

      {done && (
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Todos en su hogar!</h3>
          <p>Acompañaste a cada animal a su hábitat natural.</p>
          <button type="button" className="btn-primary" onClick={reset}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Jugar de nuevo
          </button>
        </div>
      )}
    </div>
  );
}
