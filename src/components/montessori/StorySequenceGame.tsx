import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle, SpeakerHigh } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  getScrambledStorySteps,
  isNextStoryStep,
  STORY_SEQUENCES,
  type StoryStep,
} from "../../montessori/montessori-math-pack";

export function StorySequenceGame() {
  const [storyIdx, setStoryIdx] = useState(0);
  const [placed, setPlaced] = useState<readonly StoryStep[]>([]);
  const [feedback, setFeedback] = useState(
    "Observa las escenas y elige qué ocurre primero en esta historia.",
  );

  const story = STORY_SEQUENCES[storyIdx] ?? STORY_SEQUENCES[0];
  const scrambledSteps = getScrambledStorySteps(story);
  const done = placed.length >= story.steps.length;

  const selectStory = (nextIdx: number) => {
    setStoryIdx(nextIdx);
    setPlaced([]);
    setFeedback("Observa las escenas y elige qué ocurre primero en esta historia.");
  };

  const chooseStep = (step: StoryStep) => {
    if (done) return;
    const placedIds = placed.map((item) => item.id);
    if (placedIds.includes(step.id)) return;

    if (isNextStoryStep(story, placedIds, step.id)) {
      setPlaced((prev) => [...prev, step]);
      setFeedback(step.narration);
      speakCalmSpanish(step.narration);
    } else {
      const nextStepNumber = placed.length + 1;
      const expected = story.steps.find((item) => item.order === nextStepNumber);
      const msg = expected
        ? `Antes pasa el paso ${nextStepNumber}: ${expected.label.toLowerCase()}.`
        : "Probemos con otra escena de la historia.";
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  const reset = () => {
    setPlaced([]);
    setFeedback("Observa las escenas y elige qué ocurre primero en esta historia.");
  };

  const listenFullStory = () => {
    const fullText = story.steps.map((step) => step.narration).join(" ");
    speakCalmSpanish(`${story.title}. ${fullText}`);
  };

  return (
    <div className="discovery-game">
      <div className="level-pills" role="group" aria-label="Elegir historia">
        {STORY_SEQUENCES.map((item, index) => (
          <button
            key={item.id}
            type="button"
            className={`level-pill${storyIdx === index ? " level-pill--active" : ""}`}
            onClick={() => selectStory(index)}
          >
            {item.emoji} {item.title}
          </button>
        ))}
      </div>

      <div className="discovery-prompt-card">
        <span className="discovery-bowl-tag">
          {story.title} ({placed.length} de {story.steps.length})
        </span>

        <div className="discovery-tray-pills">
          {story.steps.map((slot) => {
            const found = placed.find((item) => item.order === slot.order);
            return (
              <span key={slot.id} className="discovery-token">
                <span aria-hidden="true">{found ? found.emoji : "○"}</span>
                <small>{found ? found.label : `Paso ${slot.order}`}</small>
              </span>
            );
          })}
        </div>

        <button
          type="button"
          className="btn-secondary btn-sm"
          onClick={() =>
            done
              ? listenFullStory()
              : speakCalmSpanish(
                  `${story.title}. ¿Qué ocurre en el paso ${placed.length + 1}?`,
                )
          }
        >
          <SpeakerHigh size={16} weight="duotone" aria-hidden="true" />
          {done ? "Escuchar historia completa" : "Escuchar consigna"}
        </button>

        <p className="discovery-feedback" role="status" aria-live="polite">
          {feedback}
        </p>
      </div>

      {done ? (
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Historia ordenada con calma!</h3>
          <p>Seguiste cada momento de «{story.title}» de principio a fin.</p>
          <button type="button" className="btn-primary" onClick={reset}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Ordenar otra vez
          </button>
        </div>
      ) : (
        <div
          className={`discovery-trays ${
            story.steps.length === 3 ? "discovery-trays--three" : "discovery-trays--two"
          }`}
        >
          {scrambledSteps.map((step) => {
            const used = placed.some((item) => item.id === step.id);
            return (
              <button
                key={step.id}
                type="button"
                className={`discovery-sound-card${used ? " discovery-slot--placed" : ""}`}
                disabled={used}
                onClick={() => chooseStep(step)}
              >
                <span className="discovery-tray-emoji" aria-hidden="true">
                  {step.emoji}
                </span>
                <strong>{step.label}</strong>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
