import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import { SOLAR_SYSTEM_BODIES, type CosmicBody } from "../../montessori/montessori-cosmic";

export function SolarSystemGame() {
  const [idx, setIdx] = useState(0);
  const [discovered, setDiscovered] = useState<readonly string[]>([]);
  const [feedback, setFeedback] = useState("Lee o escucha la pista y descubre qué astro del cielo es.");

  const target = SOLAR_SYSTEM_BODIES[idx] ?? null;
  const done = discovered.length >= SOLAR_SYSTEM_BODIES.length;

  const choose = (body: CosmicBody) => {
    if (!target || done) return;
    if (body.id === target.id) {
      setDiscovered((prev) => [...prev, body.id]);
      setIdx((i) => i + 1);
      setFeedback(body.fact);
      speakCalmSpanish(body.fact);
    } else {
      const msg = `Ese es ${body.label}. Busquemos: ${target.clue}.`;
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  const reset = () => {
    setIdx(0);
    setDiscovered([]);
    setFeedback("Lee o escucha la pista y descubre qué astro del cielo es.");
  };

  return (
    <div className="discovery-game">
      {!done && target ? (
        <>
          <div className="discovery-prompt-card">
            <span className="discovery-bowl-tag">Astronomía Montessori</span>
            <p className="three-period-prompt-text">{target.clue}</p>
            <p className="discovery-feedback" role="status" aria-live="polite">
              {feedback}
            </p>
          </div>

          <div className="discovery-sound-grid">
            {SOLAR_SYSTEM_BODIES.map((body) => {
              const found = discovered.includes(body.id);
              return (
                <button
                  key={body.id}
                  type="button"
                  className={`discovery-sound-card${found ? " discovery-slot--placed" : ""}`}
                  disabled={found}
                  onClick={() => choose(body)}
                >
                  <span className="discovery-tray-emoji" aria-hidden="true">
                    {body.emoji}
                  </span>
                  <strong>{body.label}</strong>
                </button>
              );
            })}
          </div>
        </>
      ) : (
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Pequeño astrónomo!</h3>
          <p>Exploraste el Sol, la Tierra, la Luna, Saturno y las estrellas.</p>
          <button type="button" className="btn-primary" onClick={reset}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Explorar el cielo otra vez
          </button>
        </div>
      )}
    </div>
  );
}
