import { useState } from "react";
import { ArrowCounterClockwise, Sparkle } from "@phosphor-icons/react";
import {
  COLOR_GRADING_LEVELS,
  createColorGradingState,
  isColorGradingComplete,
  placeColorShade,
} from "../../montessori/montessori-expansion";

export function ColorGradingGame() {
  const [levelIndex, setLevelIndex] = useState(0);
  const [state, setState] = useState(() => createColorGradingState(0));
  const [calmHint, setCalmHint] = useState<string | null>(null);

  const level = COLOR_GRADING_LEVELS[levelIndex] ?? COLOR_GRADING_LEVELS[0];
  const complete = isColorGradingComplete(state);

  const switchLevel = (idx: number) => {
    setLevelIndex(idx);
    setState(createColorGradingState(idx));
    setCalmHint(null);
  };

  const handlePick = (rank: number) => {
    const result = placeColorShade(state, rank);
    setState(result.state);
    if (result.outcome === "matched") {
      setCalmHint(null);
    } else {
      setCalmHint("Busca la tablilla más clara de las que quedan en la bandeja.");
    }
  };

  return (
    <div className="montessori-board">
      <div className="montessori-board-head">
        <div>
          <h3>Caja de Color III · Degradado de tonos</h3>
          <p className="child-subtitle">
            Ordena las tablillas del mismo color desde el tono más claro hasta el más oscuro.
          </p>
        </div>
        <button
          type="button"
          className="btn-secondary btn-sm"
          onClick={() => switchLevel(levelIndex)}
        >
          <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
          Reiniciar
        </button>
      </div>

      <div className="level-pills" role="group" aria-label="Paleta de degradado">
        {COLOR_GRADING_LEVELS.map((lvl) => (
          <button
            key={lvl.index}
            type="button"
            className={`level-pill${levelIndex === lvl.index ? " level-pill--active" : ""}`}
            aria-pressed={levelIndex === lvl.index}
            onClick={() => switchLevel(lvl.index)}
          >
            {lvl.title}
          </button>
        ))}
      </div>

      <div className="grading-shelf" aria-label="Estante de degradado de claro a oscuro">
        <span className="grading-edge-label">Más claro</span>
        <div className="grading-slots">
          {level.shades.map((shade) => {
            const placed = state.placedRanks.includes(shade.rank);
            return (
              <div
                key={shade.rank}
                className={`grading-slot${placed ? " grading-slot--filled" : ""}`}
                style={placed ? { backgroundColor: shade.hex } : undefined}
                aria-label={placed ? shade.label : `Posición ${shade.rank}`}
              />
            );
          })}
        </div>
        <span className="grading-edge-label">Más oscuro</span>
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
            <p className="activity-celebration-kicker">¡Degradado armonioso!</p>
            <p className="activity-celebration-text">
              Ordenaste todos los tonos con mucha observación.
            </p>
          </div>
          {levelIndex < COLOR_GRADING_LEVELS.length - 1 && (
            <button
              type="button"
              className="btn-primary"
              onClick={() => switchLevel(levelIndex + 1)}
            >
              Siguiente color
            </button>
          )}
        </div>
      ) : (
        <div className="grading-tray" role="group" aria-label="Tablillas de color">
          {state.remainingRanks.map((rank) => {
            const shade = level.shades.find((s) => s.rank === rank)!;
            return (
              <button
                key={rank}
                type="button"
                className="grading-tablet"
                style={{ backgroundColor: shade.hex }}
                aria-label={shade.label}
                onClick={() => handlePick(rank)}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
