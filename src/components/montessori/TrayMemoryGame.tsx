import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle, EyeClosed } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import { TRAY_MEMORY_ROUNDS } from "../../montessori/montessori-curriculum-plus";

export function TrayMemoryGame() {
  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState<"observe" | "guess">("observe");
  const [feedback, setFeedback] = useState(
    "Mira con calma todos los objetos de la bandeja. Cuando estés listo, toca «Cubrir bandeja».",
  );

  const round = TRAY_MEMORY_ROUNDS[idx] ?? null;
  const done = idx >= TRAY_MEMORY_ROUNDS.length;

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

  const reset = () => {
    setIdx(0);
    setPhase("observe");
    setFeedback("Mira con calma todos los objetos de la bandeja. Cuando estés listo, toca «Cubrir bandeja».");
  };

  if (done || !round) {
    return (
      <div className="discovery-game">
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Memoria brillante!</h3>
          <p>Recordaste cada objeto de la bandeja Montessori.</p>
          <button type="button" className="btn-primary" onClick={reset}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Jugar de nuevo
          </button>
        </div>
      </div>
    );
  }

  const visibleItems =
    phase === "observe" ? round.items : round.items.filter((i) => i.id !== round.missingId);

  return (
    <div className="discovery-game">
      <div className="discovery-prompt-card">
        <span className="discovery-bowl-tag">
          Bandeja {idx + 1} de {TRAY_MEMORY_ROUNDS.length}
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
    </div>
  );
}
