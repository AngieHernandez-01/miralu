import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle, SpeakerHigh } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  FOOD_CHAINS,
  getScrambledFoodChainSteps,
  isNextFoodChainStep,
  type FoodChainStep,
} from "../../montessori/montessori-science-pack";

const INITIAL_FEEDBACK =
  "Descubre cómo se conecta la naturaleza paso a paso, comenzando siempre por el sol.";

export function FoodChainGame() {
  const [chainId, setChainId] = useState(FOOD_CHAINS[0].id);
  const [placed, setPlaced] = useState<readonly FoodChainStep[]>([]);
  const [feedback, setFeedback] = useState(INITIAL_FEEDBACK);

  const chain = FOOD_CHAINS.find((c) => c.id === chainId) ?? FOOD_CHAINS[0];
  const scrambledSteps = getScrambledFoodChainSteps(chain);
  const nextOrder = placed.length + 1;
  const done = placed.length >= chain.steps.length;

  const switchChain = (nextChainId: string) => {
    setChainId(nextChainId);
    setPlaced([]);
    const nextChain = FOOD_CHAINS.find((c) => c.id === nextChainId);
    const msg = nextChain
      ? `Ahora exploremos «${nextChain.title}». ¿Qué ocurre primero?`
      : INITIAL_FEEDBACK;
    setFeedback(msg);
  };

  const choose = (step: FoodChainStep) => {
    if (done || placed.some((p) => p.id === step.id)) return;
    if (isNextFoodChainStep(chain.id, placed.length, step.id)) {
      setPlaced((prev) => [...prev, step]);
      const msg = `${step.label}: ${step.explanation}`;
      setFeedback(msg);
      speakCalmSpanish(msg);
    } else {
      const expected = chain.steps.find((s) => s.order === nextOrder);
      const msg = expected
        ? `Observemos con calma: el paso ${nextOrder} es ${expected.label.toLowerCase()}.`
        : "Prueba con otro paso de la naturaleza.";
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  const reset = () => {
    setPlaced([]);
    setFeedback(INITIAL_FEEDBACK);
  };

  return (
    <div className="discovery-game">
      <div className="level-pills" role="tablist" aria-label="Cadenas de la naturaleza">
        {FOOD_CHAINS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={chain.id === item.id}
            className={`level-pill${chain.id === item.id ? " level-pill--active" : ""}`}
            onClick={() => switchChain(item.id)}
          >
            {item.title}
          </button>
        ))}
      </div>

      <div className="discovery-prompt-card">
        <span className="discovery-bowl-tag">
          {chain.title} ({placed.length} de {chain.steps.length})
        </span>
        <div className="discovery-tray-pills">
          {chain.steps.map((slot) => {
            const found = placed.find((p) => p.order === slot.order);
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
          onClick={() => speakCalmSpanish(feedback)}
        >
          <SpeakerHigh size={16} weight="duotone" aria-hidden="true" />
          Escuchar explicación
        </button>
        <p className="discovery-feedback" role="status" aria-live="polite">
          {feedback}
        </p>
      </div>

      {done ? (
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Cadena de la naturaleza completa!</h3>
          <p>En el jardín y el campo, cada ser vivo ayuda al siguiente con armonía.</p>
          <button type="button" className="btn-primary" onClick={reset}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Armar otra vez
          </button>
        </div>
      ) : (
        <div className="discovery-trays discovery-trays--two">
          {scrambledSteps.map((step) => {
            const used = placed.some((p) => p.id === step.id);
            return (
              <button
                key={step.id}
                type="button"
                className={`discovery-sound-card${used ? " discovery-slot--placed" : ""}`}
                disabled={used}
                onClick={() => choose(step)}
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
