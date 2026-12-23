import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  isCorrectSeasonChoice,
  SEASON_ELEMENTS,
  SEASONS_LIST,
  type SeasonElement,
  type SeasonId,
} from "../../montessori/montessori-discovery";

export function SeasonsWheelGame() {
  const [index, setIndex] = useState(0);
  const [placed, setPlaced] = useState<readonly SeasonElement[]>([]);
  const [hint, setHint] = useState("¿A qué estación del año pertenece este elemento?");

  const current = SEASON_ELEMENTS[index] ?? null;
  const done = placed.length >= SEASON_ELEMENTS.length;

  const chooseSeason = (seasonId: SeasonId) => {
    if (!current || done) return;
    if (isCorrectSeasonChoice(current.id, seasonId)) {
      const season = SEASONS_LIST.find((s) => s.id === seasonId);
      const msg = `¡Sí! ${current.label} es de ${season?.label.toLowerCase()}.`;
      setPlaced((prev) => [...prev, current]);
      setIndex((i) => i + 1);
      setHint(msg);
      speakCalmSpanish(msg);
    } else {
      const msg = `Observa el dibujo: ¿en qué estación vemos ${current.label.toLowerCase()}?`;
      setHint(msg);
      speakCalmSpanish(msg);
    }
  };

  const reset = () => {
    setIndex(0);
    setPlaced([]);
    setHint("¿A qué estación del año pertenece este elemento?");
  };

  return (
    <div className="discovery-game">
      {!done && current && (
        <div className="discovery-prompt-card">
          <div className="discovery-active-item">
            <span className="discovery-active-emoji" aria-hidden="true">
              {current.emoji}
            </span>
            <strong>{current.label}</strong>
          </div>
          <p className="discovery-feedback" role="status" aria-live="polite">
            {hint}
          </p>
        </div>
      )}

      <div className="discovery-trays discovery-trays--two">
        {SEASONS_LIST.map((season) => {
          const items = placed.filter((i) => i.seasonId === season.id);
          return (
            <button
              key={season.id}
              type="button"
              className="discovery-tray-btn"
              style={{ backgroundColor: season.tint }}
              disabled={done}
              onClick={() => chooseSeason(season.id)}
            >
              <span className="discovery-tray-emoji" aria-hidden="true">
                {season.emoji}
              </span>
              <strong>{season.label}</strong>
              <small>{season.description}</small>
              <div className="discovery-tray-pills">
                {items.map((item) => (
                  <span key={item.id} className="discovery-mini-chip">
                    {item.emoji}
                  </span>
                ))}
              </div>
            </button>
          );
        })}
      </div>

      {done && (
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Recorriste todo el año!</h3>
          <p>Primavera, verano, otoño e invierno están completos.</p>
          <button type="button" className="btn-primary" onClick={reset}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Jugar de nuevo
          </button>
        </div>
      )}
    </div>
  );
}
