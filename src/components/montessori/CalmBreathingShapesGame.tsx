import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle, SpeakerHigh } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import { BREATHING_SHAPES } from "../../montessori/montessori-music-nature-pack";

export function CalmBreathingShapesGame() {
  const [shapeIdx, setShapeIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);

  const shape = BREATHING_SHAPES[shapeIdx] ?? BREATHING_SHAPES[0];
  const done = stepIdx >= shape.steps.length;
  const currentStep = shape.steps[stepIdx] ?? "";

  const selectShape = (nextIdx: number) => {
    setShapeIdx(nextIdx);
    setStepIdx(0);
  };

  const advance = () => {
    const next = stepIdx + 1;
    setStepIdx(next);
    if (next < shape.steps.length) {
      speakCalmSpanish(shape.steps[next]);
    } else {
      speakCalmSpanish("Muy bien. Tu cuerpo se siente tranquilo y descansado.");
    }
  };

  return (
    <div className="discovery-game">
      <div className="level-pills" role="group" aria-label="Elegir forma para respirar">
        {BREATHING_SHAPES.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            className={`level-pill${shapeIdx === idx ? " level-pill--active" : ""}`}
            aria-pressed={shapeIdx === idx}
            onClick={() => selectShape(idx)}
          >
            {s.label}
          </button>
        ))}
      </div>

      {done ? (
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Respiración completa en calma!</h3>
          <p>Puedes volver a trazar tu figura siempre que quieras sentir paz.</p>
          <button type="button" className="btn-primary" onClick={() => setStepIdx(0)}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Respirar otra vez
          </button>
        </div>
      ) : (
        <div className="discovery-prompt-card">
          <span className="discovery-bowl-tag">
            Paso {stepIdx + 1} de {shape.steps.length} · {shape.subtitle}
          </span>
          <svg
            width="160"
            height="140"
            viewBox="0 0 160 140"
            role="img"
            aria-label={shape.label}
            style={{ display: "block", margin: "0.4rem auto" }}
          >
            {shape.id === "triangle" && (
              <polygon
                points="80,16 142,122 18,122"
                fill="#E5EFEA"
                stroke="#244F44"
                strokeWidth="4"
                strokeLinejoin="round"
              />
            )}
            {shape.id === "square" && (
              <rect
                x="26"
                y="18"
                width="108"
                height="104"
                rx="14"
                fill="#E7F1F6"
                stroke="#4F7D96"
                strokeWidth="4"
              />
            )}
            {shape.id === "star" && (
              <polygon
                points="80,12 97,52 140,56 107,84 117,126 80,104 43,126 53,84 20,56 63,52"
                fill="#FCF2DA"
                stroke="#C89B3C"
                strokeWidth="4"
                strokeLinejoin="round"
              />
            )}
          </svg>
          <strong>{currentStep}</strong>
          <div style={{ display: "flex", gap: "0.6rem", justifyContent: "center", flexWrap: "wrap", marginTop: "0.5rem" }}>
            <button
              type="button"
              className="btn-secondary btn-sm"
              onClick={() => speakCalmSpanish(currentStep)}
            >
              <SpeakerHigh size={16} weight="duotone" aria-hidden="true" />
              Escuchar guía
            </button>
            <button type="button" className="btn-primary" onClick={advance}>
              Siguiente respiración
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
