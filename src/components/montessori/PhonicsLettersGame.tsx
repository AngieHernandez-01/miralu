import { useCallback, useState } from "react";
import { SpeakerHigh, Sparkle } from "@phosphor-icons/react";
import { usePointerDrag } from "../../hooks/usePointerDrag";
import { speakCalmSpanish, useSpeechAvailable } from "../../montessori/calm-speech";
import {
  checkPhonicsAnswer,
  PHONICS_LEVELS,
} from "../../montessori/montessori-curriculum";
import { PhonicsArtSvg } from "./NatureSymbols";

export function PhonicsLettersGame() {
  const speechAvailable = useSpeechAvailable();
  const [levelIndex, setLevelIndex] = useState(0);
  const [roundIndex, setRoundIndex] = useState(0);
  const [solved, setSolved] = useState(false);
  const [hint, setHint] = useState<string | null>(null);

  const level = PHONICS_LEVELS[levelIndex];
  const round = level.rounds[roundIndex];

  const attemptLetter = useCallback(
    (letter: string) => {
      if (checkPhonicsAnswer(round, letter)) {
        setSolved(true);
        setHint(null);
        speakCalmSpanish(`${round.letter}. ${round.word.toLowerCase()}`);
      } else {
        setHint(`Pronuncia "${round.word}" despacito y escucha con qué letra empieza.`);
      }
    },
    [round],
  );

  const resolveDropTarget = useCallback((x: number, y: number) => {
    const over = document
      .elementsFromPoint(x, y)
      .some((el) => el.closest("[data-letter-slot]"));
    return over ? "slot" : null;
  }, []);

  const { drag, hoverTarget, startDrag } = usePointerDrag<string, "slot">({
    resolveDropTarget,
    onDrop: (letter) => attemptLetter(letter),
    onTap: (letter) => attemptLetter(letter),
  });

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
            Escucha la palabra y arrastra la letra de madera con la que empieza.
          </p>
        </div>
        {speechAvailable && (
          <button
            type="button"
            className="btn-secondary btn-sm"
            aria-label={`Escuchar palabra ${round.word}`}
            onClick={() => speakCalmSpanish(round.word.toLowerCase())}
          >
            <SpeakerHigh size={18} weight="duotone" aria-hidden="true" />
            Escuchar
          </button>
        )}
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
            className={`letter-slot${solved ? " letter-slot--solved" : ""}${hoverTarget ? " shape-slot--hover" : ""}`}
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
            const isDragged = drag?.dragging && drag.payload === letter;
            return (
              <button
                key={letter}
                type="button"
                className={`wooden-letter-tile draggable-piece${isDragged ? " draggable-piece--ghost" : ""}`}
                aria-label={`Letra ${letter}`}
                onPointerDown={(event) => startDrag(letter, event)}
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
          {drag.payload}
        </div>
      )}
    </div>
  );
}
