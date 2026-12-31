import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle, SpeakerHigh } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  BATCH2_SEASONS_LIST,
  getSeasonsWheelLevel,
  isCorrectProgressiveSeasonChoice,
  SEASONS_WHEEL_LEVELS,
  type Batch2SeasonId,
  type ProgressiveSeasonElement,
} from "../../montessori/progressive-levels-batch2";

export function SeasonsWheelGame() {
  const [levelIdx, setLevelIdx] = useState(0);
  const [idx, setIdx] = useState(0);
  const [placed, setPlaced] = useState<Record<Batch2SeasonId, ProgressiveSeasonElement[]>>({
    spring: [],
    summer: [],
    autumn: [],
    winter: [],
  });
  const [feedback, setFeedback] = useState("Observa cada pista y elige a qué estación del año pertenece.");

  const level = getSeasonsWheelLevel(levelIdx);
  const current = level.items[idx] ?? null;
  const done = idx >= level.items.length;

  const resetForLevel = (nextIdx: number) => {
    setLevelIdx(nextIdx);
    setIdx(0);
    setPlaced({ spring: [], summer: [], autumn: [], winter: [] });
    setFeedback("Observa cada pista y elige a qué estación del año pertenece.");
  };

  const choose = (seasonId: Batch2SeasonId) => {
    if (!current) return;
    if (isCorrectProgressiveSeasonChoice(current, seasonId)) {
      setPlaced((prev) => ({ ...prev, [seasonId]: [...prev[seasonId], current] }));
      setFeedback(current.note);
      speakCalmSpanish(current.note);
      setIdx((i) => i + 1);
    } else {
      const msg = `Pista: ${current.clue}. Intenta en otra estación.`;
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  return (
    <div className="discovery-game">
      <div className="level-pills" role="group" aria-label="Nivel de Las cuatro estaciones">
        {SEASONS_WHEEL_LEVELS.map((lvl) => (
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
          <h3>¡Recorriste las cuatro estaciones!</h3>
          <p>Primavera, verano, otoño e invierno cambian con un ritmo tranquilo.</p>
          <button type="button" className="btn-primary" onClick={() => resetForLevel(levelIdx)}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Explorar otra vez
          </button>
        </div>
      ) : (
        <>
          <div className="discovery-prompt-card">
            <span className="discovery-bowl-tag">
              Tarjeta {idx + 1} de {level.items.length}
            </span>
            <span className="discovery-active-emoji" aria-hidden="true">
              {current.emoji}
            </span>
            <strong>{current.label}</strong>
            <small>{current.clue}</small>
            <button
              type="button"
              className="btn-secondary btn-sm"
              onClick={() => speakCalmSpanish(`${current.label}. ${current.clue}`)}
            >
              <SpeakerHigh size={16} weight="duotone" aria-hidden="true" />
              Escuchar pista
            </button>
            <p className="discovery-feedback" role="status" aria-live="polite">
              {feedback}
            </p>
          </div>

          <div className="discovery-trays discovery-trays--two">
            {BATCH2_SEASONS_LIST.map((season) => (
              <button
                key={season.id}
                type="button"
                className="discovery-sound-card"
                style={{ backgroundColor: season.tint }}
                onClick={() => choose(season.id)}
              >
                <span className="discovery-tray-emoji" aria-hidden="true">
                  {season.emoji}
                </span>
                <strong>{season.label}</strong>
                <small>{season.description}</small>
                {placed[season.id].length > 0 && (
                  <div className="discovery-tray-pills">
                    {placed[season.id].map((item) => (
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
