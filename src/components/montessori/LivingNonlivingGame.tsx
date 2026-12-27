import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  getLivingNonlivingLevel,
  isCorrectProgressiveLivingChoice,
  LIVING_NONLIVING_LEVELS,
  type LivingCategory,
  type ProgressiveLivingItem,
} from "../../montessori/progressive-levels-data";

const INITIAL_HINT = "Los seres vivos crecen y respiran. ¿En qué bandeja va esta tarjeta?";

export function LivingNonlivingGame() {
  const [levelIndex, setLevelIndex] = useState(0);
  const [index, setIndex] = useState(0);
  const [sorted, setSorted] = useState<readonly ProgressiveLivingItem[]>([]);
  const [hint, setHint] = useState(INITIAL_HINT);

  const level = getLivingNonlivingLevel(levelIndex);
  const current = level.items[index] ?? null;
  const done = sorted.length >= level.items.length;

  const switchLevel = (nextIndex: number) => {
    setLevelIndex(nextIndex);
    setIndex(0);
    setSorted([]);
    setHint(INITIAL_HINT);
  };

  const choose = (category: LivingCategory) => {
    if (!current || done) return;
    if (isCorrectProgressiveLivingChoice(current, category)) {
      const msg = `¡Muy bien! ${current.note}`;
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
    setHint(INITIAL_HINT);
  };

  return (
    <div className="discovery-game">
      <div className="level-pills" role="group" aria-label="Nivel de ser vivo o no vivo">
        {LIVING_NONLIVING_LEVELS.map((lvl) => (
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
            Tarjeta {index + 1} de {level.items.length}
          </span>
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
