import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle, EyeClosed } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import { TRAY_MEMORY_LEVELS } from "../../montessori/montessori-curriculum-plus";

export function TrayMemoryGame() {
  const [levelIndex, setLevelIndex] = useState(0);
  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState<"observe" | "guess">("observe");
  const [feedback, setFeedback] = useState(
    "Mira con calma todos los objetos de la bandeja. Cuando estés listo, toca «Cubrir bandeja».",
  );

  const level = TRAY_MEMORY_LEVELS[levelIndex] ?? TRAY_MEMORY_LEVELS[0];
  const round = level.rounds[idx] ?? null;
  const done = idx >= level.rounds.length;

  const switchLevel = (nextLevel: number) => {
    setLevelIndex(nextLevel);
    setIdx(0);
    setPhase("observe");
    setFeedback("Mira con calma todos los objetos de la bandeja. Cuando estés listo, toca «Cubrir bandeja».");
  };

  const startGuess = () => {
    setPhase("guess");
    const msg = "Un objeto se escondió. ¿Cuál falta en la bandeja?";
    setFeedback(msg);
    speakCalmSpanish(msg);
  };

  const guess = (itemId: string, label: string) => {
    if (!round) return;
    if (itemId === round.missingId) {
      const msg = `¡Excelente memoria! Faltaba ${label.toLowerCase()}.`;
      setFeedback(msg);
      speakCalmSpanish(msg);
      setIdx((i) => i + 1);
      setPhase("observe");
    } else {
      const msg = `${label} sigue en la bandeja. Recuerda cuál desapareció.`;
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  const reset = () => switchLevel(levelIndex);

  const visibleItems = round
    ? phase === "observe"
      ? round.items
      : round.items.filter((i) => i.id !== round.missingId)
    : [];

  return (
    <div className="discovery-game">
      <div className="level-pills" role="group" aria-label="Elegir nivel de memoria">
        {TRAY_MEMORY_LEVELS.map((lvl) => (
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

      {done || !round ? (
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Memoria brillante!</h3>
          <p>Recordaste cada objeto de la bandeja Montessori.</p>
          <div className="discovery-choice-row">
            <button type="button" className="btn-secondary" onClick={reset}>
              <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
              Jugar de nuevo
            </button>
            {levelIndex < TRAY_MEMORY_LEVELS.length - 1 && (
              <button type="button" className="btn-primary" onClick={() => switchLevel(levelIndex + 1)}>
                Siguiente nivel
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="discovery-prompt-card">
          <span className="discovery-bowl-tag">
            Bandeja {idx + 1} de {level.rounds.length}
          </span>
          <div className="discovery-tray-pills">
            {visibleItems.map((item) => (
              <span key={item.id} className="discovery-token">
                <span aria-hidden="true">{item.emoji}</span>
                <small>{item.label}</small>
              </span>
            ))}
          </div>
          <p className="discovery-feedback" role="status" aria-live="polite">
            {feedback}
          </p>

          {phase === "observe" ? (
            <button type="button" className="btn-primary btn-lg" onClick={startGuess}>
              <EyeClosed size={20} weight="duotone" aria-hidden="true" />
              Cubrir bandeja
            </button>
          ) : (
            <div className="discovery-choice-row">
              {round.items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="btn-secondary"
                  onClick={() => guess(item.id, item.label)}
                >
                  <span aria-hidden="true">{item.emoji}</span>
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
