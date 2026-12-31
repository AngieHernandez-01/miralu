import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import { SHADOW_MATCH_LEVELS } from "../../montessori/montessori-curriculum-plus";

export function ShadowMatchGame() {
  const [levelIndex, setLevelIndex] = useState(0);
  const [idx, setIdx] = useState(0);
  const [feedback, setFeedback] = useState("Observa la sombra y encuentra la figura que tiene la misma forma.");

  const level = SHADOW_MATCH_LEVELS[levelIndex] ?? SHADOW_MATCH_LEVELS[0];
  const target = level.items[idx] ?? null;
  const done = idx >= level.items.length;

  const switchLevel = (nextLevel: number) => {
    setLevelIndex(nextLevel);
    setIdx(0);
    setFeedback("Observa la sombra y encuentra la figura que tiene la misma forma.");
  };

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

  const reset = () => switchLevel(levelIndex);

  return (
    <div className="discovery-game">
      <div className="level-pills" role="group" aria-label="Elegir nivel de sombras">
        {SHADOW_MATCH_LEVELS.map((lvl) => (
          <button
            key={lvl.index}
            type="button"
            className={`level-pill${levelIndex === lvl.index ? " level-pill--active" : ""}`}
            aria-pressed={levelIndex === lvl.index}
            onClick={() => switchLevel(lvl.index)}
          >
            {lvl.title}
          </button>
        ))}
      </div>

      {done || !target ? (
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Ojo de explorador!</h3>
          <p>Reconociste todas las sombras y siluetas de este nivel.</p>
          <div className="discovery-choice-row">
            <button type="button" className="btn-secondary" onClick={reset}>
              <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
              Jugar otra vez
            </button>
            {levelIndex < SHADOW_MATCH_LEVELS.length - 1 && (
              <button type="button" className="btn-primary" onClick={() => switchLevel(levelIndex + 1)}>
                Siguiente nivel
              </button>
            )}
          </div>
        </div>
      ) : (
        <>
          <div className="discovery-prompt-card">
            <span className="discovery-bowl-tag">
              Silueta {idx + 1} de {level.items.length}
            </span>
            <span className="shadow-silhouette" aria-label="Sombra misteriosa">
              {target.emoji}
            </span>
            <p className="discovery-feedback" role="status" aria-live="polite">
              {feedback}
            </p>
          </div>

          <div className="discovery-sound-grid">
            {level.items.map((item) => (
              <button
                key={item.id}
                type="button"
                className="discovery-sound-card"
                aria-label={item.label}
                onClick={() => pick(item.id, item.label)}
              >
                <span className="discovery-tray-emoji" aria-hidden="true">
                  {item.emoji}
                </span>
                {!level.hideLabels && <strong>{item.label}</strong>}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
