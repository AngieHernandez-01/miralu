import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle, SpeakerHigh } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  MOVABLE_ALPHABET_WORDS,
  VOWEL_SET,
} from "../../montessori/montessori-curriculum-plus";

export function MovableAlphabetGame() {
  const [wordIdx, setWordIdx] = useState(0);
  const [built, setBuilt] = useState<string>("");
  const [feedback, setFeedback] = useState("Toca las letras de madera en orden para armar la palabra.");

  const entry = MOVABLE_ALPHABET_WORDS[wordIdx] ?? null;
  const done = wordIdx >= MOVABLE_ALPHABET_WORDS.length;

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

  const reset = () => {
    setWordIdx(0);
    setBuilt("");
    setFeedback("Toca las letras de madera en orden para armar la palabra.");
  };

  if (done || !entry) {
    return (
      <div className="discovery-game">
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Alfabeto móvil completado!</h3>
          <p>Formaste seis palabras reales con vocales azules y consonantes terracota.</p>
          <button type="button" className="btn-primary" onClick={reset}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Armar otra vez
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="discovery-game">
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
    </div>
  );
}
