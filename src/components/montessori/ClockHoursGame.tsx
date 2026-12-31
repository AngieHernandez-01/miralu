import { useState } from "react";
import {
  ArrowCounterClockwise,
  CheckCircle,
  Clock,
  SpeakerHigh,
} from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  CLOCK_LEVELS,
  formatClockDigital,
  getClockHandAngles,
  getClockRoundsForLevel,
  isCorrectClockOption,
} from "../../montessori/montessori-world-pack";

interface WoodenClockSvgProps {
  hour: number;
  minute: number;
}

const CLOCK_NUMBERS = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] as const;

function WoodenMontessoriClockSvg({ hour, minute }: WoodenClockSvgProps) {
  const { hourAngleDeg, minuteAngleDeg } = getClockHandAngles(hour, minute);
  const cx = 110;
  const cy = 110;

  return (
    <svg
      viewBox="0 0 220 220"
      role="img"
      aria-label={`Reloj Montessori señalando las ${formatClockDigital(hour, minute)}`}
      style={{
        width: "188px",
        height: "188px",
        display: "block",
        margin: "0 auto",
      }}
    >
      {/* Warm wooden rim */}
      <circle cx={cx} cy={cy} r={104} fill="#D8B384" stroke="#B68E5D" strokeWidth={3} />
      <circle cx={cx} cy={cy} r={92} fill="#FBF6EC" stroke="#E4D2B5" strokeWidth={2} />

      {/* Hour markers and numerals */}
      {CLOCK_NUMBERS.map((num, index) => {
        const angleRad = ((index * 30 - 90) * Math.PI) / 180;
        const tickInnerX = cx + 82 * Math.cos(angleRad);
        const tickInnerY = cy + 82 * Math.sin(angleRad);
        const tickOuterX = cx + 88 * Math.cos(angleRad);
        const tickOuterY = cy + 88 * Math.sin(angleRad);
        const textX = cx + 68 * Math.cos(angleRad);
        const textY = cy + 68 * Math.sin(angleRad);

        return (
          <g key={num}>
            <line
              x1={tickInnerX}
              y1={tickInnerY}
              x2={tickOuterX}
              y2={tickOuterY}
              stroke="#A98A64"
              strokeWidth={num % 3 === 0 ? 3 : 1.8}
              strokeLinecap="round"
            />
            <text
              x={textX}
              y={textY}
              textAnchor="middle"
              dominantBaseline="central"
              fill="#4E3E31"
              fontSize="15"
              fontWeight="700"
            >
              {num}
            </text>
          </g>
        );
      })}

      {/* Minute hand (longer, calm slate blue) */}
      <line
        x1={cx}
        y1={cy}
        x2={cx}
        y2={cy - 62}
        stroke="#4D788E"
        strokeWidth={4.5}
        strokeLinecap="round"
        transform={`rotate(${minuteAngleDeg} ${cx} ${cy})`}
      />

      {/* Hour hand (shorter, warm terracotta red) */}
      <line
        x1={cx}
        y1={cy}
        x2={cx}
        y2={cy - 42}
        stroke="#C85B4C"
        strokeWidth={6.5}
        strokeLinecap="round"
        transform={`rotate(${hourAngleDeg} ${cx} ${cy})`}
      />

      {/* Wooden center peg */}
      <circle cx={cx} cy={cy} r={7} fill="#B68E5D" stroke="#FBF6EC" strokeWidth={2} />
    </svg>
  );
}

export function ClockHoursGame() {
  const [levelIdx, setLevelIdx] = useState(0);
  const [roundIdx, setRoundIdx] = useState(0);
  const [feedback, setFeedback] = useState(
    "Mira la aguja corta roja y la aguja larga azul para descubrir la hora.",
  );

  const level = CLOCK_LEVELS[levelIdx] ?? CLOCK_LEVELS[0];
  const rounds = getClockRoundsForLevel(level.id);
  const round = rounds[roundIdx] ?? null;
  const done = roundIdx >= rounds.length;

  const switchLevel = (nextIdx: number) => {
    setLevelIdx(nextIdx);
    setRoundIdx(0);
    setFeedback(
      "Mira la aguja corta roja y la aguja larga azul para descubrir la hora.",
    );
  };

  const handleChoose = (optionId: string, optionLabel: string) => {
    if (!round) return;
    if (isCorrectClockOption(round.id, optionId)) {
      setFeedback(`¡Muy bien! ${optionLabel}.`);
      setRoundIdx((prev) => prev + 1);
    } else {
      setFeedback(`Observemos otra vez las agujas: ${round.hint}`);
    }
  };

  return (
    <div className="discovery-game">
      <div className="level-pills" role="group" aria-label="Nivel del reloj del día">
        {CLOCK_LEVELS.map((lvl) => (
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
          <h3>¡Qué bien lees el reloj!</h3>
          <p>Observaste cada hora y cada momento del día con serenidad.</p>
          <div className="discovery-tray-pills">
            <button
              type="button"
              className="btn-primary"
              onClick={() => switchLevel(levelIdx)}
            >
              <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
              Repetir nivel
            </button>
            {levelIdx < CLOCK_LEVELS.length - 1 && (
              <button
                type="button"
                className="btn-secondary"
                onClick={() => switchLevel(levelIdx + 1)}
              >
                Siguiente nivel ({CLOCK_LEVELS[levelIdx + 1].title})
              </button>
            )}
          </div>
        </div>
      ) : (
        <>
          <div className="discovery-prompt-card">
            <span className="discovery-bowl-tag">
              <Clock
                size={14}
                weight="duotone"
                aria-hidden="true"
                style={{ verticalAlign: "middle", marginRight: "4px" }}
              />
              Reloj {roundIdx + 1} de {rounds.length}
            </span>

            <WoodenMontessoriClockSvg hour={round.hour} minute={round.minute} />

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
            className="discovery-trays discovery-trays--three"
            role="group"
            aria-label="Opciones de hora"
          >
            {round.options.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className="discovery-sound-card"
                onClick={() => handleChoose(opt.id, opt.label)}
              >
                {opt.emoji && (
                  <span className="discovery-tray-emoji" aria-hidden="true">
                    {opt.emoji}
                  </span>
                )}
                <strong>{opt.label}</strong>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
