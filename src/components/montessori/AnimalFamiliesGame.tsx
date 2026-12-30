import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle, SpeakerHigh } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  ANIMAL_FAMILIES,
  ANIMAL_FAMILY_LEVELS,
  isCorrectAnimalFamily,
} from "../../montessori/montessori-music-nature-pack";

export function AnimalFamiliesGame() {
  const [levelIdx, setLevelIdx] = useState(0);
  const [idx, setIdx] = useState(0);
  const [feedback, setFeedback] = useState("Observa a la cría y acompaña a cada animalito con su familia.");

  const level = ANIMAL_FAMILY_LEVELS[levelIdx] ?? ANIMAL_FAMILY_LEVELS[0];
  const current = level.items[idx] ?? null;
  const done = idx >= level.items.length;

  const switchLevel = (nextIdx: number) => {
    setLevelIdx(nextIdx);
    setIdx(0);
    setFeedback("Observa a la cría y acompaña a cada animalito con su familia.");
  };

  const choose = (adultId: string) => {
    if (!current) return;
    if (isCorrectAnimalFamily(current, adultId)) {
      setFeedback(current.fact);
      speakCalmSpanish(current.fact);
      setIdx((i) => i + 1);
    } else {
      const msg = `Pensemos con calma: ¿cuál es la familia del ${current.babyLabel.toLowerCase()}?`;
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  return (
    <div className="discovery-game">
      <div className="level-pills" role="group" aria-label="Nivel de Mamás, papás y crías">
        {ANIMAL_FAMILY_LEVELS.map((lvl) => (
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
          <h3>¡Todas las familias juntas!</h3>
          <p>Acompañaste a cada cría con su mamá y su familia con mucho cariño.</p>
          <button type="button" className="btn-primary" onClick={() => switchLevel(levelIdx)}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Jugar otra vez
          </button>
        </div>
      ) : (
        <>
          <div className="discovery-prompt-card">
            <span className="discovery-bowl-tag">
              Cría {idx + 1} de {level.items.length}
            </span>
            <span className="discovery-active-emoji" aria-hidden="true">
              {current.babyEmoji}
            </span>
            <strong>¿Cuál es la familia del {current.babyLabel}?</strong>
            <button
              type="button"
              className="btn-secondary btn-sm"
              onClick={() => speakCalmSpanish(`¿Cuál es la familia del ${current.babyLabel}?`)}
            >
              <SpeakerHigh size={16} weight="duotone" aria-hidden="true" />
              Escuchar pregunta
            </button>
            <p className="discovery-feedback" role="status" aria-live="polite">
              {feedback}
            </p>
          </div>

          <div className="discovery-trays discovery-trays--three">
            {current.optionAdultIds.map((adultId) => {
              const found = ANIMAL_FAMILIES.find((a) => a.adultId === adultId);
              if (!found) return null;
              return (
                <button
                  key={adultId}
                  type="button"
                  className="discovery-sound-card"
                  onClick={() => choose(adultId)}
                >
                  <span className="discovery-tray-emoji" aria-hidden="true">
                    {found.adultEmoji}
                  </span>
                  <strong>{found.adultLabel}</strong>
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
