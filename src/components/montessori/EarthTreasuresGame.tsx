import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  EARTH_SPHERES,
  EARTH_TREASURES,
  isCorrectEarthSphere,
  type EarthSphereId,
  type EarthTreasure,
} from "../../montessori/montessori-cosmic";

export function EarthTreasuresGame() {
  const [idx, setIdx] = useState(0);
  const [sorted, setSorted] = useState<readonly EarthTreasure[]>([]);
  const [feedback, setFeedback] = useState("¿A qué parte de nuestro planeta Tierra pertenece este tesoro natural?");

  const current = EARTH_TREASURES[idx] ?? null;
  const done = sorted.length >= EARTH_TREASURES.length;

  const choose = (sphereId: EarthSphereId) => {
    if (!current || done) return;
    if (isCorrectEarthSphere(current.id, sphereId)) {
      const sp = EARTH_SPHERES.find((s) => s.id === sphereId);
      const msg = `¡Exacto! ${current.label} pertenece a ${sp?.label.toLowerCase()}.`;
      setSorted((prev) => [...prev, current]);
      setIdx((i) => i + 1);
      setFeedback(msg);
      speakCalmSpanish(msg);
    } else {
      const msg = `Observa bien ${current.label.toLowerCase()}: ¿es roca, agua, aire o vida?`;
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  const reset = () => {
    setIdx(0);
    setSorted([]);
    setFeedback("¿A qué parte de nuestro planeta Tierra pertenece este tesoro natural?");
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
        {EARTH_SPHERES.map((sp) => {
          const items = sorted.filter((i) => i.sphereId === sp.id);
          return (
            <button
              key={sp.id}
              type="button"
              className="discovery-tray-btn"
              style={{ backgroundColor: sp.tint }}
              disabled={done}
              onClick={() => choose(sp.id)}
            >
              <span className="discovery-tray-emoji" aria-hidden="true">
                {sp.emoji}
              </span>
              <strong>{sp.label}</strong>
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
          <h3>¡Explorador del planeta Tierra!</h3>
          <p>Descubriste montañas, aguas, vientos y bosques de nuestro hogar.</p>
          <button type="button" className="btn-primary" onClick={reset}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Explorar otra vez
          </button>
        </div>
      )}
    </div>
  );
}
