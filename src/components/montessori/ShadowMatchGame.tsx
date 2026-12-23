import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import { SHADOW_MATCH_ITEMS } from "../../montessori/montessori-curriculum-plus";

export function ShadowMatchGame() {
  const [idx, setIdx] = useState(0);
  const [feedback, setFeedback] = useState("Observa la sombra y encuentra la figura que tiene la misma forma.");

  const target = SHADOW_MATCH_ITEMS[idx] ?? null;
  const done = idx >= SHADOW_MATCH_ITEMS.length;

  const pick = (itemId: string, label: string) => {
    if (!target) return;
    if (itemId === target.id) {
      const msg = `¡Exacto! Es la sombra de ${label.toLowerCase()}.`;
      setFeedback(msg);
      speakCalmSpanish(msg);
      setIdx((i) => i + 1);
    } else {
      const msg = `Mira los bordes con calma: esa es ${label.toLowerCase()}.`;
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  const reset = () => {
    setIdx(0);
    setFeedback("Observa la sombra y encuentra la figura que tiene la misma forma.");
  };

  if (done || !target) {
    return (
      <div className="discovery-game">
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Ojo de explorador!</h3>
          <p>Reconociste todas las sombras y siluetas de la naturaleza.</p>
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
      <div className="discovery-prompt-card">
        <span className="discovery-bowl-tag">
          Silueta {idx + 1} de {SHADOW_MATCH_ITEMS.length}
        </span>
        <span className="shadow-silhouette" aria-label="Sombra misteriosa">
          {target.emoji}
        </span>
        <p className="discovery-feedback" role="status" aria-live="polite">
          {feedback}
        </p>
      </div>

      <div className="discovery-sound-grid">
        {SHADOW_MATCH_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            className="discovery-sound-card"
            onClick={() => pick(item.id, item.label)}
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
