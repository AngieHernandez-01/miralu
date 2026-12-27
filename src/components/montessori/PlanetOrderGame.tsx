import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle, SpeakerHigh } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  getPlanetsForLevel,
  getScrambledPlanetsForLevel,
  isNextPlanetInOrder,
  type PlanetItem,
  type PlanetLevelId,
} from "../../montessori/montessori-science-pack";

const INITIAL_FEEDBACK =
  "Acomoda los planetas desde el más cercano al sol hasta el más lejano.";

export function PlanetOrderGame() {
  const [level, setLevel] = useState<PlanetLevelId>("inner");
  const [placed, setPlaced] = useState<readonly PlanetItem[]>([]);
  const [feedback, setFeedback] = useState(INITIAL_FEEDBACK);

  const targetPlanets = getPlanetsForLevel(level);
  const scrambledPlanets = getScrambledPlanetsForLevel(level);
  const nextPosition = placed.length + 1;
  const done = placed.length >= targetPlanets.length;

  const switchLevel = (nextLevel: PlanetLevelId) => {
    setLevel(nextLevel);
    setPlaced([]);
    setFeedback(
      nextLevel === "inner"
        ? "Ordenemos los 4 planetas más cercanos al sol: Mercurio, Venus, Tierra y Marte."
        : "Ordenemos los 8 planetas del Sistema Solar comenzando cerca del sol.",
    );
  };

  const choose = (planet: PlanetItem) => {
    if (done || placed.some((p) => p.id === planet.id)) return;
    if (isNextPlanetInOrder(level, placed.length, planet.id)) {
      setPlaced((prev) => [...prev, planet]);
      const msg = `${planet.order}. ${planet.label}: ${planet.note}`;
      setFeedback(msg);
      speakCalmSpanish(msg);
    } else {
      const expected = targetPlanets[placed.length];
      const msg = expected
        ? `Cerca del lugar ${nextPosition} viaja ${expected.label}. Intenta elegirlo.`
        : "Prueba con otro planeta.";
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
      <div className="level-pills" role="tablist" aria-label="Nivel del Sistema Solar">
        <button
          type="button"
          role="tab"
          aria-selected={level === "inner"}
          className={`level-pill${level === "inner" ? " level-pill--active" : ""}`}
          onClick={() => switchLevel("inner")}
        >
          4 planetas cercanos
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={level === "all"}
          className={`level-pill${level === "all" ? " level-pill--active" : ""}`}
          onClick={() => switchLevel("all")}
        >
          Los 8 planetas
        </button>
      </div>

      <div className="discovery-prompt-card">
        <span className="discovery-bowl-tag">
          Desde el Sol ({placed.length} de {targetPlanets.length})
        </span>
        <div className="discovery-tray-pills">
          <span className="discovery-token">
            <span aria-hidden="true">☀️</span>
            <small>Sol</small>
          </span>
          {targetPlanets.map((slot) => {
            const found = placed.find((p) => p.id === slot.id);
            return (
              <span key={slot.id} className="discovery-token">
                <span aria-hidden="true">{found ? found.emoji : "○"}</span>
                <small>{found ? found.label : `${slot.order}°`}</small>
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
          Escuchar pista
        </button>
        <p className="discovery-feedback" role="status" aria-live="polite">
          {feedback}
        </p>
      </div>

      {done ? (
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Qué hermoso viaje por el Sistema Solar!</h3>
          <p>
            {level === "inner"
              ? "Ordenaste los cuatro planetas cercanos al sol con mucha calma."
              : "Acomodaste los ocho planetas girando en armonía alrededor del sol."}
          </p>
          <button type="button" className="btn-primary" onClick={reset}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Explorar otra vez
          </button>
        </div>
      ) : (
        <div className="discovery-trays discovery-trays--two">
          {scrambledPlanets.map((planet) => {
            const used = placed.some((p) => p.id === planet.id);
            return (
              <button
                key={planet.id}
                type="button"
                className={`discovery-sound-card${used ? " discovery-slot--placed" : ""}`}
                disabled={used}
                onClick={() => choose(planet)}
              >
                <span className="discovery-tray-emoji" aria-hidden="true">
                  {planet.emoji}
                </span>
                <strong>{planet.label}</strong>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
