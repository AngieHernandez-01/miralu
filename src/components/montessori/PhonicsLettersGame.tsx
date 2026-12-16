import { useEffect, useState } from "react";
import { Sparkle } from "@phosphor-icons/react";
import {
  checkPhonicsAnswer,
  PHONICS_LEVELS,
} from "../../montessori/montessori-curriculum";
import { PhonicsArtSvg } from "./NatureSymbols";

interface LetterDrag {
  letter: string;
  x: number;
  y: number;
  startX: number;
  startY: number;
  dragging: boolean;
}

export function PhonicsLettersGame() {
  const [levelIndex, setLevelIndex] = useState(0);
  const [roundIndex, setRoundIndex] = useState(0);
  const [solved, setSolved] = useState(false);
  const [hint, setHint] = useState<string | null>(null);
  const [drag, setDrag] = useState<LetterDrag | null>(null);
  const [hoverSlot, setHoverSlot] = useState(false);

  const level = PHONICS_LEVELS[levelIndex];
  const round = level.rounds[roundIndex];

  const attemptLetter = (letter: string) => {
    if (checkPhonicsAnswer(round, letter)) {
      setSolved(true);
      setHint(null);
    } else {
      setHint(`Pronuncia "${round.word}" despacito y escucha con qué letra empieza.`);
    }
  };

  useEffect(() => {
    if (!drag) return;

    const isOverSlot = (x: number, y: number) =>
      document.elementsFromPoint(x, y).some((el) => el.closest("[data-letter-slot]"));

    const handleMove = (event: PointerEvent) => {
      const moved =
        drag.dragging ||
        Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) > 6;
      setDrag((prev) =>
        prev ? { ...prev, x: event.clientX, y: event.clientY, dragging: moved } : null,
      );
      if (moved) setHoverSlot(isOverSlot(event.clientX, event.clientY));
    };

    const handleUp = (event: PointerEvent) => {
      if (drag.dragging) {
        if (isOverSlot(event.clientX, event.clientY)) attemptLetter(drag.letter);
      } else {
        attemptLetter(drag.letter);
      }
      setDrag(null);
      setHoverSlot(false);
    };

    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerup", handleUp);
    window.addEventListener("pointercancel", handleUp);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerup", handleUp);
      window.removeEventListener("pointercancel", handleUp);
    };
  }, [drag, round]);

  const switchLevel = (idx: number) => {
    setLevelIndex(idx);
    setRoundIndex(0);
    setSolved(false);
    setHint(null);
  };

  const nextRound = () => {
    if (roundIndex < level.rounds.length - 1) {
      setRoundIndex(roundIndex + 1);
      setSolved(false);
      setHint(null);
    } else if (levelIndex < PHONICS_LEVELS.length - 1) {
      switchLevel(levelIndex + 1);
    } else {
      setRoundIndex(0);
      setSolved(false);
      setHint(null);
    }
  };

  return (
    <div className="montessori-board">
      <div className="montessori-board-head">
        <div>
          <h3>Vocales y letras</h3>
          <p className="child-subtitle">
            Arrastra la letra de madera con la que empieza esta palabra.
          </p>
        </div>
      </div>

      <div className="level-pills" role="group" aria-label="Nivel de letras">
        {PHONICS_LEVELS.map((lvl) => (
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

      <div className="phonics-stage">
        <PhonicsArtSvg art={round.art} />
        <div className="phonics-word-display">
          <span
            data-letter-slot="true"
            className={`letter-slot${solved ? " letter-slot--solved" : ""}${hoverSlot ? " shape-slot--hover" : ""}`}
          >
            {solved ? round.letter : "_"}
          </span>
          <span className="phonics-word-rest">{round.rest}</span>
        </div>
      </div>

      {hint && (
        <p className="montessori-hint" role="status" aria-live="polite">
          {hint}
        </p>
      )}

      {solved ? (
        <div className="activity-celebration" role="status" aria-live="polite">
          <div className="activity-celebration-icon" aria-hidden="true">
            <Sparkle size={28} weight="duotone" />
          </div>
          <div className="celebration-copy">
            <p className="activity-celebration-kicker">¡{round.word}!</p>
            <p className="activity-celebration-text">
              Empieza con la letra <strong>{round.letter}</strong>.
            </p>
          </div>
          <button type="button" className="btn-primary" onClick={nextRound}>
            Siguiente palabra
          </button>
        </div>
      ) : (
        <div className="letter-choices" role="group" aria-label="Letras de madera">
          {round.choices.map((letter) => {
            const isDragged = drag?.dragging && drag.letter === letter;
            return (
              <button
                key={letter}
                type="button"
                className={`wooden-letter-tile draggable-piece${isDragged ? " draggable-piece--ghost" : ""}`}
                aria-label={`Letra ${letter}`}
                onPointerDown={(event) => {
                  event.preventDefault();
                  setDrag({
                    letter,
                    x: event.clientX,
                    y: event.clientY,
                    startX: event.clientX,
                    startY: event.clientY,
                    dragging: false,
                  });
                }}
              >
                {letter}
              </button>
            );
          })}
        </div>
      )}

      {drag?.dragging && (
        <div
          className="floating-drag-letter"
          style={{ left: drag.x, top: drag.y }}
          aria-hidden="true"
        >
          {drag.letter}
        </div>
      )}
    </div>
  );
}
