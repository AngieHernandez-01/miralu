import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle, SpeakerHigh } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  buildNumberRodSegments,
  getNumberRodByLength,
  isMatchingRod,
  MATH_LEVELS,
  NUMBER_ROD_ROUNDS,
  type MathLevel,
} from "../../montessori/montessori-math-pack";

const LEVEL_LABELS: Record<MathLevel, string> = {
  facil: "Fácil (1–4)",
  medio: "Medio (1–7)",
  avanzado: "Avanzado (1–10)",
};

function RodVisual({ length }: { length: number }) {
  const segments = buildNumberRodSegments(length);
  return (
    <span
      aria-hidden="true"
      style={{
        display: "inline-flex",
        alignItems: "center",
        height: "24px",
        borderRadius: "8px",
        overflow: "hidden",
        border: "1.5px solid rgba(36, 79, 68, 0.22)",
        background: "#FFFDF9",
      }}
    >
      {segments.map((color, idx) => (
        <span
          key={`${length}-${idx}`}
          style={{
            width: "22px",
            height: "100%",
            backgroundColor: color === "red" ? "#C95D4B" : "#4A7FA7",
            borderRight:
              idx < segments.length - 1 ? "1px solid rgba(255, 253, 249, 0.55)" : "none",
          }}
        />
      ))}
    </span>
  );
}

export function NumberRodsGame() {
  const [level, setLevel] = useState<MathLevel>("facil");
  const [idx, setIdx] = useState(0);
  const [feedback, setFeedback] = useState(
    "Cuenta los bloques rojos y azules y elige la barra del número indicado.",
  );

  const rounds = NUMBER_ROD_ROUNDS[level];
  const round = rounds[idx] ?? null;
  const done = idx >= rounds.length;
  const targetRod = round ? getNumberRodByLength(round.targetLength) : undefined;

  const selectLevel = (nextLevel: MathLevel) => {
    setLevel(nextLevel);
    setIdx(0);
    setFeedback("Cuenta los bloques rojos y azules y elige la barra del número indicado.");
  };

  const choose = (chosenLength: number) => {
    if (!round || !targetRod) return;
    if (isMatchingRod(round.targetLength, chosenLength)) {
      const msg = `¡Muy bien! Esta barra tiene ${targetRod.length} bloques: ${targetRod.word.toLowerCase()}.`;
      setFeedback(msg);
      speakCalmSpanish(msg);
      setIdx((current) => current + 1);
    } else {
      const msg = `Esa barra tiene ${chosenLength}. Busquemos despacito la barra de ${targetRod.length}.`;
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  const reset = () => {
    setIdx(0);
    setFeedback("Cuenta los bloques rojos y azules y elige la barra del número indicado.");
  };

  return (
    <div className="discovery-game">
      <div className="level-pills" role="group" aria-label="Nivel de dificultad">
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

      {done || !round || !targetRod ? (
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Excelente trabajo con las barras!</h3>
          <p>Contaste cada tramo rojo y azul con calma y precisión.</p>
          <button type="button" className="btn-primary" onClick={reset}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Jugar otra vez
          </button>
        </div>
      ) : (
        <>
          <div className="discovery-prompt-card">
            <span className="discovery-bowl-tag">
              Barra {idx + 1} de {rounds.length}
            </span>
            <strong>
              Encuentra la barra del número {targetRod.length} ({targetRod.word})
            </strong>
            <button
              type="button"
              className="btn-secondary btn-sm"
              onClick={() =>
                speakCalmSpanish(
                  `Encuentra la barra del número ${targetRod.length}, ${targetRod.word}.`,
                )
              }
            >
              <SpeakerHigh size={16} weight="duotone" aria-hidden="true" />
              Escuchar número
            </button>
            <p className="discovery-feedback" role="status" aria-live="polite">
              {feedback}
            </p>
          </div>

          <div className="discovery-trays discovery-trays--three">
            {round.options.map((rodLength) => (
              <button
                key={rodLength}
                type="button"
                className="discovery-sound-card"
                aria-label={`Barra de ${rodLength} bloques`}
                onClick={() => choose(rodLength)}
              >
                <RodVisual length={rodLength} />
                <small>Toca para elegir</small>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
