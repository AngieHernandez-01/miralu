import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle, SpeakerHigh } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  ANIMAL_TRACKS_LEVELS,
  getAnimalTrackOptions,
  getAnimalTracksLevel,
  isCorrectAnimalTrack,
  type AnimalTrackId,
} from "../../montessori/montessori-garden-pack";

function AnimalTrackSvg({ trackId }: { trackId: AnimalTrackId }) {
  const fill = "#5C4738";
  return (
    <svg
      width="96"
      height="96"
      viewBox="0 0 96 96"
      role="img"
      aria-label="Huella ilustrada en la tierra"
      style={{ display: "block", margin: "0 auto" }}
    >
      <circle cx="48" cy="48" r="44" fill="#F4EDE1" stroke="#DFD4C0" strokeWidth="2" />
      {trackId === "duck" && (
        <path
          d="M48 72 L26 32 Q36 42 48 24 Q60 42 70 32 Z"
          fill={fill}
          stroke={fill}
          strokeWidth="3"
          strokeLinejoin="round"
        />
      )}
      {trackId === "bear" && (
        <g fill={fill}>
          <ellipse cx="48" cy="60" rx="20" ry="14" />
          <circle cx="26" cy="39" r="5.5" />
          <circle cx="36" cy="31" r="5.5" />
          <circle cx="48" cy="28" r="5.5" />
          <circle cx="60" cy="31" r="5.5" />
          <circle cx="70" cy="39" r="5.5" />
        </g>
      )}
      {trackId === "rabbit" && (
        <g fill={fill}>
          <ellipse cx="38" cy="60" rx="7" ry="15" />
          <ellipse cx="58" cy="60" rx="7" ry="15" />
          <circle cx="40" cy="33" r="6" />
          <circle cx="56" cy="27" r="6" />
        </g>
      )}
      {trackId === "bird" && (
        <g stroke={fill} strokeWidth="4.5" strokeLinecap="round">
          <line x1="48" y1="54" x2="48" y2="24" />
          <line x1="48" y1="54" x2="28" y2="34" />
          <line x1="48" y1="54" x2="68" y2="34" />
          <line x1="48" y1="54" x2="48" y2="74" />
        </g>
      )}
      {trackId === "deer" && (
        <g fill={fill}>
          <path d="M44 26 C32 34 30 62 43 72 C46 58 46 38 44 26 Z" />
          <path d="M52 26 C64 34 66 62 53 72 C50 58 50 38 52 26 Z" />
        </g>
      )}
      {trackId === "cat" && (
        <g fill={fill}>
          <ellipse cx="48" cy="58" rx="14" ry="11" />
          <circle cx="30" cy="43" r="5.5" />
          <circle cx="41" cy="33" r="5.5" />
          <circle cx="55" cy="33" r="5.5" />
          <circle cx="66" cy="43" r="5.5" />
        </g>
      )}
    </svg>
  );
}

export function AnimalTracksGame() {
  const [levelIdx, setLevelIdx] = useState(0);
  const [idx, setIdx] = useState(0);
  const [feedback, setFeedback] = useState("Observa la huella en el sendero y descubre qué animal pasó por aquí.");

  const level = getAnimalTracksLevel(levelIdx);
  const current = level.tracks[idx] ?? null;
  const done = idx >= level.tracks.length;

  const switchLevel = (nextIdx: number) => {
    setLevelIdx(nextIdx);
    setIdx(0);
    setFeedback("Observa la huella en el sendero y descubre qué animal pasó por aquí.");
  };

  const choose = (candidateId: AnimalTrackId) => {
    if (!current) return;
    if (isCorrectAnimalTrack(current.id, candidateId)) {
      setFeedback(current.fact);
      speakCalmSpanish(current.fact);
      setIdx((i) => i + 1);
    } else {
      const msg = `Pista: ${current.clue}`;
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  return (
    <div className="discovery-game">
      <div className="level-pills" role="group" aria-label="Nivel de Huellas en el bosque">
        {ANIMAL_TRACKS_LEVELS.map((lvl) => (
          <button
            key={lvl.id}
            type="button"
            className={`level-pill${levelIdx === lvl.index ? " level-pill--active" : ""}`}
            aria-pressed={levelIdx === lvl.index}
            onClick={() => switchLevel(lvl.index)}
          >
            {lvl.label}
          </button>
        ))}
      </div>

      {done || !current ? (
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Excelente explorador del bosque!</h3>
          <p>Reconociste cada huella observando sus formas con mucha atención.</p>
          <button type="button" className="btn-primary" onClick={() => switchLevel(levelIdx)}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Rastrear otra vez
          </button>
        </div>
      ) : (
        <>
          <div className="discovery-prompt-card">
            <span className="discovery-bowl-tag">
              Huella {idx + 1} de {level.tracks.length}
            </span>
            <AnimalTrackSvg trackId={current.id} />
            <strong>¿De qué animal es esta huella?</strong>
            <button
              type="button"
              className="btn-secondary btn-sm"
              onClick={() => speakCalmSpanish(current.clue)}
            >
              <SpeakerHigh size={16} weight="duotone" aria-hidden="true" />
              Escuchar pista
            </button>
            <p className="discovery-feedback" role="status" aria-live="polite">
              {feedback}
            </p>
          </div>

          <div className="discovery-trays discovery-trays--three">
            {getAnimalTrackOptions(current).map((opt) => (
              <button
                key={opt.id}
                type="button"
                className="discovery-sound-card"
                onClick={() => choose(opt.id)}
              >
                <span className="discovery-tray-emoji" aria-hidden="true">
                  {opt.emoji}
                </span>
                <strong>{opt.label}</strong>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
