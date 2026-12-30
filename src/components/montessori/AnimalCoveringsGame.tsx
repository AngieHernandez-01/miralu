import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle, SpeakerHigh } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  ANIMAL_COVERINGS_LEVELS,
  getAnimalCoveringsLevel,
  isCorrectProgressiveCovering,
  type Batch2CoveringKind,
  type ProgressiveAnimalCoveringItem,
} from "../../montessori/progressive-levels-batch2";

const GROUPS: readonly { id: Batch2CoveringKind; label: string; emoji: string; tint: string }[] = [
  { id: "fur", label: "Pelo", emoji: "🐾", tint: "#FBECE5" },
  { id: "feathers", label: "Plumas", emoji: "🪶", tint: "#FCF2DA" },
  { id: "scales", label: "Escamas", emoji: "🐟", tint: "#E7F1F6" },
];

export function AnimalCoveringsGame() {
  const [levelIdx, setLevelIdx] = useState(0);
  const [idx, setIdx] = useState(0);
  const [placed, setPlaced] = useState<Record<Batch2CoveringKind, ProgressiveAnimalCoveringItem[]>>({
    fur: [],
    feathers: [],
    scales: [],
  });
  const [feedback, setFeedback] = useState("Observa cada animal y elige si tiene pelo, plumas o escamas.");

  const level = getAnimalCoveringsLevel(levelIdx);
  const current = level.items[idx] ?? null;
  const done = idx >= level.items.length;

  const resetForLevel = (nextIdx: number) => {
    setLevelIdx(nextIdx);
    setIdx(0);
    setPlaced({ fur: [], feathers: [], scales: [] });
    setFeedback("Observa cada animal y elige si tiene pelo, plumas o escamas.");
  };

  const choose = (covering: Batch2CoveringKind) => {
    if (!current) return;
    if (isCorrectProgressiveCovering(current, covering)) {
      setPlaced((prev) => ({ ...prev, [covering]: [...prev[covering], current] }));
      setFeedback(current.fact);
      speakCalmSpanish(current.fact);
      setIdx((i) => i + 1);
    } else {
      const msg = `Pensemos con calma: ¿cómo está cubierto el cuerpo de ${current.label.toLowerCase()}?`;
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  return (
    <div className="discovery-game">
      <div className="level-pills" role="group" aria-label="Nivel de Pelo, plumas o escamas">
        {ANIMAL_COVERINGS_LEVELS.map((lvl) => (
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
          <h3>¡Excelente observación de zoología!</h3>
          <p>Clasificaste a todos los animales según cómo se protege su cuerpo.</p>
          <button type="button" className="btn-primary" onClick={() => resetForLevel(levelIdx)}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Clasificar otra vez
          </button>
        </div>
      ) : (
        <>
          <div className="discovery-prompt-card">
            <span className="discovery-bowl-tag">
              Animal {idx + 1} de {level.items.length}
            </span>
            <span className="discovery-active-emoji" aria-hidden="true">
              {current.emoji}
            </span>
            <strong>{current.label}</strong>
            <button
              type="button"
              className="btn-secondary btn-sm"
              onClick={() => speakCalmSpanish(`${current.label}. ¿Tiene pelo, plumas o escamas?`)}
            >
              <SpeakerHigh size={16} weight="duotone" aria-hidden="true" />
              Escuchar pregunta
            </button>
            <p className="discovery-feedback" role="status" aria-live="polite">
              {feedback}
            </p>
          </div>

          <div className="discovery-trays discovery-trays--three">
            {GROUPS.map((group) => (
              <button
                key={group.id}
                type="button"
                className="discovery-sound-card"
                style={{ backgroundColor: group.tint }}
                onClick={() => choose(group.id)}
              >
                <span className="discovery-tray-emoji" aria-hidden="true">
                  {group.emoji}
                </span>
                <strong>{group.label}</strong>
                {placed[group.id].length > 0 && (
                  <div className="discovery-tray-pills">
                    {placed[group.id].map((item) => (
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
