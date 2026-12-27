import { useState } from "react";
import {
  ArrowCounterClockwise,
  ChartPieSlice,
  CheckCircle,
  SpeakerHigh,
} from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  FRACTION_LEVELS,
  getFractionRoundsForLevel,
  getFractionWedgePath,
  isCorrectFractionOption,
} from "../../montessori/montessori-world-pack";

interface FractionInsetSvgProps {
  denominator: number;
  highlightedCount: number;
}

function MontessoriFractionCircleSvg({
  denominator,
  highlightedCount,
}: FractionInsetSvgProps) {
  const cx = 100;
  const cy = 100;
  const radius = 78;
  const stepDeg = 360 / denominator;

  return (
    <svg
      viewBox="0 0 200 200"
      role="img"
      aria-label={`Círculo Montessori dividido en ${denominator} ${
        denominator === 1 ? "parte entera" : "partes iguales"
      }`}
      style={{
        width: "180px",
        height: "180px",
        display: "block",
        margin: "0 auto",
      }}
    >
      {/* Montessori wooden square frame */}
      <rect
        x={10}
        y={10}
        width={180}
        height={180}
        rx={22}
        fill="#EAD7BC"
        stroke="#CBB18D"
        strokeWidth={2.5}
      />
      {/* Recessed tray */}
      <circle cx={cx} cy={cy} r={radius + 4} fill="#F8F1E5" stroke="#D5BEA0" strokeWidth={2} />

      {denominator === 1 ? (
        <circle
          cx={cx}
          cy={cy}
          r={radius}
          fill="#C95D48"
          stroke="#F8F1E5"
          strokeWidth={3}
        />
      ) : (
        Array.from({ length: denominator }, (_, idx) => {
          const isFilled = idx < highlightedCount;
          const d = getFractionWedgePath(
            cx,
            cy,
            radius,
            idx * stepDeg,
            (idx + 1) * stepDeg,
          );
          return (
            <path
              key={idx}
              d={d}
              fill={isFilled ? "#C95D48" : "#EFE5D6"}
              stroke="#FAF5EC"
              strokeWidth={3}
              strokeLinejoin="round"
            />
          );
        })
      )}

      {/* Subtle brass-like knob dot on the highlighted piece */}
      {denominator === 1 ? (
        <circle cx={cx} cy={cy} r={6} fill="#F5DFB8" stroke="#9B4333" strokeWidth={1.5} />
      ) : (
        (() => {
          const midAngleRad = (((stepDeg / 2) - 90) * Math.PI) / 180;
          const knobX = cx + 44 * Math.cos(midAngleRad);
          const knobY = cy + 44 * Math.sin(midAngleRad);
          return (
            <circle
              cx={knobX}
              cy={knobY}
              r={5.5}
              fill="#F5DFB8"
              stroke="#9B4333"
              strokeWidth={1.5}
            />
          );
        })()
      )}
    </svg>
  );
}

export function FractionCirclesGame() {
  const [levelIdx, setLevelIdx] = useState(0);
  const [roundIdx, setRoundIdx] = useState(0);
  const [feedback, setFeedback] = useState(
    "Observa las piezas de terracota dentro del marco Montessori.",
  );

  const level = FRACTION_LEVELS[levelIdx] ?? FRACTION_LEVELS[0];
  const rounds = getFractionRoundsForLevel(level.id);
  const round = rounds[roundIdx] ?? null;
  const done = roundIdx >= rounds.length;

  const switchLevel = (nextIdx: number) => {
    setLevelIdx(nextIdx);
    setRoundIdx(0);
    setFeedback("Observa las piezas de terracota dentro del marco Montessori.");
  };

  const handleChoose = (optionId: string, optionLabel: string) => {
    if (!round) return;
    if (isCorrectFractionOption(round.id, optionId)) {
      setFeedback(`¡Exacto! ${optionLabel}.`);
      setRoundIdx((prev) => prev + 1);
    } else {
      setFeedback(`Miremos las piezas con calma: ${round.hint}`);
    }
  };

  return (
    <div className="discovery-game">
      <div
        className="level-pills"
        role="group"
        aria-label="Nivel de círculos de fracciones"
      >
        {FRACTION_LEVELS.map((lvl) => (
          <button
            key={lvl.id}
            type="button"
            className={`level-pill${levelIdx === lvl.index ? " level-pill--active" : ""}`}
            aria-pressed={levelIdx === lvl.index}
            onClick={() => switchLevel(lvl.index)}
          >
            {lvl.title}
          </button>
        ))}
      </div>

      {done || !round ? (
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Círculos completos con precisión!</h3>
          <p>Exploraste el entero, las mitades, los tercios y los cuartos con calma.</p>
          <div className="discovery-tray-pills">
            <button
              type="button"
              className="btn-primary"
              onClick={() => switchLevel(levelIdx)}
            >
              <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
              Repetir nivel
            </button>
            {levelIdx < FRACTION_LEVELS.length - 1 && (
              <button
                type="button"
                className="btn-secondary"
                onClick={() => switchLevel(levelIdx + 1)}
              >
                Siguiente nivel ({FRACTION_LEVELS[levelIdx + 1].title})
              </button>
            )}
          </div>
        </div>
      ) : (
        <>
          <div className="discovery-prompt-card">
            <span className="discovery-bowl-tag">
              <ChartPieSlice
                size={14}
                weight="duotone"
                aria-hidden="true"
                style={{ verticalAlign: "middle", marginRight: "4px" }}
              />
              Círculo {roundIdx + 1} de {rounds.length}
            </span>

            <MontessoriFractionCircleSvg
              denominator={round.denominator}
              highlightedCount={round.highlightedCount}
            />

            <strong>{round.prompt}</strong>

            <button
              type="button"
              className="btn-secondary btn-sm"
              onClick={() => speakCalmSpanish(`${round.prompt} ${round.hint}`)}
            >
              <SpeakerHigh size={16} weight="duotone" aria-hidden="true" />
              Escuchar pista
            </button>

            <p className="discovery-feedback" role="status" aria-live="polite">
              {feedback}
            </p>
          </div>

          <div
            className={`discovery-trays ${
              round.options.length === 2
                ? "discovery-trays--two"
                : "discovery-trays--three"
            }`}
            role="group"
            aria-label="Opciones de fracción"
          >
            {round.options.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className="discovery-sound-card"
                onClick={() => handleChoose(opt.id, opt.label)}
              >
                <span className="discovery-token">{opt.notation}</span>
                <strong>{opt.label}</strong>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
