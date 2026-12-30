import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle, SpeakerHigh } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  BATCH2_EARTH_SPHERES,
  EARTH_TREASURES_LEVELS,
  getEarthTreasuresLevel,
  isCorrectProgressiveEarthSphere,
  type Batch2EarthSphereId,
  type ProgressiveEarthTreasure,
} from "../../montessori/progressive-levels-batch2";

export function EarthTreasuresGame() {
  const [levelIdx, setLevelIdx] = useState(0);
  const [idx, setIdx] = useState(0);
  const [placed, setPlaced] = useState<Record<Batch2EarthSphereId, ProgressiveEarthTreasure[]>>({
    rocks: [],
    water: [],
    air: [],
    life: [],
  });
  const [feedback, setFeedback] = useState("Elige a qué tesoro de nuestro planeta pertenece cada tarjeta.");

  const level = getEarthTreasuresLevel(levelIdx);
  const current = level.items[idx] ?? null;
  const done = idx >= level.items.length;

  const resetForLevel = (nextIdx: number) => {
    setLevelIdx(nextIdx);
    setIdx(0);
    setPlaced({ rocks: [], water: [], air: [], life: [] });
    setFeedback("Elige a qué tesoro de nuestro planeta pertenece cada tarjeta.");
  };

  const choose = (sphereId: Batch2EarthSphereId) => {
    if (!current) return;
    if (isCorrectProgressiveEarthSphere(current, sphereId)) {
      setPlaced((prev) => ({ ...prev, [sphereId]: [...prev[sphereId], current] }));
      setFeedback(current.fact);
      speakCalmSpanish(current.fact);
      setIdx((i) => i + 1);
    } else {
      const msg = `Observa con calma: ¿en qué parte de la Tierra encontramos ${current.label.toLowerCase()}?`;
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  return (
    <div className="discovery-game">
      <div className="level-pills" role="group" aria-label="Nivel de Tesoros de la Tierra">
        {EARTH_TREASURES_LEVELS.map((lvl) => (
          <button
            key={lvl.id}
            type="button"
            className={`level-pill${levelIdx === lvl.index ? " level-pill--active" : ""}`}
            aria-pressed={levelIdx === lvl.index}
            onClick={() => resetForLevel(lvl.index)}
          >
            {lvl.label}
          </button>
        ))}
      </div>

      {done || !current ? (
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Exploraste todos los tesoros de la Tierra!</h3>
          <p>Rocas, aguas, cielo y bosques trabajan juntos en nuestro planeta.</p>
          <button type="button" className="btn-primary" onClick={() => resetForLevel(levelIdx)}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Explorar otra vez
          </button>
        </div>
      ) : (
        <>
          <div className="discovery-prompt-card">
            <span className="discovery-bowl-tag">
              Tesoro {idx + 1} de {level.items.length}
            </span>
            <span className="discovery-active-emoji" aria-hidden="true">
              {current.emoji}
            </span>
            <strong>{current.label}</strong>
            <button
              type="button"
              className="btn-secondary btn-sm"
              onClick={() => speakCalmSpanish(`${current.label}. ¿A qué esfera de la Tierra pertenece?`)}
            >
              <SpeakerHigh size={16} weight="duotone" aria-hidden="true" />
              Escuchar tesoro
            </button>
            <p className="discovery-feedback" role="status" aria-live="polite">
              {feedback}
            </p>
          </div>

          <div className="discovery-trays discovery-trays--two">
            {BATCH2_EARTH_SPHERES.map((sphere) => (
              <button
                key={sphere.id}
                type="button"
                className="discovery-sound-card"
                style={{ backgroundColor: sphere.tint }}
                onClick={() => choose(sphere.id)}
              >
                <span className="discovery-tray-emoji" aria-hidden="true">
                  {sphere.emoji}
                </span>
                <strong>{sphere.label}</strong>
                {placed[sphere.id].length > 0 && (
                  <div className="discovery-tray-pills">
                    {placed[sphere.id].map((item) => (
                      <span key={item.id} className="discovery-token">
                        <span aria-hidden="true">{item.emoji}</span>
                        <small>{item.label}</small>
                      </span>
                    ))}
                  </div>
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
