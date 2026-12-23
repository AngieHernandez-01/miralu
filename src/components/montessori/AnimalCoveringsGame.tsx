import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  ANIMAL_COVERINGS,
  isCorrectCovering,
  type AnimalCoveringItem,
  type CoveringKind,
} from "../../montessori/montessori-cosmic";

const GROUPS: readonly { id: CoveringKind; label: string; emoji: string; tint: string }[] = [
  { id: "fur", label: "Pelaje suave", emoji: "🐾", tint: "#F6EFE2" },
  { id: "feathers", label: "Plumas", emoji: "🪶", tint: "#FCF2DA" },
  { id: "scales", label: "Escamas", emoji: "🐟", tint: "#E7F1F6" },
];

export function AnimalCoveringsGame() {
  const [idx, setIdx] = useState(0);
  const [sorted, setSorted] = useState<readonly AnimalCoveringItem[]>([]);
  const [feedback, setFeedback] = useState("¿Qué cubre el cuerpo de este animal: pelo, plumas o escamas?");

  const current = ANIMAL_COVERINGS[idx] ?? null;
  const done = sorted.length >= ANIMAL_COVERINGS.length;

  const choose = (covering: CoveringKind) => {
    if (!current || done) return;
    if (isCorrectCovering(current.id, covering)) {
      const label = GROUPS.find((g) => g.id === covering)?.label ?? "";
      const msg = `¡Sí! ${current.label} tiene ${label.toLowerCase()}.`;
      setSorted((prev) => [...prev, current]);
      setIdx((i) => i + 1);
      setFeedback(msg);
      speakCalmSpanish(msg);
    } else {
      const msg = `Imagina acariciar a ${current.label.toLowerCase()}: ¿tiene pelaje, plumas o escamas?`;
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  const reset = () => {
    setIdx(0);
    setSorted([]);
    setFeedback("¿Qué cubre el cuerpo de este animal: pelo, plumas o escamas?");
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

      <div className="discovery-trays discovery-trays--three">
        {GROUPS.map((g) => {
          const items = sorted.filter((a) => a.covering === g.id);
          return (
            <button
              key={g.id}
              type="button"
              className="discovery-tray-btn"
              style={{ backgroundColor: g.tint }}
              disabled={done}
              onClick={() => choose(g.id)}
            >
              <span className="discovery-tray-emoji" aria-hidden="true">
                {g.emoji}
              </span>
              <strong>{g.label}</strong>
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
          <h3>¡Pequeño zoólogo!</h3>
          <p>Clasificaste mamíferos, aves y reptiles o peces con mucha calma.</p>
          <button type="button" className="btn-primary" onClick={reset}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Clasificar otra vez
          </button>
        </div>
      )}
    </div>
  );
}
