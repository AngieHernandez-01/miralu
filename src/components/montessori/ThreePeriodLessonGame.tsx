import { useState } from "react";
import { ArrowRight, CheckCircle, SpeakerHigh } from "@phosphor-icons/react";
import { speakCalmSpanish, useSpeechAvailable } from "../../montessori/calm-speech";
import {
  advancePeriodTwoSelection,
  createThreePeriodState,
  THREE_PERIOD_COLLECTIONS,
  type ThreePeriodCard,
} from "../../montessori/three-period-data";
import { EXTRA_THREE_PERIOD_DECKS } from "../../montessori/montessori-three-period-extra";
import { BATCH2_THREE_PERIOD_DECKS } from "../../montessori/montessori-three-period-batch2";
import { BATCH3_THREE_PERIOD_DECKS } from "../../montessori/montessori-three-period-batch3";

const ALL_THREE_PERIOD_COLLECTIONS = [
  ...THREE_PERIOD_COLLECTIONS,
  ...EXTRA_THREE_PERIOD_DECKS,
  ...BATCH2_THREE_PERIOD_DECKS,
  ...BATCH3_THREE_PERIOD_DECKS,
];

export function ThreePeriodLessonGame() {
  const speechAvailable = useSpeechAvailable();
  const [state, setState] = useState(() =>
    createThreePeriodState(ALL_THREE_PERIOD_COLLECTIONS[0].id),
  );
  const [feedback, setFeedback] = useState<string>(
    "Toca cada tarjeta para escuchar y conocer su nombre con calma.",
  );

  const collection =
    ALL_THREE_PERIOD_COLLECTIONS.find((c) => c.id === state.collectionId) ??
    ALL_THREE_PERIOD_COLLECTIONS[0];

  const selectCollection = (collectionId: string) => {
    setState(createThreePeriodState(collectionId));
    setFeedback("Toca cada tarjeta para escuchar y conocer su nombre con calma.");
  };

  const handlePeriodOneTap = (card: ThreePeriodCard) => {
    if (speechAvailable) speakCalmSpanish(card.spokenIntro);
    setFeedback(card.spokenIntro);
    setState((prev) => ({
      ...prev,
      heardCardIds: prev.heardCardIds.includes(card.id)
        ? prev.heardCardIds
        : [...prev.heardCardIds, card.id],
    }));
  };

  const startPeriodTwo = () => {
    const first = collection.cards[0];
    const prompt = `¿Cuál es ${first.article} ${first.label}? Tócala.`;
    if (speechAvailable) speakCalmSpanish(prompt);
    setFeedback(prompt);
    setState((prev) => ({ ...prev, period: 2, targetIndex: 0 }));
  };

  const handlePeriodTwoTap = (card: ThreePeriodCard) => {
    const result = advancePeriodTwoSelection(state, card.id, collection);
    setState(result.nextState);
    setFeedback(result.gentleMessage);
    if (speechAvailable) {
      if (result.matched && result.nextState.period === 2) {
        const nextCard = collection.cards[result.nextState.targetIndex];
        speakCalmSpanish(
          `${result.gentleMessage} Ahora, ¿cuál es ${nextCard.article} ${nextCard.label}?`,
        );
      } else {
        speakCalmSpanish(result.gentleMessage);
      }
    }
  };

  const currentPeriodTwoCard = collection.cards[state.targetIndex];
  const currentPeriodThreeCard = collection.cards[state.targetIndex];

  const handleRevealPeriodThree = () => {
    if (!currentPeriodThreeCard) return;
    if (speechAvailable) speakCalmSpanish(currentPeriodThreeCard.spokenIntro);
    setFeedback(currentPeriodThreeCard.spokenIntro);
    setState((prev) => ({ ...prev, revealedInPeriodThree: true }));
  };

  const handleNextPeriodThree = () => {
    const nextIdx = state.targetIndex + 1;
    if (nextIdx >= collection.cards.length) {
      const doneMsg = "¡Excelente! Completaste los 3 tiempos Montessori con mucha calma.";
      if (speechAvailable) speakCalmSpanish(doneMsg);
      setFeedback(doneMsg);
      setState((prev) => ({ ...prev, period: "done" }));
    } else {
      const msg = "¿Cómo se llama esta? Dilo en voz alta y luego comprueba.";
      if (speechAvailable) speakCalmSpanish(msg);
      setFeedback(msg);
      setState((prev) => ({
        ...prev,
        targetIndex: nextIdx,
        revealedInPeriodThree: false,
      }));
    }
  };

  const allHeardInPeriodOne = state.heardCardIds.length >= collection.cards.length;

  return (
    <div className="montessori-game three-period-game">
      {/* Collection switcher */}
      <div className="level-pills" role="group" aria-label="Elegir colección de tarjetas">
        {ALL_THREE_PERIOD_COLLECTIONS.map((col) => (
          <button
            key={col.id}
            type="button"
            className={`level-pill${col.id === collection.id ? " level-pill--active" : ""}`}
            aria-pressed={col.id === collection.id}
            onClick={() => selectCollection(col.id)}
          >
            {col.title}
          </button>
        ))}
      </div>

      {/* 3-Period Progress Indicator */}
      <div className="three-period-steps" aria-label="Etapas de la lección Montessori">
        <span className={`three-period-step${state.period === 1 ? " three-period-step--active" : ""}`}>
          1. Nombrar
        </span>
        <span className={`three-period-step${state.period === 2 ? " three-period-step--active" : ""}`}>
          2. Reconocer
        </span>
        <span
          className={`three-period-step${state.period === 3 || state.period === "done" ? " three-period-step--active" : ""}`}
        >
          3. Recordar
        </span>
      </div>

      <div className="three-period-prompt-bar" role="status" aria-live="polite">
        <p className="three-period-prompt-text">
          {state.period === 2 && currentPeriodTwoCard
            ? `¿Cuál es ${currentPeriodTwoCard.article} ${currentPeriodTwoCard.label}? Tócala.`
            : state.period === 3
              ? "¿Cómo se llama esta? Dilo en voz alta con mamá o papá."
              : feedback}
        </p>
        {speechAvailable && state.period === 2 && currentPeriodTwoCard && (
          <button
            type="button"
            className="btn-secondary btn-sm"
            onClick={() =>
              speakCalmSpanish(
                `¿Cuál es ${currentPeriodTwoCard.article} ${currentPeriodTwoCard.label}?`,
              )
            }
          >
            <SpeakerHigh size={16} weight="duotone" aria-hidden="true" />
            Escuchar
          </button>
        )}
      </div>

      {state.period === 1 && (
        <>
          <div className="three-period-grid">
            {collection.cards.map((card) => {
              const heard = state.heardCardIds.includes(card.id);
              return (
                <button
                  key={card.id}
                  type="button"
                  className={`three-period-card${heard ? " three-period-card--heard" : ""}`}
                  style={{ backgroundColor: card.bgTint, borderColor: card.accent }}
                  onClick={() => handlePeriodOneTap(card)}
                >
                  <span className="three-period-emoji" aria-hidden="true">
                    {card.emoji}
                  </span>
                  <strong className="three-period-label">{card.label}</strong>
                  {heard && (
                    <span className="three-period-check" aria-label="Escuchada">
                      <CheckCircle size={20} weight="fill" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          {allHeardInPeriodOne && (
            <div className="three-period-footer">
              <button type="button" className="btn-primary btn-lg" onClick={startPeriodTwo}>
                Continuar al Tiempo 2: Reconocer
                <ArrowRight size={20} weight="bold" aria-hidden="true" />
              </button>
            </div>
          )}
        </>
      )}

      {state.period === 2 && (
        <>
          <p className="three-period-gentle-hint">{feedback}</p>
          <div className="three-period-grid">
            {collection.cards.map((card) => (
              <button
                key={card.id}
                type="button"
                className="three-period-card"
                style={{ backgroundColor: card.bgTint, borderColor: card.accent }}
                aria-label={`Elegir ${card.label}`}
                onClick={() => handlePeriodTwoTap(card)}
              >
                <span className="three-period-emoji" aria-hidden="true">
                  {card.emoji}
                </span>
              </button>
            ))}
          </div>
        </>
      )}

      {state.period === 3 && currentPeriodThreeCard && (
        <div className="three-period-recall">
          <div
            className="three-period-card three-period-card--large"
            style={{
              backgroundColor: currentPeriodThreeCard.bgTint,
              borderColor: currentPeriodThreeCard.accent,
            }}
          >
            <span className="three-period-emoji three-period-emoji--large" aria-hidden="true">
              {currentPeriodThreeCard.emoji}
            </span>
            {state.revealedInPeriodThree && (
              <strong className="three-period-label three-period-label--large">
                {currentPeriodThreeCard.label}
              </strong>
            )}
          </div>
          <div className="three-period-footer">
            {!state.revealedInPeriodThree ? (
              <button
                type="button"
                className="btn-primary btn-lg"
                onClick={handleRevealPeriodThree}
              >
                <SpeakerHigh size={20} weight="duotone" aria-hidden="true" />
                Ver y escuchar el nombre
              </button>
            ) : (
              <button
                type="button"
                className="btn-warm btn-lg"
                onClick={handleNextPeriodThree}
              >
                {state.targetIndex + 1 >= collection.cards.length
                  ? "Terminar lección"
                  : "Siguiente tarjeta"}
                <ArrowRight size={20} weight="bold" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      )}

      {state.period === "done" && (
        <div className="three-period-done">
          <CheckCircle size={44} weight="duotone" aria-hidden="true" />
          <h3>¡Lección completada!</h3>
          <p>
            Hoy practicaste <strong>{collection.subtitle}</strong> en los 3 tiempos Montessori.
          </p>
          <div className="three-period-footer">
            <button
              type="button"
              className="btn-secondary"
              onClick={() => selectCollection(collection.id)}
            >
              Repetir esta colección
            </button>
            <button
              type="button"
              className="btn-primary"
              onClick={() => {
                const idx = THREE_PERIOD_COLLECTIONS.findIndex((c) => c.id === collection.id);
                const next = THREE_PERIOD_COLLECTIONS[(idx + 1) % THREE_PERIOD_COLLECTIONS.length];
                selectCollection(next.id);
              }}
            >
              Siguiente colección
              <ArrowRight size={18} weight="bold" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
