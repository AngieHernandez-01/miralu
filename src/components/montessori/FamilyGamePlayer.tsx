import { useMemo, useState } from "react";
import {
  ArrowCounterClockwise,
  CheckCircle,
  SpeakerHigh,
  Sparkle,
} from "@phosphor-icons/react";
import type {
  FamilyBasketsGame,
  FamilyGame,
  FamilyPairsGame,
  FamilyQuizGame,
} from "../../games-repository";

function speakCalmSpanish(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "es-ES";
    utterance.rate = 0.88;
    utterance.pitch = 1.05;
    window.speechSynthesis.speak(utterance);
  } catch {
    // Speech synthesis is optional
  }
}

function QuizPlayer({ game }: { game: FamilyQuizGame }) {
  const [index, setIndex] = useState(0);
  const [feedback, setFeedback] = useState<"idle" | "retry" | "correct">("idle");
  const [selectedWrongId, setSelectedWrongId] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);

  const current = game.questions[index];

  function handlePick(optionId: string) {
    if (feedback === "correct") return;
    if (optionId === current.correctOptionId) {
      setFeedback("correct");
      setSelectedWrongId(null);
      window.setTimeout(() => {
        if (index + 1 >= game.questions.length) {
          setFinished(true);
        } else {
          setIndex((prev) => prev + 1);
          setFeedback("idle");
        }
      }, 900);
    } else {
      setFeedback("retry");
      setSelectedWrongId(optionId);
    }
  }

  function restart() {
    setIndex(0);
    setFeedback("idle");
    setSelectedWrongId(null);
    setFinished(false);
  }

  if (finished) {
    return (
      <div className="family-game-celebration" role="status" aria-live="polite">
        <span className="family-game-celebration-icon" aria-hidden="true">
          <Sparkle size={42} weight="duotone" />
        </span>
        <h3>¡Muy bien!</h3>
        <p>Terminaste todas las preguntas de «{game.title}» con mucha calma.</p>
        <button type="button" className="btn-primary btn-lg" onClick={restart}>
          <ArrowCounterClockwise size={20} weight="bold" aria-hidden="true" />
          Jugar otra vez
        </button>
      </div>
    );
  }

  return (
    <div className="family-player-stage">
      <div className="family-player-progress">
        <span>
          Pregunta {index + 1} de {game.questions.length}
        </span>
        <button
          type="button"
          className="btn-secondary btn-sm"
          onClick={() => speakCalmSpanish(current.prompt)}
        >
          <SpeakerHigh size={18} weight="duotone" aria-hidden="true" />
          Escuchar
        </button>
      </div>

      <h3 className="family-quiz-prompt">{current.prompt}</h3>

      <div className="family-quiz-options">
        {current.options.map((opt) => {
          const isCorrectNow =
            feedback === "correct" && opt.id === current.correctOptionId;
          const isGentleRetry = feedback === "retry" && selectedWrongId === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              className={`family-quiz-option${isCorrectNow ? " family-quiz-option--correct" : ""}${isGentleRetry ? " family-quiz-option--retry" : ""}`}
              onClick={() => handlePick(opt.id)}
            >
              <span className="family-option-emoji" aria-hidden="true">
                {opt.emoji}
              </span>
              <span className="family-option-label">{opt.label}</span>
              {isCorrectNow && (
                <CheckCircle size={24} weight="fill" aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>

      {feedback === "retry" && (
        <p className="family-gentle-hint" role="status" aria-live="polite">
          Casi, intenta con otra tarjeta.
        </p>
      )}
      {feedback === "correct" && (
        <p className="family-gentle-hint family-gentle-hint--ok" role="status" aria-live="polite">
          ¡Excelente! Esa es la respuesta.
        </p>
      )}
    </div>
  );
}

function PairsPlayer({ game }: { game: FamilyPairsGame }) {
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [gentleHint, setGentleHint] = useState<string | null>(null);

  // Deterministic order shift so right column isn't identically aligned with left
  const rightItems = useMemo(() => {
    const arr = [...game.pairs];
    if (arr.length > 1) {
      return [...arr.slice(1), arr[0]];
    }
    return arr;
  }, [game.pairs]);

  const allMatched = matchedIds.length === game.pairs.length;

  function handleSelectLeft(pairId: string) {
    if (matchedIds.includes(pairId)) return;
    setSelectedLeft(pairId);
    setGentleHint(null);
    const pair = game.pairs.find((p) => p.id === pairId);
    if (pair) speakCalmSpanish(pair.leftLabel);
  }

  function handleSelectRight(pairId: string) {
    if (matchedIds.includes(pairId)) return;
    if (!selectedLeft) {
      setGentleHint("Primero toca una tarjeta de la izquierda.");
      return;
    }
    if (selectedLeft === pairId) {
      setMatchedIds((prev) => [...prev, pairId]);
      setSelectedLeft(null);
      setGentleHint(null);
    } else {
      setGentleHint("Esa es otra pareja. Prueba con otra tarjeta.");
    }
  }

  function restart() {
    setSelectedLeft(null);
    setMatchedIds([]);
    setGentleHint(null);
  }

  if (allMatched) {
    return (
      <div className="family-game-celebration" role="status" aria-live="polite">
        <span className="family-game-celebration-icon" aria-hidden="true">
          <Sparkle size={42} weight="duotone" />
        </span>
        <h3>¡Todas las parejas unidas!</h3>
        <p>Encontraste cada pareja de «{game.title}».</p>
        <button type="button" className="btn-primary btn-lg" onClick={restart}>
          <ArrowCounterClockwise size={20} weight="bold" aria-hidden="true" />
          Jugar otra vez
        </button>
      </div>
    );
  }

  return (
    <div className="family-player-stage">
      <div className="family-player-progress">
        <span>
          Parejas encontradas: {matchedIds.length} de {game.pairs.length}
        </span>
        <span className="field-hint">Toca una tarjeta de cada lado para unirlas</span>
      </div>

      <div className="family-pairs-board">
        <div className="family-pairs-col">
          {game.pairs.map((pair) => {
            const matched = matchedIds.includes(pair.id);
            const selected = selectedLeft === pair.id;
            return (
              <button
                key={`left-${pair.id}`}
                type="button"
                disabled={matched}
                className={`family-pair-card${selected ? " family-pair-card--selected" : ""}${matched ? " family-pair-card--matched" : ""}`}
                onClick={() => handleSelectLeft(pair.id)}
              >
                <span className="family-option-emoji" aria-hidden="true">
                  {pair.leftEmoji}
                </span>
                <span className="family-option-label">{pair.leftLabel}</span>
                {matched && <CheckCircle size={22} weight="fill" aria-hidden="true" />}
              </button>
            );
          })}
        </div>

        <div className="family-pairs-col">
          {rightItems.map((pair) => {
            const matched = matchedIds.includes(pair.id);
            return (
              <button
                key={`right-${pair.id}`}
                type="button"
                disabled={matched}
                className={`family-pair-card${matched ? " family-pair-card--matched" : ""}`}
                onClick={() => handleSelectRight(pair.id)}
              >
                <span className="family-option-emoji" aria-hidden="true">
                  {pair.rightEmoji}
                </span>
                <span className="family-option-label">{pair.rightLabel}</span>
                {matched && <CheckCircle size={22} weight="fill" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      </div>

      {gentleHint && (
        <p className="family-gentle-hint" role="status" aria-live="polite">
          {gentleHint}
        </p>
      )}
    </div>
  );
}

function BasketsPlayer({ game }: { game: FamilyBasketsGame }) {
  const [index, setIndex] = useState(0);
  const [feedback, setFeedback] = useState<"idle" | "retry" | "correct">("idle");
  const [finished, setFinished] = useState(false);

  const current = game.items[index];

  function handleChooseBasket(basket: "A" | "B") {
    if (feedback === "correct") return;
    if (current.basket === basket) {
      setFeedback("correct");
      window.setTimeout(() => {
        if (index + 1 >= game.items.length) {
          setFinished(true);
        } else {
          setIndex((prev) => prev + 1);
          setFeedback("idle");
        }
      }, 750);
    } else {
      setFeedback("retry");
    }
  }

  function restart() {
    setIndex(0);
    setFeedback("idle");
    setFinished(false);
  }

  if (finished) {
    return (
      <div className="family-game-celebration" role="status" aria-live="polite">
        <span className="family-game-celebration-icon" aria-hidden="true">
          <Sparkle size={42} weight="duotone" />
        </span>
        <h3>¡Todo ordenado!</h3>
        <p>Clasificaste todas las fichas de «{game.title}».</p>
        <button type="button" className="btn-primary btn-lg" onClick={restart}>
          <ArrowCounterClockwise size={20} weight="bold" aria-hidden="true" />
          Jugar otra vez
        </button>
      </div>
    );
  }

  return (
    <div className="family-player-stage">
      <div className="family-player-progress">
        <span>
          Ficha {index + 1} de {game.items.length}
        </span>
        <button
          type="button"
          className="btn-secondary btn-sm"
          onClick={() => speakCalmSpanish(current.label)}
        >
          <SpeakerHigh size={18} weight="duotone" aria-hidden="true" />
          Escuchar
        </button>
      </div>

      <div className={`family-basket-token${feedback === "correct" ? " family-basket-token--ok" : ""}`}>
        <span className="family-token-emoji" aria-hidden="true">
          {current.emoji}
        </span>
        <strong className="family-token-label">{current.label}</strong>
      </div>

      <p className="field-hint" style={{ textAlign: "center" }}>
        ¿En cuál canasta va?
      </p>

      <div className="family-baskets-row">
        <button
          type="button"
          className="family-basket-btn"
          onClick={() => handleChooseBasket("A")}
        >
          <span className="family-option-emoji" aria-hidden="true">
            {game.basketA.emoji}
          </span>
          <strong>{game.basketA.label}</strong>
        </button>
        <button
          type="button"
          className="family-basket-btn"
          onClick={() => handleChooseBasket("B")}
        >
          <span className="family-option-emoji" aria-hidden="true">
            {game.basketB.emoji}
          </span>
          <strong>{game.basketB.label}</strong>
        </button>
      </div>

      {feedback === "retry" && (
        <p className="family-gentle-hint" role="status" aria-live="polite">
          Prueba en la otra canasta.
        </p>
      )}
      {feedback === "correct" && (
        <p className="family-gentle-hint family-gentle-hint--ok" role="status" aria-live="polite">
          ¡Muy bien! Ahí es su lugar.
        </p>
      )}
    </div>
  );
}

export function FamilyGamePlayer({ game }: { game: FamilyGame }) {
  return (
    <div className="montessori-activity-shell">
      <div className="montessori-activity-header">
        <h2>{game.title}</h2>
        {game.description && <p>{game.description}</p>}
      </div>
      {game.kind === "quiz" && <QuizPlayer game={game} />}
      {game.kind === "pairs" && <PairsPlayer game={game} />}
      {game.kind === "baskets" && <BasketsPlayer game={game} />}
    </div>
  );
}
