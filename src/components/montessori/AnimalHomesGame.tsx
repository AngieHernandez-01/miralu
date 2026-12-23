import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  ANIMAL_HOME_ITEMS,
  ANIMAL_HOMES,
  isCorrectAnimalHome,
  type AnimalHomeId,
  type AnimalHomeItem,
} from "../../montessori/montessori-curriculum-plus";

export function AnimalHomesGame() {
  const [idx, setIdx] = useState(0);
  const [sorted, setSorted] = useState<readonly AnimalHomeItem[]>([]);
  const [feedback, setFeedback] = useState("¿En qué hogar natural vive cada animal?");

  const current = ANIMAL_HOME_ITEMS[idx] ?? null;
  const done = sorted.length >= ANIMAL_HOME_ITEMS.length;

  const pickHome = (homeId: AnimalHomeId) => {
    if (!current || done) return;
    if (isCorrectAnimalHome(current.id, homeId)) {
      const home = ANIMAL_HOMES.find((h) => h.id === homeId);
      const msg = `¡Sí! ${current.label} vive en ${home?.label.toLowerCase()}.`;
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
    setFeedback("¿En qué hogar natural vive cada animal?");
  };

  return (
    <div className="discovery-game">
      {!done && current && (
        <div className="discovery-prompt-card">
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
        {ANIMAL_HOMES.map((home) => {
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
