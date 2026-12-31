import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle, SpeakerHigh } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  getLandWaterAirLevel,
  isCorrectProgressiveHabitatChoice,
  LAND_WATER_AIR_LEVELS,
  type Batch2HabitatKind,
  type ProgressiveHabitatItem,
} from "../../montessori/progressive-levels-batch2";

const TRAYS: readonly { id: Batch2HabitatKind; label: string; emoji: string; tint: string }[] = [
  { id: "land", label: "Tierra", emoji: "🌿", tint: "#EAF3EC" },
  { id: "water", label: "Agua", emoji: "🌊", tint: "#E7F1F6" },
  { id: "air", label: "Aire", emoji: "☁️", tint: "#FCF2DA" },
];

export function LandWaterAirGame() {
  const [levelIdx, setLevelIdx] = useState(0);
  const [idx, setIdx] = useState(0);
  const [placed, setPlaced] = useState<Record<Batch2HabitatKind, ProgressiveHabitatItem[]>>({
    land: [],
    water: [],
    air: [],
  });
  const [feedback, setFeedback] = useState("Elige si cada tarjeta vive o viaja por tierra, agua o aire.");

  const level = getLandWaterAirLevel(levelIdx);
  const current = level.items[idx] ?? null;
  const done = idx >= level.items.length;

  const resetForLevel = (nextIdx: number) => {
    setLevelIdx(nextIdx);
    setIdx(0);
    setPlaced({ land: [], water: [], air: [] });
    setFeedback("Elige si cada tarjeta vive o viaja por tierra, agua o aire.");
  };

  const choose = (habitat: Batch2HabitatKind) => {
    if (!current) return;
    if (isCorrectProgressiveHabitatChoice(current, habitat)) {
      setPlaced((prev) => ({ ...prev, [habitat]: [...prev[habitat], current] }));
      setFeedback(current.note);
      speakCalmSpanish(current.note);
      setIdx((i) => i + 1);
    } else {
      const msg = `Pensemos con calma: ¿por dónde se mueve ${current.label.toLowerCase()}?`;
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  return (
    <div className="discovery-game">
      <div className="level-pills" role="group" aria-label="Nivel de Tierra, agua o aire">
        {LAND_WATER_AIR_LEVELS.map((lvl) => (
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
          <h3>¡Clasificación completa!</h3>
          <p>Ubicaste cada animal y vehículo en tierra, agua y aire con mucha calma.</p>
          <button type="button" className="btn-primary" onClick={() => resetForLevel(levelIdx)}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Jugar otra vez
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
            <button
              type="button"
              className="btn-secondary btn-sm"
              onClick={() => speakCalmSpanish(`${current.label}. ¿Va en tierra, agua o aire?`)}
            >
              <SpeakerHigh size={16} weight="duotone" aria-hidden="true" />
              Escuchar tarjeta
            </button>
            <p className="discovery-feedback" role="status" aria-live="polite">
              {feedback}
            </p>
          </div>

          <div className="discovery-trays discovery-trays--three">
            {TRAYS.map((tray) => (
              <button
                key={tray.id}
                type="button"
                className="discovery-sound-card"
                style={{ backgroundColor: tray.tint }}
                onClick={() => choose(tray.id)}
              >
                <span className="discovery-tray-emoji" aria-hidden="true">
                  {tray.emoji}
                </span>
                <strong>{tray.label}</strong>
                {placed[tray.id].length > 0 && (
                  <div className="discovery-tray-pills">
                    {placed[tray.id].map((item) => (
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
