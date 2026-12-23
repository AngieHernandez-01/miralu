import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  isCorrectHabitatChoice,
  LAND_WATER_AIR_ITEMS,
  type HabitatItem,
  type HabitatKind,
} from "../../montessori/montessori-discovery";

const HABITATS: readonly { id: HabitatKind; label: string; emoji: string; tint: string }[] = [
  { id: "land", label: "Tierra", emoji: "🌿", tint: "#EAF3EC" },
  { id: "water", label: "Agua", emoji: "💧", tint: "#E7F1F6" },
  { id: "air", label: "Aire", emoji: "☁️", tint: "#FCF2DA" },
];

export function LandWaterAirGame() {
  const [index, setIndex] = useState(0);
  const [sorted, setSorted] = useState<readonly HabitatItem[]>([]);
  const [hint, setHint] = useState("¿Por dónde se mueve cada uno: tierra, agua o aire?");

  const current = LAND_WATER_AIR_ITEMS[index] ?? null;
  const done = sorted.length >= LAND_WATER_AIR_ITEMS.length;

  const choose = (habitat: HabitatKind) => {
    if (!current || done) return;
    if (isCorrectHabitatChoice(current.id, habitat)) {
      const label = HABITATS.find((h) => h.id === habitat)?.label ?? "";
      const msg = `¡Sí! ${current.label} va en ${label.toLowerCase()}.`;
      setSorted((prev) => [...prev, current]);
      setIndex((i) => i + 1);
      setHint(msg);
      speakCalmSpanish(msg);
    } else {
      const msg = `Piensa despacito: ¿dónde suele estar ${current.label.toLowerCase()}?`;
      setHint(msg);
      speakCalmSpanish(msg);
    }
  };

  const reset = () => {
    setIndex(0);
    setSorted([]);
    setHint("¿Por dónde se mueve cada uno: tierra, agua o aire?");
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
            {hint}
          </p>
        </div>
      )}

      <div className="discovery-trays discovery-trays--three">
        {HABITATS.map((h) => {
          const items = sorted.filter((i) => i.habitat === h.id);
          return (
            <button
              key={h.id}
              type="button"
              className="discovery-tray-btn"
              style={{ backgroundColor: h.tint }}
              disabled={done}
              onClick={() => choose(h.id)}
            >
              <span className="discovery-tray-emoji" aria-hidden="true">
                {h.emoji}
              </span>
              <strong>{h.label}</strong>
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
          <h3>¡Clasificación completa!</h3>
          <p>Ordenaste tierra, agua y aire con mucha calma.</p>
          <button type="button" className="btn-primary" onClick={reset}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Jugar de nuevo
          </button>
        </div>
      )}
    </div>
  );
}
