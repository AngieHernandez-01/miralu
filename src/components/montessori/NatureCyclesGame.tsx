import { useState } from "react";
import { ArrowCounterClockwise, Sparkle } from "@phosphor-icons/react";
import {
  createNatureCycleState,
  isNatureCycleComplete,
  NATURE_CYCLES,
  placeNatureStep,
  type NatureCycleStep,
} from "../../montessori/montessori-expansion";
import { speakCalmSpanish } from "../../montessori/calm-speech";

function CycleIllustration({ art }: { art: NatureCycleStep["art"] }) {
  switch (art) {
    case "seed":
      return (
        <svg viewBox="0 0 80 64" fill="none" aria-hidden="true">
          <rect width="80" height="64" rx="12" fill="#FBF5E8" />
          <path d="M0 44H80V64H0V44Z" fill="#D9C5A3" />
          <ellipse cx="40" cy="46" rx="10" ry="7" fill="#7D5A3B" />
        </svg>
      );
    case "sprout":
      return (
        <svg viewBox="0 0 80 64" fill="none" aria-hidden="true">
          <rect width="80" height="64" rx="12" fill="#FBF5E8" />
          <path d="M0 46H80V64H0V46Z" fill="#D9C5A3" />
          <path d="M40 48V28" stroke="#4D7E67" strokeWidth="4" strokeLinecap="round" />
          <path d="M40 32C30 30 25 22 28 16C35 18 39 24 40 32Z" fill="#74A58D" />
          <path d="M40 34C50 32 55 24 52 18C45 20 41 26 40 34Z" fill="#5A8C74" />
        </svg>
      );
    case "plant":
      return (
        <svg viewBox="0 0 80 64" fill="none" aria-hidden="true">
          <rect width="80" height="64" rx="12" fill="#F3F8F4" />
          <path d="M0 48H80V64H0V48Z" fill="#C9D8CC" />
          <path d="M40 52V18" stroke="#2F5D50" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M40 38C25 36 20 26 24 18C34 20 38 28 40 38Z" fill="#5D8E7A" />
          <path d="M40 30C55 28 60 18 56 10C46 12 42 20 40 30Z" fill="#7AA894" />
        </svg>
      );
    case "flower":
      return (
        <svg viewBox="0 0 80 64" fill="none" aria-hidden="true">
          <rect width="80" height="64" rx="12" fill="#FBF5E8" />
          <path d="M40 58V28" stroke="#2F5D50" strokeWidth="4" strokeLinecap="round" />
          <circle cx="40" cy="18" r="8" fill="#DF896B" />
          <circle cx="31" cy="24" r="7.5" fill="#E69E83" />
          <circle cx="49" cy="24" r="7.5" fill="#E69E83" />
          <circle cx="35" cy="33" r="7.5" fill="#DF896B" />
          <circle cx="45" cy="33" r="7.5" fill="#DF896B" />
          <circle cx="40" cy="26" r="6" fill="#F4CE7C" />
        </svg>
      );
    case "egg":
      return (
        <svg viewBox="0 0 80 64" fill="none" aria-hidden="true">
          <rect width="80" height="64" rx="12" fill="#F3F8F4" />
          <path d="M12 46C24 30 56 26 68 38C56 50 28 54 12 46Z" fill="#6D9E86" />
          <ellipse cx="42" cy="35" rx="7" ry="9" fill="#FFFDF6" stroke="#D9CFAF" strokeWidth="2" />
        </svg>
      );
    case "caterpillar":
      return (
        <svg viewBox="0 0 80 64" fill="none" aria-hidden="true">
          <rect width="80" height="64" rx="12" fill="#FBF5E8" />
          <circle cx="22" cy="38" r="7" fill="#74A58D" />
          <circle cx="34" cy="36" r="7.5" fill="#5D8E7A" />
          <circle cx="46" cy="36" r="7.5" fill="#74A58D" />
          <circle cx="58" cy="34" r="8" fill="#E5B567" />
          <circle cx="60" cy="32" r="1.8" fill="#1E352F" />
        </svg>
      );
    case "chrysalis":
      return (
        <svg viewBox="0 0 80 64" fill="none" aria-hidden="true">
          <rect width="80" height="64" rx="12" fill="#F3F8F4" />
          <path d="M10 16H70" stroke="#8E6E53" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M40 16V24" stroke="#6B523D" strokeWidth="2.5" />
          <ellipse cx="40" cy="38" rx="10" ry="15" fill="#78A78D" stroke="#4D7E67" strokeWidth="2" />
        </svg>
      );
    case "butterfly":
      return (
        <svg viewBox="0 0 80 64" fill="none" aria-hidden="true">
          <rect width="80" height="64" rx="12" fill="#FBF5E8" />
          <ellipse cx="29" cy="27" rx="13" ry="10" transform="rotate(-18 29 27)" fill="#DF896B" />
          <ellipse cx="51" cy="27" rx="13" ry="10" transform="rotate(18 51 27)" fill="#DF896B" />
          <ellipse cx="31" cy="40" rx="10" ry="8" transform="rotate(18 31 40)" fill="#E9B96E" />
          <ellipse cx="49" cy="40" rx="10" ry="8" transform="rotate(-18 49 40)" fill="#E9B96E" />
          <rect x="38" y="22" width="4" height="24" rx="2" fill="#2F5D50" />
        </svg>
      );
    case "cloud":
      return (
        <svg viewBox="0 0 80 64" fill="none" aria-hidden="true">
          <rect width="80" height="64" rx="12" fill="#EAF2F6" />
          <circle cx="30" cy="36" r="12" fill="#FFFDF9" />
          <circle cx="44" cy="30" r="14" fill="#FFFDF9" />
          <circle cx="54" cy="37" r="10" fill="#FFFDF9" />
          <rect x="24" y="34" width="34" height="14" rx="7" fill="#FFFDF9" />
        </svg>
      );
    case "rain":
      return (
        <svg viewBox="0 0 80 64" fill="none" aria-hidden="true">
          <rect width="80" height="64" rx="12" fill="#EAF2F6" />
          <circle cx="32" cy="24" r="10" fill="#B6CFE0" />
          <circle cx="45" cy="22" r="11" fill="#B6CFE0" />
          <path d="M28 40L26 49M40 42L38 51M52 40L50 49" stroke="#5D8CA8" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case "puddle":
      return (
        <svg viewBox="0 0 80 64" fill="none" aria-hidden="true">
          <rect width="80" height="64" rx="12" fill="#F4F1EA" />
          <ellipse cx="40" cy="42" rx="26" ry="10" fill="#7EA8C2" />
          <ellipse cx="36" cy="40" rx="14" ry="4" fill="#B9D6E6" />
        </svg>
      );
    case "sun":
      return (
        <svg viewBox="0 0 80 64" fill="none" aria-hidden="true">
          <rect width="80" height="64" rx="12" fill="#FBF5E8" />
          <circle cx="40" cy="32" r="15" fill="#F0C674" />
          <path d="M40 8V13M40 51V56M16 32H21M59 32H64M23 15L27 19M53 45L57 49M57 15L53 19M27 45L23 49" stroke="#E0A94E" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
  }
}

export function NatureCyclesGame() {
  const [cycleIndex, setCycleIndex] = useState(0);
  const [state, setState] = useState(() => createNatureCycleState(0));
  const [calmHint, setCalmHint] = useState<string | null>(null);

  const cycle = NATURE_CYCLES[cycleIndex] ?? NATURE_CYCLES[0];
  const complete = isNatureCycleComplete(state);

  const switchCycle = (idx: number) => {
    setCycleIndex(idx);
    setState(createNatureCycleState(idx));
    setCalmHint(null);
  };

  const handlePick = (step: NatureCycleStep) => {
    const result = placeNatureStep(state, step.id);
    setState(result.state);
    if (result.outcome === "matched") {
      setCalmHint(null);
      speakCalmSpanish(step.label);
    } else {
      setCalmHint("Observa con calma qué ocurre primero en este ciclo de la naturaleza.");
    }
  };

  return (
    <div className="montessori-board">
      <div className="montessori-board-head">
        <div>
          <h3>Ciclos de la naturaleza</h3>
          <p className="child-subtitle">{cycle.subtitle}</p>
        </div>
        <button
          type="button"
          className="btn-secondary btn-sm"
          onClick={() => switchCycle(cycleIndex)}
        >
          <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
          Reiniciar
        </button>
      </div>

      <div className="level-pills" role="group" aria-label="Elegir ciclo de la naturaleza">
        {NATURE_CYCLES.map((entry) => (
          <button
            key={entry.index}
            type="button"
            className={`level-pill${cycleIndex === entry.index ? " level-pill--active" : ""}`}
            aria-pressed={cycleIndex === entry.index}
            onClick={() => switchCycle(entry.index)}
          >
            {entry.title}
          </button>
        ))}
      </div>

      <div className="cycle-sequence-slots" aria-label="Orden del ciclo">
        {cycle.steps.map((step, idx) => {
          const placed = state.placedIds.includes(step.id);
          return (
            <div
              key={step.id}
              className={`cycle-slot${placed ? " cycle-slot--filled" : ""}`}
            >
              <span className="cycle-slot-num">{idx + 1}</span>
              {placed ? (
                <>
                  <CycleIllustration art={step.art} />
                  <span className="cycle-slot-label">{step.label}</span>
                </>
              ) : (
                <span className="cycle-slot-placeholder">Paso {idx + 1}</span>
              )}
            </div>
          );
        })}
      </div>

      {calmHint && (
        <p className="montessori-hint" role="status" aria-live="polite">
          {calmHint}
        </p>
      )}

      {complete ? (
        <div className="activity-celebration" role="status" aria-live="polite">
          <div className="activity-celebration-icon" aria-hidden="true">
            <Sparkle size={28} weight="duotone" />
          </div>
          <div className="celebration-copy">
            <p className="activity-celebration-kicker">¡Ciclo completo!</p>
            <p className="activity-celebration-text">
              Ordenaste las cuatro etapas de {cycle.title.toLowerCase()}.
            </p>
          </div>
          {cycleIndex < NATURE_CYCLES.length - 1 && (
            <button
              type="button"
              className="btn-primary"
              onClick={() => switchCycle(cycleIndex + 1)}
            >
              Siguiente ciclo
            </button>
          )}
        </div>
      ) : (
        <div className="cycle-tray" role="group" aria-label="Tarjetas para ordenar">
          {state.remainingIds.map((stepId) => {
            const step = cycle.steps.find((s) => s.id === stepId)!;
            return (
              <button
                key={step.id}
                type="button"
                className="cycle-choice-card"
                onClick={() => handlePick(step)}
              >
                <CycleIllustration art={step.art} />
                <span>{step.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
