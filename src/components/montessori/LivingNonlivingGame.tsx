import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  isCorrectLivingChoice,
  LIVING_NONLIVING_ITEMS,
  type LivingSortItem,
} from "../../montessori/montessori-discovery";

export function LivingNonlivingGame() {
  const [index, setIndex] = useState(0);
  const [sorted, setSorted] = useState<readonly LivingSortItem[]>([]);
  const [hint, setHint] = useState(
    "Los seres vivos crecen y respiran. ¿En qué bandeja va esta tarjeta?",
  );

  const current = LIVING_NONLIVING_ITEMS[index] ?? null;
  const done = sorted.length >= LIVING_NONLIVING_ITEMS.length;

  const choose = (category: "living" | "nonliving") => {
    if (!current || done) return;
    if (isCorrectLivingChoice(current.id, category)) {
      const msg =
        category === "living"
          ? `¡Muy bien! ${current.label} es un ser vivo porque crece y necesita cuidado.`
          : `¡Exacto! ${current.label} es un objeto no vivo.`;
      setSorted((prev) => [...prev, current]);
      setIndex((i) => i + 1);
      setHint(msg);
      speakCalmSpanish(msg);
    } else {
      const msg = `Observa con calma: ¿${current.label.toLowerCase()} crece o respira?`;
      setHint(msg);
      speakCalmSpanish(msg);
    }
  };

  const reset = () => {
    setIndex(0);
    setSorted([]);
    setHint("Los seres vivos crecen y respiran. ¿En qué bandeja va esta tarjeta?");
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

      <div className="discovery-trays discovery-trays--two">
        <button
          type="button"
          className="discovery-tray-btn"
          style={{ backgroundColor: "#EAF3EC" }}
          disabled={done}
          onClick={() => choose("living")}
        >
          <span className="discovery-tray-emoji" aria-hidden="true">
            🌱
          </span>
          <strong>Ser vivo</strong>
          <small>Crece y respira</small>
          <div className="discovery-tray-pills">
            {sorted
              .filter((i) => i.category === "living")
              .map((item) => (
                <span key={item.id} className="discovery-mini-chip">
                  {item.emoji}
                </span>
              ))}
          </div>
        </button>

        <button
          type="button"
          className="discovery-tray-btn"
          style={{ backgroundColor: "#F6EFE2" }}
          disabled={done}
          onClick={() => choose("nonliving")}
        >
          <span className="discovery-tray-emoji" aria-hidden="true">
            🪨
          </span>
          <strong>No vivo</strong>
          <small>Objeto o elemento</small>
          <div className="discovery-tray-pills">
            {sorted
              .filter((i) => i.category === "nonliving")
              .map((item) => (
                <span key={item.id} className="discovery-mini-chip">
                  {item.emoji}
                </span>
              ))}
          </div>
        </button>
      </div>

      {done && (
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Excelente observación!</h3>
          <p>Separaste todos los seres vivos y los objetos con calma.</p>
          <button type="button" className="btn-primary" onClick={reset}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Jugar otra vez
          </button>
        </div>
      )}
    </div>
  );
}
