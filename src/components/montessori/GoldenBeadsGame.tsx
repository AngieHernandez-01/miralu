import { useState } from "react";
import {
  ArrowCounterClockwise,
  CheckCircle,
  Minus,
  Plus,
  SpeakerHigh,
} from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  composeTensAndUnits,
  decomposeTensAndUnits,
  GOLDEN_BEAD_CHALLENGES,
  isMatchingGoldenBeads,
  MATH_LEVELS,
  type MathLevel,
} from "../../montessori/montessori-math-pack";

function GoldenTenBar() {
  return (
    <span
      aria-hidden="true"
      style={{
        display: "inline-flex",
        flexDirection: "column",
        gap: "2px",
        padding: "4px",
        borderRadius: "999px",
        background: "#FCF2DA",
        border: "1.5px solid #D9A74A",
      }}
    >
      {Array.from({ length: 10 }, (_, idx) => (
        <span
          key={idx}
          style={{
            width: "10px",
            height: "10px",
            borderRadius: "50%",
            background: "radial-gradient(circle at 35% 35%, #FCE6A6, #D99B29)",
            border: "1px solid #B57D1B",
          }}
        />
      ))}
    </span>
  );
}

function GoldenUnitBead() {
  return (
    <span
      aria-hidden="true"
      style={{
        display: "inline-block",
        width: "18px",
        height: "18px",
        borderRadius: "50%",
        background: "radial-gradient(circle at 35% 35%, #FCE6A6, #D99B29)",
        border: "1.5px solid #B57D1B",
      }}
    />
  );
}

export function GoldenBeadsGame() {
  const [level, setLevel] = useState<MathLevel>("facil");
  const [idx, setIdx] = useState(0);
  const [tens, setTens] = useState(0);
  const [units, setUnits] = useState(0);
  const [feedback, setFeedback] = useState(
    "Arma el número juntando barras doradas de diez y perlas sueltas.",
  );

  const challenges = GOLDEN_BEAD_CHALLENGES[level];
  const challenge = challenges[idx] ?? null;
  const done = idx >= challenges.length;
  const currentTotal = composeTensAndUnits(tens, units);

  const selectLevel = (nextLevel: MathLevel) => {
    setLevel(nextLevel);
    setIdx(0);
    setTens(0);
    setUnits(0);
    setFeedback("Arma el número juntando barras doradas de diez y perlas sueltas.");
  };

  const reset = () => {
    setIdx(0);
    setTens(0);
    setUnits(0);
    setFeedback("Arma el número juntando barras doradas de diez y perlas sueltas.");
  };

  const checkAnswer = () => {
    if (!challenge) return;
    if (isMatchingGoldenBeads(challenge.target, tens, units)) {
      const msg = `¡Sí! ${tens} ${tens === 1 ? "decena" : "decenas"} y ${units} ${
        units === 1 ? "unidad" : "unidades"
      } forman ${challenge.target}.`;
      setFeedback(msg);
      speakCalmSpanish(msg);
      setTens(0);
      setUnits(0);
      setIdx((current) => current + 1);
    } else {
      const expected = decomposeTensAndUnits(challenge.target);
      const msg = `Ahora tienes ${currentTotal}. Intenta con ${expected.tens} ${
        expected.tens === 1 ? "barra de diez" : "barras de diez"
      } y ${expected.units} ${expected.units === 1 ? "perla suelta" : "perlas sueltas"}.`;
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  return (
    <div className="discovery-game">
      <div className="level-pills" role="group" aria-label="Nivel de perlas doradas">
        {MATH_LEVELS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`level-pill${level === item.id ? " level-pill--active" : ""}`}
            onClick={() => selectLevel(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {done || !challenge ? (
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Perlas doradas completas!</h3>
          <p>Formaste decenas y unidades con mucha tranquilidad.</p>
          <button type="button" className="btn-primary" onClick={reset}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Practicar otra vez
          </button>
        </div>
      ) : (
        <>
          <div className="discovery-prompt-card">
            <span className="discovery-bowl-tag">
              Número {idx + 1} de {challenges.length} · Tienes {currentTotal}
            </span>
            <strong>
              Forma el número {challenge.target} ({challenge.word})
            </strong>
            <button
              type="button"
              className="btn-secondary btn-sm"
              onClick={() =>
                speakCalmSpanish(`Forma el número ${challenge.target}, ${challenge.word}. ${challenge.hint}`)
              }
            >
              <SpeakerHigh size={16} weight="duotone" aria-hidden="true" />
              Escuchar pista
            </button>

            <div
              className="discovery-tray-pills"
              style={{ alignItems: "flex-end", minHeight: "136px", justifyContent: "center" }}
              aria-label={`Mesa de perlas: ${tens} decenas y ${units} unidades`}
            >
              {tens === 0 && units === 0 ? (
                <span className="discovery-token">Tu tapete está listo para las perlas doradas</span>
              ) : (
                <>
                  {Array.from({ length: tens }, (_, i) => (
                    <GoldenTenBar key={`ten-${i}`} />
                  ))}
                  {units > 0 && (
                    <span
                      style={{
                        display: "inline-flex",
                        flexWrap: "wrap",
                        gap: "6px",
                        maxWidth: "110px",
                        padding: "8px",
                        borderRadius: "14px",
                        background: "#FFFDF9",
                        border: "1px dashed rgba(181, 125, 27, 0.45)",
                      }}
                    >
                      {Array.from({ length: units }, (_, i) => (
                        <GoldenUnitBead key={`unit-${i}`} />
                      ))}
                    </span>
                  )}
                </>
              )}
            </div>

            <p className="discovery-feedback" role="status" aria-live="polite">
              {feedback}
            </p>
          </div>

          <div className="discovery-trays discovery-trays--two">
            <div className="discovery-sound-card">
              <strong>Decenas (barras de 10): {tens}</strong>
              <div style={{ display: "flex", gap: "10px", marginTop: "8px" }}>
                <button
                  type="button"
                  className="btn-secondary btn-sm"
                  aria-label="Quitar una decena"
                  disabled={tens === 0}
                  onClick={() => setTens((prev) => Math.max(0, prev - 1))}
                >
                  <Minus size={16} weight="duotone" aria-hidden="true" />
                  Quitar 10
                </button>
                <button
                  type="button"
                  className="btn-primary btn-sm"
                  aria-label="Agregar una decena"
                  disabled={tens >= 9}
                  onClick={() => setTens((prev) => Math.min(9, prev + 1))}
                >
                  <Plus size={16} weight="duotone" aria-hidden="true" />
                  Agregar 10
                </button>
              </div>
            </div>

            <div className="discovery-sound-card">
              <strong>Unidades (perlas de 1): {units}</strong>
              <div style={{ display: "flex", gap: "10px", marginTop: "8px" }}>
                <button
                  type="button"
                  className="btn-secondary btn-sm"
                  aria-label="Quitar una unidad"
                  disabled={units === 0}
                  onClick={() => setUnits((prev) => Math.max(0, prev - 1))}
                >
                  <Minus size={16} weight="duotone" aria-hidden="true" />
                  Quitar 1
                </button>
                <button
                  type="button"
                  className="btn-primary btn-sm"
                  aria-label="Agregar una unidad"
                  disabled={units >= 9}
                  onClick={() => setUnits((prev) => Math.min(9, prev + 1))}
                >
                  <Plus size={16} weight="duotone" aria-hidden="true" />
                  Agregar 1
                </button>
              </div>
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "center" }}>
            <button type="button" className="btn-primary" onClick={checkAnswer}>
              <CheckCircle size={18} weight="duotone" aria-hidden="true" />
              Comprobar número
            </button>
          </div>
        </>
      )}
    </div>
  );
}
