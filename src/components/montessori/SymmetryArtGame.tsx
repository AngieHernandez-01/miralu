import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import { SYMMETRY_ITEMS, type SymmetryItem } from "../../montessori/montessori-batch-extra";

export function SymmetryArtGame() {
  const [idx, setIdx] = useState(0);
  const [feedback, setFeedback] = useState("Elige la figura que completa el espejo simétrico.");

  const target = SYMMETRY_ITEMS[idx] ?? null;
  const done = idx >= SYMMETRY_ITEMS.length;

  const choose = (item: SymmetryItem) => {
    if (!target || done) return;
    if (item.id === target.id) {
      const msg = `¡Perfecto! Los dos lados de ${item.label.toLowerCase()} son iguales como un espejo.`;
      setFeedback(msg);
      speakCalmSpanish(msg);
      setIdx((i) => i + 1);
    } else {
      const msg = `Observa el lado izquierdo: buscamos la pareja simétrica de ${target.label.toLowerCase()}.`;
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  const reset = () => {
    setIdx(0);
    setFeedback("Elige la figura que completa el espejo simétrico.");
  };

  if (done || !target) {
    return (
      <div className="discovery-game">
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Simetría perfecta!</h3>
          <p>Completaste las formas espejo de la naturaleza.</p>
          <button type="button" className="btn-primary" onClick={reset}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Jugar otra vez
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="discovery-game">
      <div className="discovery-prompt-card" style={{ backgroundColor: target.tint }}>
        <span className="discovery-bowl-tag">Espejo de simetría</span>
        <div className="discovery-tray-pills">
          <span className="discovery-active-emoji" aria-hidden="true">
            {target.emoji}
          </span>
          <span className="discovery-bowl-tag">|</span>
          <span className="discovery-active-emoji discovery-emoji--faded" aria-hidden="true">
            ?
          </span>
        </div>
        <p className="discovery-feedback" role="status" aria-live="polite">
          {feedback}
        </p>
      </div>

      <div className="discovery-trays discovery-trays--two">
        {SYMMETRY_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            className="discovery-sound-card"
            onClick={() => choose(item)}
          >
            <span className="discovery-tray-emoji" aria-hidden="true">
              {item.emoji}
            </span>
            <strong>{item.label}</strong>
          </button>
        ))}
      </div>
    </div>
  );
}
