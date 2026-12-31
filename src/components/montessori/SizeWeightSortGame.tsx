import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle, SpeakerHigh } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  getScrambledSizeItems,
  isCorrectSizeOrderStep,
  isCorrectWeightSort,
  SIZE_ORDER_SETS,
  WEIGHT_OBJECTS,
  type SizeObjectItem,
  type WeightBucket,
} from "../../montessori/montessori-math-pack";

type SortMode = "size" | "weight";

export function SizeWeightSortGame() {
  const [mode, setMode] = useState<SortMode>("size");
  const [sizeSetIdx, setSizeSetIdx] = useState(0);
  const [placedSizes, setPlacedSizes] = useState<readonly SizeObjectItem[]>([]);
  const [weightIdx, setWeightIdx] = useState(0);
  const [feedback, setFeedback] = useState(
    "Ordena del más grande al más pequeño observando su tamaño.",
  );

  const currentSizeSet = SIZE_ORDER_SETS[sizeSetIdx] ?? SIZE_ORDER_SETS[0];
  const scrambledSizeItems = getScrambledSizeItems(currentSizeSet);
  const sizeDone = sizeSetIdx >= SIZE_ORDER_SETS.length;

  const currentWeightItem = WEIGHT_OBJECTS[weightIdx] ?? null;
  const weightDone = weightIdx >= WEIGHT_OBJECTS.length;

  const switchMode = (nextMode: SortMode) => {
    setMode(nextMode);
    setSizeSetIdx(0);
    setPlacedSizes([]);
    setWeightIdx(0);
    setFeedback(
      nextMode === "size"
        ? "Ordena del más grande al más pequeño observando su tamaño."
        : "Observa cada objeto de la naturaleza y elige si es ligero o pesado.",
    );
  };

  const chooseSizeItem = (item: SizeObjectItem) => {
    const placedIds = placedSizes.map((entry) => entry.id);
    if (placedIds.includes(item.id)) return;

    if (isCorrectSizeOrderStep(currentSizeSet.id, placedIds, item.id)) {
      const nextPlaced = [...placedSizes, item];
      const msg = `¡Muy bien! Elegiste ${item.label.toLowerCase()}.`;
      setFeedback(msg);
      speakCalmSpanish(msg);

      if (nextPlaced.length >= currentSizeSet.items.length) {
        setPlacedSizes([]);
        setSizeSetIdx((prev) => prev + 1);
      } else {
        setPlacedSizes(nextPlaced);
      }
    } else {
      const expected = currentSizeSet.items[placedSizes.length];
      const msg = expected
        ? `Ahora buscamos el tamaño ${expected.sizeLabel.toLowerCase()}.`
        : "Observemos los tamaños una vez más.";
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  const chooseWeightBucket = (bucket: WeightBucket) => {
    if (!currentWeightItem) return;
    if (isCorrectWeightSort(currentWeightItem.id, bucket)) {
      const msg = `¡Sí! ${currentWeightItem.note}`;
      setFeedback(msg);
      speakCalmSpanish(msg);
      setWeightIdx((prev) => prev + 1);
    } else {
      const msg = `Pensemos con calma: al sostener ${currentWeightItem.label.toLowerCase()} en la mano, ¿se siente ligero o pesado?`;
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  const resetCurrentMode = () => {
    switchMode(mode);
  };

  return (
    <div className="discovery-game">
      <div className="level-pills" role="group" aria-label="Modo de clasificación">
        <button
          type="button"
          className={`level-pill${mode === "size" ? " level-pill--active" : ""}`}
          onClick={() => switchMode("size")}
        >
          Ordenar por tamaño
        </button>
        <button
          type="button"
          className={`level-pill${mode === "weight" ? " level-pill--active" : ""}`}
          onClick={() => switchMode("weight")}
        >
          Ligero o pesado
        </button>
      </div>

      {mode === "size" ? (
        sizeDone ? (
          <div className="three-period-done">
            <CheckCircle size={36} weight="duotone" aria-hidden="true" />
            <h3>¡Tamaños ordenados con calma!</h3>
            <p>Comparaste grande, mediano y pequeño con muy buen ojo.</p>
            <button type="button" className="btn-primary" onClick={resetCurrentMode}>
              <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
              Ordenar otra vez
            </button>
          </div>
        ) : (
          <>
            <div className="discovery-prompt-card">
              <span className="discovery-bowl-tag">
                {currentSizeSet.title} · Serie {sizeSetIdx + 1} de {SIZE_ORDER_SETS.length}
              </span>
              <strong>Elige en orden: Grande, Mediano y Pequeño</strong>

              <div className="discovery-tray-pills">
                {currentSizeSet.items.map((slot) => {
                  const found = placedSizes.find((entry) => entry.order === slot.order);
                  return (
                    <span key={slot.id} className="discovery-token">
                      <span aria-hidden="true">{found ? found.emoji : "○"}</span>
                      <small>{slot.sizeLabel}</small>
                    </span>
                  );
                })}
              </div>

              <button
                type="button"
                className="btn-secondary btn-sm"
                onClick={() => {
                  const expected = currentSizeSet.items[placedSizes.length];
                  speakCalmSpanish(
                    expected
                      ? `${currentSizeSet.title}. Ahora toca el tamaño ${expected.sizeLabel.toLowerCase()}.`
                      : currentSizeSet.title,
                  );
                }}
              >
                <SpeakerHigh size={16} weight="duotone" aria-hidden="true" />
                Escuchar guía
              </button>

              <p className="discovery-feedback" role="status" aria-live="polite">
                {feedback}
              </p>
            </div>

            <div className="discovery-trays discovery-trays--three">
              {scrambledSizeItems.map((item) => {
                const used = placedSizes.some((entry) => entry.id === item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`discovery-sound-card${used ? " discovery-slot--placed" : ""}`}
                    disabled={used}
                    aria-label={item.label}
                    onClick={() => chooseSizeItem(item)}
                  >
                    <span
                      style={{ fontSize: `${item.scaleRem}rem`, lineHeight: 1.1 }}
                      aria-hidden="true"
                    >
                      {item.emoji}
                    </span>
                    <strong>{item.sizeLabel}</strong>
                  </button>
                );
              })}
            </div>
          </>
        )
      ) : weightDone || !currentWeightItem ? (
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Clasificación completa!</h3>
          <p>Descubriste qué objetos de la naturaleza son ligeros y cuáles son pesados.</p>
          <button type="button" className="btn-primary" onClick={resetCurrentMode}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Clasificar otra vez
          </button>
        </div>
      ) : (
        <>
          <div className="discovery-prompt-card">
            <span className="discovery-bowl-tag">
              Objeto {weightIdx + 1} de {WEIGHT_OBJECTS.length}
            </span>
            <span className="discovery-active-emoji" aria-hidden="true">
              {currentWeightItem.emoji}
            </span>
            <strong>{currentWeightItem.label}: ¿es ligero o pesado?</strong>

            <button
              type="button"
              className="btn-secondary btn-sm"
              onClick={() =>
                speakCalmSpanish(`${currentWeightItem.label}. ¿Es ligero o pesado?`)
              }
            >
              <SpeakerHigh size={16} weight="duotone" aria-hidden="true" />
              Escuchar objeto
            </button>

            <p className="discovery-feedback" role="status" aria-live="polite">
              {feedback}
            </p>
          </div>

          <div className="discovery-trays discovery-trays--two">
            <button
              type="button"
              className="discovery-sound-card"
              onClick={() => chooseWeightBucket("ligero")}
            >
              <span className="discovery-tray-emoji" aria-hidden="true">
                🪶
              </span>
              <strong>Ligero</strong>
              <small>Fácil de levantar con una mano</small>
            </button>
            <button
              type="button"
              className="discovery-sound-card"
              onClick={() => chooseWeightBucket("pesado")}
            >
              <span className="discovery-tray-emoji" aria-hidden="true">
                🪨
              </span>
              <strong>Pesado</strong>
              <small>Pesa más en las manos</small>
            </button>
          </div>
        </>
      )}
    </div>
  );
}
