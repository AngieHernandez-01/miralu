import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle, SpeakerHigh } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  getRecyclingLevel,
  isCorrectRecyclingBin,
  RECYCLING_LEVELS,
  type RecyclingBinId,
} from "../../montessori/montessori-garden-pack";

export function RecyclingSortGame() {
  const [levelIdx, setLevelIdx] = useState(0);
  const [itemIdx, setItemIdx] = useState(0);
  const [placed, setPlaced] = useState<Record<RecyclingBinId, string[]>>({
    organic: [],
    paper: [],
    reusable: [],
  });
  const [feedback, setFeedback] = useState("Elige la canasta adecuada para cuidar nuestra Tierra.");

  const level = getRecyclingLevel(levelIdx);
  const current = level.items[itemIdx] ?? null;
  const done = itemIdx >= level.items.length;

  const resetForLevel = (nextIdx: number) => {
    setLevelIdx(nextIdx);
    setItemIdx(0);
    setPlaced({ organic: [], paper: [], reusable: [] });
    setFeedback("Elige la canasta adecuada para cuidar nuestra Tierra.");
  };

  const chooseBin = (binId: RecyclingBinId) => {
    if (!current) return;
    if (isCorrectRecyclingBin(current.id, binId)) {
      setPlaced((prev) => ({
        ...prev,
        [binId]: [...prev[binId], `${current.emoji} ${current.label}`],
      }));
      setFeedback(current.fact);
      speakCalmSpanish(current.fact);
      setItemIdx((i) => i + 1);
    } else {
      const msg = `Observa bien de qué está hecho: ${current.label.toLowerCase()}. Intenta en otra canasta.`;
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  return (
    <div className="discovery-game">
      <div className="level-pills" role="group" aria-label="Nivel de Cuidamos la Tierra">
        {RECYCLING_LEVELS.map((lvl) => (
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
          <h3>¡Cuidaste muy bien la Tierra!</h3>
          <p>Separar composta, papel y envases limpios mantiene sano nuestro hogar.</p>
          <button type="button" className="btn-primary" onClick={() => resetForLevel(levelIdx)}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Clasificar otra vez
          </button>
        </div>
      ) : (
        <>
          <div className="discovery-prompt-card">
            <span className="discovery-bowl-tag">
              Objeto {itemIdx + 1} de {level.items.length}
            </span>
            <span className="discovery-active-emoji" aria-hidden="true">
              {current.emoji}
            </span>
            <strong>{current.label}</strong>
            <button
              type="button"
              className="btn-secondary btn-sm"
              onClick={() => speakCalmSpanish(`¿Dónde guardamos ${current.label}?`)}
            >
              <SpeakerHigh size={16} weight="duotone" aria-hidden="true" />
              Escuchar nombre
            </button>
            <p className="discovery-feedback" role="status" aria-live="polite">
              {feedback}
            </p>
          </div>

          <div className="discovery-trays discovery-trays--three">
            {level.bins.map((bin) => (
              <button
                key={bin.id}
                type="button"
                className="discovery-sound-card"
                style={{ backgroundColor: bin.tint }}
                onClick={() => chooseBin(bin.id)}
              >
                <span className="discovery-tray-emoji" aria-hidden="true">
                  {bin.emoji}
                </span>
                <strong>{bin.label}</strong>
                <small>{bin.subtitle}</small>
                {placed[bin.id].length > 0 && (
                  <div className="discovery-tray-pills">
                    {placed[bin.id].map((entry) => (
                      <span key={entry} className="discovery-token">
                        <small>{entry}</small>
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
