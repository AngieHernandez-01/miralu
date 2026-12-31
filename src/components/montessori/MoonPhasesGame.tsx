import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle, SpeakerHigh } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  MOON_PHASES_LEVELS,
  type MoonPhaseCard,
} from "../../montessori/progressive-levels-batch3";

export function MoonPhasesGame() {
  const [levelIdx, setLevelIdx] = useState(0);
  const [placed, setPlaced] = useState<readonly MoonPhaseCard[]>([]);
  const [feedback, setFeedback] = useState("Ordena las fases de la luna desde luna nueva paso a paso.");

  const level = MOON_PHASES_LEVELS[levelIdx] ?? MOON_PHASES_LEVELS[0];
  const nextOrder = placed.length + 1;
  const done = placed.length >= level.phases.length;

  const scrambled = [...level.phases].reverse();

  const resetForLevel = (nextIdx: number) => {
    setLevelIdx(nextIdx);
    setPlaced([]);
    setFeedback("Ordena las fases de la luna desde luna nueva paso a paso.");
  };

  const choose = (phase: MoonPhaseCard) => {
    if (done || placed.some((p) => p.id === phase.id)) return;
    if (phase.order === nextOrder) {
      setPlaced((prev) => [...prev, phase]);
      setFeedback(`${phase.label}: ${phase.note}`);
      speakCalmSpanish(`${phase.label}. ${phase.note}`);
    } else {
      const expected = level.phases.find((p) => p.order === nextOrder);
      const msg = expected
        ? `Ahora sigue la fase ${nextOrder}: ${expected.label}.`
        : "Prueba con otra fase lunar.";
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  return (
    <div className="discovery-game">
      <div className="level-pills" role="group" aria-label="Nivel de Las fases de la luna">
        {MOON_PHASES_LEVELS.map((lvl) => (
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

      <div className="discovery-prompt-card">
        <span className="discovery-bowl-tag">
          Ciclo lunar ({placed.length} de {level.phases.length})
        </span>
        <div className="discovery-tray-pills">
          {level.phases.map((slot) => {
            const found = placed.find((p) => p.order === slot.order);
            return (
              <span key={slot.id} className="discovery-token">
                <span aria-hidden="true">{found ? found.emoji : "○"}</span>
                <small>{found ? found.label : `Fase ${slot.order}`}</small>
              </span>
            );
          })}
        </div>
        <button
          type="button"
          className="btn-secondary btn-sm"
          onClick={() => speakCalmSpanish(feedback)}
        >
          <SpeakerHigh size={16} weight="duotone" aria-hidden="true" />
          Escuchar guía
        </button>
        <p className="discovery-feedback" role="status" aria-live="polite">
          {feedback}
        </p>
      </div>

      {done ? (
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Ciclo lunar completo!</h3>
          <p>La luna cambia su forma cada noche en un ritmo tranquilo y predecible.</p>
          <button type="button" className="btn-primary" onClick={() => resetForLevel(levelIdx)}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Ordenar otra vez
          </button>
        </div>
      ) : (
        <div className="discovery-trays discovery-trays--three">
          {scrambled.map((phase) => {
            const used = placed.some((p) => p.id === phase.id);
            return (
              <button
                key={phase.id}
                type="button"
                className={`discovery-sound-card${used ? " discovery-slot--placed" : ""}`}
                disabled={used}
                onClick={() => choose(phase)}
              >
                <span className="discovery-tray-emoji" aria-hidden="true">
                  {phase.emoji}
                </span>
                <strong>{phase.label}</strong>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
