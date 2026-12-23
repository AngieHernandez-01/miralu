import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import { PLANT_PARTS, type PlantPartItem } from "../../montessori/montessori-curriculum-plus";

export function PlantPartsGame() {
  const [discovered, setDiscovered] = useState<readonly PlantPartItem["id"][]>([]);
  const [targetIdx, setTargetIdx] = useState(0);
  const [feedback, setFeedback] = useState("Descubre las cuatro partes de una planta: flor, hoja, tallo y raíz.");

  const target = PLANT_PARTS[targetIdx] ?? null;
  const done = discovered.length >= PLANT_PARTS.length;

  const choose = (part: PlantPartItem) => {
    if (!target || done) return;
    if (part.id === target.id) {
      const msg = `¡Sí! La ${part.label.toLowerCase()}: ${part.role}`;
      setDiscovered((prev) => [...prev, part.id]);
      setTargetIdx((i) => i + 1);
      setFeedback(msg);
      speakCalmSpanish(msg);
    } else {
      const msg = `Esa es ${part.label.toLowerCase()}. Busquemos: ${target.role}`;
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  const reset = () => {
    setDiscovered([]);
    setTargetIdx(0);
    setFeedback("Descubre las cuatro partes de una planta: flor, hoja, tallo y raíz.");
  };

  return (
    <div className="discovery-game">
      {!done && target ? (
        <>
          <div className="discovery-prompt-card">
            <span className="discovery-bowl-tag">Botánica Montessori</span>
            <p className="three-period-prompt-text">
              ¿Qué parte de la planta «{target.role.charAt(0).toLowerCase() + target.role.slice(1)}»?
            </p>
            <p className="discovery-feedback" role="status" aria-live="polite">
              {feedback}
            </p>
          </div>

          <div className="discovery-trays discovery-trays--two">
            {PLANT_PARTS.map((part) => {
              const found = discovered.includes(part.id);
              return (
                <button
                  key={part.id}
                  type="button"
                  className={`discovery-sound-card${found ? " discovery-slot--placed" : ""}`}
                  disabled={found}
                  onClick={() => choose(part)}
                >
                  <span className="discovery-tray-emoji" aria-hidden="true">
                    {part.emoji}
                  </span>
                  <strong>{part.label}</strong>
                </button>
              );
            })}
          </div>
        </>
      ) : (
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Pequeño botánico!</h3>
          <p>Conociste la raíz, el tallo, la hoja y la flor.</p>
          <button type="button" className="btn-primary" onClick={reset}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Explorar otra vez
          </button>
        </div>
      )}
    </div>
  );
}
