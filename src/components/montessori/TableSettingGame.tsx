import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle, SpeakerHigh } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  TABLE_SETTING_LEVELS,
  type TableUtensilCard,
} from "../../montessori/progressive-levels-batch3";

export function TableSettingGame() {
  const [levelIdx, setLevelIdx] = useState(0);
  const [idx, setIdx] = useState(0);
  const [placed, setPlaced] = useState<readonly TableUtensilCard[]>([]);
  const [feedback, setFeedback] = useState("Lee o escucha dónde va cada utensilio y colócalo sobre el mantel.");

  const level = TABLE_SETTING_LEVELS[levelIdx] ?? TABLE_SETTING_LEVELS[0];
  const current = level.items[idx] ?? null;
  const done = idx >= level.items.length;

  const resetForLevel = (nextIdx: number) => {
    setLevelIdx(nextIdx);
    setIdx(0);
    setPlaced([]);
    setFeedback("Lee o escucha dónde va cada utensilio y colócalo sobre el mantel.");
  };

  const choose = (item: TableUtensilCard) => {
    if (!current || placed.some((p) => p.id === item.id)) return;
    if (item.id === current.id) {
      setPlaced((prev) => [...prev, item]);
      setFeedback(item.note);
      speakCalmSpanish(item.note);
      setIdx((i) => i + 1);
    } else {
      const msg = `Ese es: ${item.label}. Busquemos qué va ${current.spot.toLowerCase()}.`;
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  return (
    <div className="discovery-game">
      <div className="level-pills" role="group" aria-label="Nivel de Ponemos la mesa">
        {TABLE_SETTING_LEVELS.map((lvl) => (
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
          <h3>¡La mesa quedó lista con mucho cuidado!</h3>
          <p>Poner la mesa en casa nos da autonomía y alegría al compartir.</p>
          <button type="button" className="btn-primary" onClick={() => resetForLevel(levelIdx)}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Poner la mesa otra vez
          </button>
        </div>
      ) : (
        <>
          <div className="discovery-prompt-card">
            <span className="discovery-bowl-tag">
              Utensilio {idx + 1} de {level.items.length}
            </span>
            <strong>¿Qué colocamos aquí? {current.spot}</strong>
            {placed.length > 0 && (
              <div className="discovery-tray-pills">
                {placed.map((p) => (
                  <span key={p.id} className="discovery-token">
                    <span aria-hidden="true">{p.emoji}</span>
                    <small>{p.label}</small>
                  </span>
                ))}
              </div>
            )}
            <button
              type="button"
              className="btn-secondary btn-sm"
              onClick={() => speakCalmSpanish(`¿Qué colocamos ${current.spot.toLowerCase()}?`)}
            >
              <SpeakerHigh size={16} weight="duotone" aria-hidden="true" />
              Escuchar pista
            </button>
            <p className="discovery-feedback" role="status" aria-live="polite">
              {feedback}
            </p>
          </div>

          <div className="discovery-trays discovery-trays--three">
            {level.items.map((item) => {
              const used = placed.some((p) => p.id === item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`discovery-sound-card${used ? " discovery-slot--placed" : ""}`}
                  disabled={used}
                  onClick={() => choose(item)}
                >
                  <span className="discovery-tray-emoji" aria-hidden="true">
                    {item.emoji}
                  </span>
                  <strong>{item.label}</strong>
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
