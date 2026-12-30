import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle, SpeakerHigh } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  isCorrectTransportPath,
  TRANSPORT_PATH_LEVELS,
  TRANSPORT_PATH_OPTIONS,
  type PathKindId,
} from "../../montessori/montessori-music-nature-pack";

export function TransportPathsGame() {
  const [levelIdx, setLevelIdx] = useState(0);
  const [idx, setIdx] = useState(0);
  const [feedback, setFeedback] = useState("Observa el transporte y elige por qué camino viaja.");

  const level = TRANSPORT_PATH_LEVELS[levelIdx] ?? TRANSPORT_PATH_LEVELS[0];
  const current = level.items[idx] ?? null;
  const done = idx >= level.items.length;

  const switchLevel = (nextIdx: number) => {
    setLevelIdx(nextIdx);
    setIdx(0);
    setFeedback("Observa el transporte y elige por qué camino viaja.");
  };

  const choose = (pathId: PathKindId) => {
    if (!current) return;
    if (isCorrectTransportPath(current, pathId)) {
      setFeedback(current.fact);
      speakCalmSpanish(current.fact);
      setIdx((i) => i + 1);
    } else {
      const msg = `Observa con calma: ¿por dónde se mueve ${current.vehicleLabel.toLowerCase()}?`;
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  return (
    <div className="discovery-game">
      <div className="level-pills" role="group" aria-label="Nivel de Caminos y transportes">
        {TRANSPORT_PATH_LEVELS.map((lvl) => (
          <button
            key={lvl.id}
            type="button"
            className={`level-pill${levelIdx === lvl.index ? " level-pill--active" : ""}`}
            aria-pressed={levelIdx === lvl.index}
            onClick={() => switchLevel(lvl.index)}
          >
            {lvl.label}
          </button>
        ))}
      </div>

      {done || !current ? (
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Buen viaje por cada camino!</h3>
          <p>Ubicaste cada transporte en su ruta natural con mucha calma.</p>
          <button type="button" className="btn-primary" onClick={() => switchLevel(levelIdx)}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Viajar otra vez
          </button>
        </div>
      ) : (
        <>
          <div className="discovery-prompt-card">
            <span className="discovery-bowl-tag">
              Transporte {idx + 1} de {level.items.length}
            </span>
            <span className="discovery-active-emoji" aria-hidden="true">
              {current.vehicleEmoji}
            </span>
            <strong>¿Por dónde viaja: {current.vehicleLabel}?</strong>
            <button
              type="button"
              className="btn-secondary btn-sm"
              onClick={() => speakCalmSpanish(`¿Por dónde viaja ${current.vehicleLabel}?`)}
            >
              <SpeakerHigh size={16} weight="duotone" aria-hidden="true" />
              Escuchar pregunta
            </button>
            <p className="discovery-feedback" role="status" aria-live="polite">
              {feedback}
            </p>
          </div>

          <div className="discovery-trays discovery-trays--three">
            {current.optionIds.map((pathId) => {
              const opt = TRANSPORT_PATH_OPTIONS.find((o) => o.id === pathId);
              if (!opt) return null;
              return (
                <button
                  key={pathId}
                  type="button"
                  className="discovery-sound-card"
                  onClick={() => choose(pathId)}
                >
                  <span className="discovery-tray-emoji" aria-hidden="true">
                    {opt.emoji}
                  </span>
                  <strong>{opt.label}</strong>
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
