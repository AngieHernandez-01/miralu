import { useState } from "react";
import {
  ArrowCounterClockwise,
  CheckCircle,
  SpeakerHigh,
} from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  GENTLE_SYLLABLE_WORDS,
  getSyllableChoices,
  isCorrectSecondSyllable,
  isCorrectSyllablePair,
  type SyllableLevel,
} from "../../montessori/montessori-language-pack";

const INITIAL_EASY_HINT = "Escucha la palabra y elige la segunda sílaba para completarla.";
const INITIAL_MEDIUM_HINT = "Toca primero la sílaba inicial y luego la sílaba final en orden.";

export function GentleSyllablesGame() {
  const [level, setLevel] = useState<SyllableLevel>("easy");
  const [idx, setIdx] = useState(0);
  const [pickedFirst, setPickedFirst] = useState<string | null>(null);
  const [feedback, setFeedback] = useState(INITIAL_EASY_HINT);

  const current = GENTLE_SYLLABLE_WORDS[idx] ?? null;
  const done = idx >= GENTLE_SYLLABLE_WORDS.length;

  const switchLevel = (nextLevel: SyllableLevel) => {
    setLevel(nextLevel);
    setIdx(0);
    setPickedFirst(null);
    setFeedback(nextLevel === "easy" ? INITIAL_EASY_HINT : INITIAL_MEDIUM_HINT);
  };

  const reset = () => {
    setIdx(0);
    setPickedFirst(null);
    setFeedback(level === "easy" ? INITIAL_EASY_HINT : INITIAL_MEDIUM_HINT);
  };

  const listenWord = () => {
    if (!current) return;
    const spoken = `${current.firstSyllable.toLowerCase()}... ${current.secondSyllable.toLowerCase()}. ${current.word.toLowerCase()}.`;
    speakCalmSpanish(spoken);
  };

  const handleEasyPick = (syllable: string) => {
    if (!current) return;
    if (isCorrectSecondSyllable(current.id, syllable)) {
      const msg = `¡Muy bien! ${current.firstSyllable} y ${current.secondSyllable} forman ${current.word.toLowerCase()}.`;
      setFeedback(msg);
      speakCalmSpanish(msg);
      setIdx((prev) => prev + 1);
    } else {
      const msg = `Escuchemos despacito: ${current.firstSyllable.toLowerCase()}... ¿con qué sílaba termina ${current.word.toLowerCase()}?`;
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  const handleMediumPick = (syllable: string) => {
    if (!current) return;

    if (pickedFirst === null) {
      setPickedFirst(syllable);
      const msg = `Elegiste ${syllable}. Ahora toca la segunda sílaba.`;
      setFeedback(msg);
      speakCalmSpanish(syllable.toLowerCase());
      return;
    }

    if (isCorrectSyllablePair(current.id, pickedFirst, syllable)) {
      const msg = `¡Excelente! ${current.firstSyllable} más ${current.secondSyllable} dice ${current.word.toLowerCase()}.`;
      setFeedback(msg);
      speakCalmSpanish(msg);
      setPickedFirst(null);
      setIdx((prev) => prev + 1);
    } else {
      const msg = `Probemos otra vez con calma: ${current.word.toLowerCase()} empieza con ${current.firstSyllable.toLowerCase()}.`;
      setFeedback(msg);
      speakCalmSpanish(msg);
      setPickedFirst(null);
    }
  };

  const choices = current ? getSyllableChoices(current, level) : [];

  return (
    <div className="discovery-game">
      <div className="level-pills" role="group" aria-label="Nivel de sílabas suaves">
        <button
          type="button"
          className={`level-pill${level === "easy" ? " level-pill--active" : ""}`}
          aria-pressed={level === "easy"}
          onClick={() => switchLevel("easy")}
        >
          Fácil (2.ª sílaba)
        </button>
        <button
          type="button"
          className={`level-pill${level === "medium" ? " level-pill--active" : ""}`}
          aria-pressed={level === "medium"}
          onClick={() => switchLevel("medium")}
        >
          Medio (armar ambas)
        </button>
      </div>

      {done || !current ? (
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Qué lectura tan suave y atenta!</h3>
          <p>Uniste todas las sílabas con mucha calma.</p>
          <div className="discovery-tray-pills">
            <button type="button" className="btn-primary" onClick={reset}>
              <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
              Jugar otra vez
            </button>
            {level === "easy" && (
              <button
                type="button"
                className="btn-secondary"
                onClick={() => switchLevel("medium")}
              >
                Probar nivel Medio
              </button>
            )}
          </div>
        </div>
      ) : (
        <>
          <div className="discovery-prompt-card">
            <span className="discovery-bowl-tag">
              Palabra {idx + 1} de {GENTLE_SYLLABLE_WORDS.length}
            </span>
            <span className="discovery-active-emoji" aria-hidden="true">
              {current.emoji}
            </span>
            <strong>{current.clue}</strong>

            <div className="discovery-tray-pills" aria-label="Sílabas de la palabra">
              {level === "easy" ? (
                <>
                  <span className="discovery-token discovery-slot--placed">
                    {current.firstSyllable}
                  </span>
                  <span className="discovery-token" aria-hidden="true">
                    +
                  </span>
                  <span className="discovery-token">?</span>
                </>
              ) : (
                <>
                  <span
                    className={`discovery-token${pickedFirst ? " discovery-slot--placed" : ""}`}
                  >
                    {pickedFirst ?? "?"}
                  </span>
                  <span className="discovery-token" aria-hidden="true">
                    +
                  </span>
                  <span className="discovery-token">?</span>
                </>
              )}
            </div>

            <div className="discovery-tray-pills">
              <button
                type="button"
                className="btn-secondary btn-sm"
                onClick={listenWord}
              >
                <SpeakerHigh size={16} weight="duotone" aria-hidden="true" />
                Escuchar palabra
              </button>
              {level === "medium" && pickedFirst !== null && (
                <button
                  type="button"
                  className="btn-secondary btn-sm"
                  onClick={() => {
                    setPickedFirst(null);
                    setFeedback(INITIAL_MEDIUM_HINT);
                  }}
                >
                  <ArrowCounterClockwise size={16} weight="duotone" aria-hidden="true" />
                  Cambiar primera
                </button>
              )}
            </div>

            <p className="discovery-feedback" role="status" aria-live="polite">
              {feedback}
            </p>
          </div>

          <div
            className={`discovery-trays ${
              level === "easy" ? "discovery-trays--three" : "discovery-trays--two"
            }`}
          >
            {choices.map((syllable) => (
              <button
                key={syllable}
                type="button"
                className="discovery-sound-card"
                onClick={() =>
                  level === "easy"
                    ? handleEasyPick(syllable)
                    : handleMediumPick(syllable)
                }
              >
                <strong style={{ fontSize: "1.45rem", letterSpacing: "0.06em" }}>
                  {syllable}
                </strong>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
