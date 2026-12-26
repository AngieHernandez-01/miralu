import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import { ODD_ONE_LEVELS } from "../../montessori/montessori-curriculum-plus";

export function OddOneOutGame() {
  const [levelIndex, setLevelIndex] = useState(0);
  const [idx, setIdx] = useState(0);
  const [feedback, setFeedback] = useState("Observa las cuatro tarjetas y toca la que pertenece a otro grupo.");

  const level = ODD_ONE_LEVELS[levelIndex] ?? ODD_ONE_LEVELS[0];
  const round = level.rounds[idx] ?? null;
  const done = idx >= level.rounds.length;

  const switchLevel = (nextLevel: number) => {
    setLevelIndex(nextLevel);
    setIdx(0);
    setFeedback("Observa las cuatro tarjetas y toca la que pertenece a otro grupo.");
  };

  const choose = (itemId: string, label: string) => {
    if (!round) return;
    if (itemId === round.oddId) {
      const msg = `¡Muy bien! ${round.reason}`;
      setFeedback(msg);
      speakCalmSpanish(msg);
      setIdx((i) => i + 1);
    } else {
      const msg = `${label} sí pertenece al grupo. Busca cuál es diferente.`;
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  const reset = () => switchLevel(levelIndex);

  return (
    <div className="discovery-game">
      <div className="level-pills" role="group" aria-label="Elegir nivel de lógica">
        {ODD_ONE_LEVELS.map((lvl) => (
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
          <h3>¡Qué gran mente lógica!</h3>
          <p>Encontraste el atributo diferente en cada grupo.</p>
          <div className="discovery-choice-row">
            <button type="button" className="btn-secondary" onClick={reset}>
              <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
              Jugar otra vez
            </button>
            {levelIndex < ODD_ONE_LEVELS.length - 1 && (
              <button type="button" className="btn-primary" onClick={() => switchLevel(levelIndex + 1)}>
                Siguiente nivel
              </button>
            )}
          </div>
        </div>
      ) : (
        <>
          <div className="discovery-prompt-card">
            <p className="three-period-prompt-text">
              {level.hidePromptHint
                ? "Observa los cuatro objetos. ¿Cuál no pertenece al mismo grupo?"
                : round.prompt}
            </p>
            <p className="discovery-feedback" role="status" aria-live="polite">
              {feedback}
            </p>
          </div>

          <div className="discovery-trays discovery-trays--two">
            {round.items.map((item) => (
              <button
                key={item.id}
                type="button"
                className="discovery-sound-card"
                onClick={() => choose(item.id, item.label)}
              >
                <span className="discovery-tray-emoji" aria-hidden="true">
                  {item.emoji}
                </span>
                <strong>{item.label}</strong>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
