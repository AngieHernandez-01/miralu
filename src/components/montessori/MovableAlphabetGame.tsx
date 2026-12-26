import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle, SpeakerHigh } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  MOVABLE_ALPHABET_LEVELS,
  VOWEL_SET,
} from "../../montessori/montessori-curriculum-plus";

export function MovableAlphabetGame() {
  const [levelIndex, setLevelIndex] = useState(0);
  const [wordIdx, setWordIdx] = useState(0);
  const [built, setBuilt] = useState<string>("");
  const [feedback, setFeedback] = useState("Toca las letras de madera en orden para armar la palabra.");

  const level = MOVABLE_ALPHABET_LEVELS[levelIndex] ?? MOVABLE_ALPHABET_LEVELS[0];
  const entry = level.words[wordIdx] ?? null;
  const done = wordIdx >= level.words.length;

  const switchLevel = (nextLevel: number) => {
    setLevelIndex(nextLevel);
    setWordIdx(0);
    setBuilt("");
    setFeedback("Toca las letras de madera en orden para armar la palabra.");
  };

  const tapLetter = (letter: string) => {
    if (!entry || done) return;
    const expectedNext = entry.word[built.length];
    if (letter === expectedNext) {
      const nextBuilt = built + letter;
      setBuilt(nextBuilt);
      if (nextBuilt === entry.word) {
        const msg = `¡Muy bien! Armaste la palabra ${entry.word.toLowerCase()}.`;
        setFeedback(msg);
        speakCalmSpanish(msg);
        setTimeout(() => {
          setWordIdx((i) => i + 1);
          setBuilt("");
          setFeedback("Toca las letras de madera en orden para armar la palabra.");
        }, 700);
      } else {
        setFeedback(`¡Sí! Sigue con la próxima letra de ${entry.word}.`);
        speakCalmSpanish(letter.toLowerCase());
      }
    } else {
      const msg = `Escucha el sonido: la siguiente letra es la ${expectedNext}.`;
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  const reset = () => switchLevel(levelIndex);

  return (
    <div className="discovery-game">
      <div className="level-pills" role="group" aria-label="Elegir nivel del alfabeto móvil">
        {MOVABLE_ALPHABET_LEVELS.map((lvl) => (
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

      {done || !entry ? (
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Alfabeto móvil completado!</h3>
          <p>Formaste todas las palabras de este nivel con vocales azules y consonantes terracota.</p>
          <div className="discovery-choice-row">
            <button type="button" className="btn-secondary" onClick={reset}>
              <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
              Armar otra vez
            </button>
            {levelIndex < MOVABLE_ALPHABET_LEVELS.length - 1 && (
              <button type="button" className="btn-primary" onClick={() => switchLevel(levelIndex + 1)}>
                Siguiente nivel
              </button>
            )}
          </div>
        </div>
      ) : (
        <>
          <div className="discovery-prompt-card">
            <span className="discovery-active-emoji" aria-hidden="true">
              {entry.emoji}
            </span>
            <p className="field-hint">{entry.hint}</p>
            <button
              type="button"
              className="btn-secondary btn-sm"
              onClick={() => speakCalmSpanish(entry.word.toLowerCase())}
            >
              <SpeakerHigh size={16} weight="duotone" aria-hidden="true" />
              Escuchar palabra
            </button>

            <div className="movable-word-slots" aria-label="Palabra en construcción">
              {entry.word.split("").map((ch, idx) => {
                const filled = idx < built.length;
                const isVowel = VOWEL_SET.has(ch);
                return (
                  <span
                    key={`${entry.id}-${idx}`}
                    className={`movable-slot${filled ? " movable-slot--filled" : ""}${isVowel ? " movable-letter--vowel" : " movable-letter--consonant"}`}
                  >
                    {filled ? ch : "·"}
                  </span>
                );
              })}
            </div>

            <p className="discovery-feedback" role="status" aria-live="polite">
              {feedback}
            </p>
          </div>

          <div className="discovery-tray-bar" role="group" aria-label="Caja de letras Montessori">
            {entry.letterPool.map((letter, idx) => {
              const isVowel = VOWEL_SET.has(letter);
              return (
                <button
                  key={`${entry.id}-${letter}-${idx}`}
                  type="button"
                  className={`movable-tile${isVowel ? " movable-letter--vowel" : " movable-letter--consonant"}`}
                  onClick={() => tapLetter(letter)}
                >
                  {letter}
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
