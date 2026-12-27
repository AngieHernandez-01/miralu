import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle, SpeakerHigh } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  APPLE_ADDITION_ROUNDS,
  isCorrectAppleSum,
  MATH_LEVELS,
  sumAppleBaskets,
  type MathLevel,
} from "../../montessori/montessori-math-pack";

const LEVEL_LABELS: Record<MathLevel, string> = {
  facil: "Fácil (hasta 5)",
  medio: "Medio (hasta 8)",
  avanzado: "Avanzado (hasta 12)",
};

function AppleBasket({ count, label }: { count: number; label: string }) {
  return (
    <div
      className="discovery-token"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "6px",
        padding: "12px 16px",
        minWidth: "128px",
      }}
      aria-label={`${label}: ${count} ${count === 1 ? "manzana" : "manzanas"}`}
    >
      <span style={{ fontSize: "1.5rem", letterSpacing: "2px", lineHeight: 1.4 }} aria-hidden="true">
        {Array.from({ length: count }, () => "🍎").join("")}
      </span>
      <strong>
        {count} {count === 1 ? "manzana" : "manzanas"}
      </strong>
    </div>
  );
}

export function AppleAdditionGame() {
  const [level, setLevel] = useState<MathLevel>("facil");
  const [idx, setIdx] = useState(0);
  const [feedback, setFeedback] = useState(
    "Cuenta las manzanas de las dos canastas y elige cuántas hay en total.",
  );

  const rounds = APPLE_ADDITION_ROUNDS[level];
  const round = rounds[idx] ?? null;
  const done = idx >= rounds.length;

  const selectLevel = (nextLevel: MathLevel) => {
    setLevel(nextLevel);
    setIdx(0);
    setFeedback("Cuenta las manzanas de las dos canastas y elige cuántas hay en total.");
  };

  const choose = (answer: number) => {
    if (!round) return;
    if (isCorrectAppleSum(round.id, answer)) {
      const total = sumAppleBaskets(round.left, round.right);
      const msg = `¡Muy bien! ${round.left} más ${round.right} son ${total} manzanas.`;
      setFeedback(msg);
      speakCalmSpanish(msg);
      setIdx((current) => current + 1);
    } else {
      const msg = `Contemos despacio todas las manzanas juntas: ${round.left} y ${round.right}.`;
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  const reset = () => {
    setIdx(0);
    setFeedback("Cuenta las manzanas de las dos canastas y elige cuántas hay en total.");
  };

  return (
    <div className="discovery-game">
      <div className="level-pills" role="group" aria-label="Nivel de sumas con manzanas">
        {MATH_LEVELS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`level-pill${level === item.id ? " level-pill--active" : ""}`}
            onClick={() => selectLevel(item.id)}
          >
            {LEVEL_LABELS[item.id]}
          </button>
        ))}
      </div>

      {done || !round ? (
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Todas las canastas sumadas!</h3>
          <p>Contaste cada manzana con calma y atención.</p>
          <button type="button" className="btn-primary" onClick={reset}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Sumar otra vez
          </button>
        </div>
      ) : (
        <>
          <div className="discovery-prompt-card">
            <span className="discovery-bowl-tag">
              Suma {idx + 1} de {rounds.length}
            </span>
            <strong>
              ¿Cuántas manzanas hay si juntamos {round.left} + {round.right}?
            </strong>

            <div
              className="discovery-tray-pills"
              style={{ alignItems: "center", justifyContent: "center", gap: "12px" }}
            >
              <AppleBasket count={round.left} label="Primera canasta" />
              <span style={{ fontSize: "1.6rem", fontWeight: 700 }} aria-hidden="true">
                +
              </span>
              <AppleBasket count={round.right} label="Segunda canasta" />
            </div>

            <button
              type="button"
              className="btn-secondary btn-sm"
              onClick={() =>
                speakCalmSpanish(
                  `¿Cuántas manzanas hay en total si juntamos ${round.left} más ${round.right}?`,
                )
              }
            >
              <SpeakerHigh size={16} weight="duotone" aria-hidden="true" />
              Escuchar suma
            </button>

            <p className="discovery-feedback" role="status" aria-live="polite">
              {feedback}
            </p>
          </div>

          <div className="discovery-trays discovery-trays--three">
            {round.options.map((option) => (
              <button
                key={option}
                type="button"
                className="discovery-sound-card"
                aria-label={`${option} manzanas`}
                onClick={() => choose(option)}
              >
                <span className="discovery-tray-emoji" aria-hidden="true">
                  🧺
                </span>
                <strong>{option}</strong>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
