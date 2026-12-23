import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import { METAMORPHOSIS_TRACKS } from "../../montessori/montessori-cosmic";

export function MetamorphosisGame() {
  const [trackIndex, setTrackIndex] = useState(0);
  const [placedOrders, setPlacedOrders] = useState<readonly number[]>([]);
  const [feedback, setFeedback] = useState("Ordena las cuatro etapas de la metamorfosis paso a paso.");

  const track = METAMORPHOSIS_TRACKS[trackIndex];
  const nextOrder = placedOrders.length + 1;
  const done = placedOrders.length >= track.steps.length;

  // Deterministic calm scrambled order for cards
  const displaySteps = [track.steps[2], track.steps[0], track.steps[3], track.steps[1]];

  const chooseStep = (order: number, label: string, note: string) => {
    if (done || placedOrders.includes(order)) return;
    if (order === nextOrder) {
      setPlacedOrders((prev) => [...prev, order]);
      setFeedback(`${label}: ${note}`);
      speakCalmSpanish(`${label}. ${note}`);
    } else {
      const expected = track.steps.find((s) => s.order === nextOrder);
      const msg = expected
        ? `Primero ocurre la etapa ${nextOrder}: ${expected.label}.`
        : "Observa con calma cuál va primero.";
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  const switchTrack = (nextIdx: number) => {
    setTrackIndex(nextIdx);
    setPlacedOrders([]);
    setFeedback("Ordena las cuatro etapas de la metamorfosis paso a paso.");
  };

  return (
    <div className="discovery-game">
      <div className="discovery-choice-row">
        {METAMORPHOSIS_TRACKS.map((t, i) => (
          <button
            key={t.id}
            type="button"
            className={`discovery-pick-pill${i === trackIndex ? " discovery-pick-pill--active" : ""}`}
            aria-pressed={i === trackIndex}
            onClick={() => switchTrack(i)}
          >
            {t.title}
          </button>
        ))}
      </div>

      <div className="discovery-prompt-card">
        <div className="discovery-tray-pills">
          {track.steps.map((slot) => {
            const placed = placedOrders.includes(slot.order);
            return (
              <span key={slot.id} className="discovery-token">
                <span aria-hidden="true">{placed ? slot.emoji : "○"}</span>
                <small>{placed ? slot.label : `Etapa ${slot.order}`}</small>
              </span>
            );
          })}
        </div>
        <p className="discovery-feedback" role="status" aria-live="polite">
          {feedback}
        </p>
      </div>

      {done ? (
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Metamorfosis completa!</h3>
          <p>Descubriste cómo cambia y crece la naturaleza en cuatro etapas.</p>
          <button type="button" className="btn-primary" onClick={() => switchTrack((trackIndex + 1) % METAMORPHOSIS_TRACKS.length)}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Probar la otra metamorfosis
          </button>
        </div>
      ) : (
        <div className="discovery-trays discovery-trays--two">
          {displaySteps.map((step) => {
            const used = placedOrders.includes(step.order);
            return (
              <button
                key={step.id}
                type="button"
                className={`discovery-sound-card${used ? " discovery-slot--placed" : ""}`}
                disabled={used}
                onClick={() => chooseStep(step.order, step.label, step.note)}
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
