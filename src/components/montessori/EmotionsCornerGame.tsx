import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle, Heart, SpeakerHigh } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  EMOTION_CARDS,
  EMOTION_SCENARIOS,
  isCorrectEmotionForScenario,
  isHelpfulComfortAction,
  type ComfortOption,
  type EmotionCard,
} from "../../montessori/montessori-life-pack";

type ScenarioPhase = "recognize" | "comfort" | "ready-next";

export function EmotionsCornerGame() {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [phase, setPhase] = useState<ScenarioPhase>("recognize");
  const [feedback, setFeedback] = useState(
    "Escucha la historia y elige cómo se siente cada amigo.",
  );

  const scenario = EMOTION_SCENARIOS[scenarioIdx] ?? null;
  const allDone = scenarioIdx >= EMOTION_SCENARIOS.length;

  const matchedEmotion: EmotionCard | undefined = scenario
    ? EMOTION_CARDS.find((card) => card.id === scenario.emotionId)
    : undefined;

  const emotionChoices: readonly EmotionCard[] = scenario
    ? scenario.emotionChoices
        .map((id) => EMOTION_CARDS.find((card) => card.id === id))
        .filter((card): card is EmotionCard => card !== undefined)
    : [];

  const handleSelectEmotion = (card: EmotionCard) => {
    if (!scenario || phase !== "recognize") return;

    if (isCorrectEmotionForScenario(scenario.id, card.id)) {
      const msg = `¡Sí! ${scenario.character} siente ${card.label.toLowerCase()}. ¿Cómo podemos acompañar este momento?`;
      setPhase("comfort");
      setFeedback(msg);
      speakCalmSpanish(msg);
    } else {
      const msg = `Escuchemos otra vez lo que pasó con ${scenario.character}. ¿Qué emoción se parece más?`;
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  const handleSelectComfort = (option: ComfortOption) => {
    if (!scenario || phase !== "comfort") return;

    if (isHelpfulComfortAction(scenario.id, option.id)) {
      const msg = `${option.response} ${scenario.affirmation}`;
      setPhase("ready-next");
      setFeedback(msg);
      speakCalmSpanish(msg);
    } else {
      setFeedback(option.response);
      speakCalmSpanish(option.response);
    }
  };

  const handleNext = () => {
    const nextIdx = scenarioIdx + 1;
    setScenarioIdx(nextIdx);
    setPhase("recognize");
    const nextScenario = EMOTION_SCENARIOS[nextIdx];
    if (nextScenario) {
      setFeedback("Escucha la historia y elige cómo se siente cada amigo.");
      speakCalmSpanish(nextScenario.situation);
    }
  };

  const reset = () => {
    setScenarioIdx(0);
    setPhase("recognize");
    setFeedback("Escucha la historia y elige cómo se siente cada amigo.");
  };

  if (allDone || !scenario) {
    return (
      <div className="discovery-game">
        <div className="three-period-done">
          <Heart size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Qué corazón tan atento!</h3>
          <p>Reconociste la alegría, la tristeza, el enojo, el miedo y la calma con cariño.</p>
          <button type="button" className="btn-primary" onClick={reset}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Explorar otra vez
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="discovery-game">
      <div
        className="discovery-prompt-card"
        style={
          phase !== "recognize" && matchedEmotion
            ? { backgroundColor: matchedEmotion.tint }
            : undefined
        }
      >
        <span className="discovery-bowl-tag">
          Historia {scenarioIdx + 1} de {EMOTION_SCENARIOS.length}
          {phase !== "recognize" && matchedEmotion
            ? ` · ${matchedEmotion.emoji} ${matchedEmotion.label}`
            : ""}
        </span>
        <span className="discovery-active-emoji" aria-hidden="true">
          {scenario.emoji}
        </span>
        <strong>{scenario.situation}</strong>
        <button
          type="button"
          className="btn-secondary btn-sm"
          onClick={() => speakCalmSpanish(scenario.situation)}
        >
          <SpeakerHigh size={16} weight="duotone" aria-hidden="true" />
          Escuchar historia
        </button>

        <p className="discovery-feedback" role="status" aria-live="polite">
          {feedback}
        </p>

        {phase === "ready-next" && (
          <button type="button" className="btn-primary" onClick={handleNext}>
            <CheckCircle size={18} weight="duotone" aria-hidden="true" />
            {scenarioIdx + 1 < EMOTION_SCENARIOS.length ? "Siguiente historia" : "Terminar"}
          </button>
        )}
      </div>

      {phase === "recognize" && (
        <div className="discovery-trays discovery-trays--three">
          {emotionChoices.map((card) => (
            <button
              key={card.id}
              type="button"
              className="discovery-sound-card"
              onClick={() => handleSelectEmotion(card)}
            >
              <span className="discovery-tray-emoji" aria-hidden="true">
                {card.emoji}
              </span>
              <strong>{card.label}</strong>
            </button>
          ))}
        </div>
      )}

      {phase === "comfort" && (
        <div className="discovery-trays discovery-trays--two">
          {scenario.comfortOptions.map((option) => (
            <button
              key={option.id}
              type="button"
              className="discovery-sound-card"
              onClick={() => handleSelectComfort(option)}
            >
              <span className="discovery-tray-emoji" aria-hidden="true">
                {option.emoji}
              </span>
              <strong>{option.label}</strong>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
