import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle, SpeakerHigh } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  isClothingForWeather,
  isWeatherOutfitComplete,
  WEATHER_CLOTHING_ITEMS,
  WEATHER_SCENARIOS,
  type WeatherClothingItem,
} from "../../montessori/montessori-life-pack";

export function WeatherDressGame() {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [selectedIds, setSelectedIds] = useState<readonly string[]>([]);
  const [feedback, setFeedback] = useState(
    WEATHER_SCENARIOS[0]?.prompt ?? "Elige las prendas adecuadas para este clima.",
  );

  const scenario = WEATHER_SCENARIOS[scenarioIdx] ?? null;
  const allDone = scenarioIdx >= WEATHER_SCENARIOS.length;
  const outfitComplete =
    scenario !== null && isWeatherOutfitComplete(scenario.id, selectedIds);

  const chooseClothing = (item: WeatherClothingItem) => {
    if (!scenario || outfitComplete || selectedIds.includes(item.id)) return;

    if (isClothingForWeather(item.id, scenario.id)) {
      const nextSelected = [...selectedIds, item.id];
      setSelectedIds(nextSelected);
      if (isWeatherOutfitComplete(scenario.id, nextSelected)) {
        setFeedback(scenario.affirmation);
        speakCalmSpanish(scenario.affirmation);
      } else {
        const msg = `¡Muy bien! ${item.label} sirve para un ${scenario.label.toLowerCase()}. Busca una prenda más.`;
        setFeedback(msg);
        speakCalmSpanish(msg);
      }
    } else {
      const msg = `${item.label} es para otro clima. Observa cómo está el cielo hoy: ${scenario.label.toLowerCase()}.`;
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  const nextScenario = () => {
    const nextIdx = scenarioIdx + 1;
    setScenarioIdx(nextIdx);
    setSelectedIds([]);
    const upcoming = WEATHER_SCENARIOS[nextIdx];
    if (upcoming) {
      setFeedback(upcoming.prompt);
      speakCalmSpanish(`${upcoming.label}. ${upcoming.prompt}`);
    }
  };

  const reset = () => {
    setScenarioIdx(0);
    setSelectedIds([]);
    setFeedback(WEATHER_SCENARIOS[0]?.prompt ?? "Elige las prendas adecuadas para este clima.");
  };

  if (allDone || !scenario) {
    return (
      <div className="discovery-game">
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Te vestiste con mucha autonomía!</h3>
          <p>Elegiste prendas cómodas para el sol, la lluvia y el frío.</p>
          <button type="button" className="btn-primary" onClick={reset}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Vestirse otra vez
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="discovery-game">
      <div className="discovery-prompt-card" style={{ backgroundColor: scenario.tint }}>
        <span className="discovery-bowl-tag">
          Clima {scenarioIdx + 1} de {WEATHER_SCENARIOS.length} · {scenario.label}
        </span>
        <span className="discovery-active-emoji" aria-hidden="true">
          {scenario.emoji}
        </span>
        <strong>¿Qué te pones en un {scenario.label.toLowerCase()}?</strong>
        <button
          type="button"
          className="btn-secondary btn-sm"
          onClick={() => speakCalmSpanish(`${scenario.label}. ${scenario.prompt}`)}
        >
          <SpeakerHigh size={16} weight="duotone" aria-hidden="true" />
          Escuchar clima
        </button>

        <div className="discovery-tray-pills" aria-label="Prendas elegidas">
          {scenario.requiredIds.map((reqId, slotIdx) => {
            const pickedId = selectedIds[slotIdx];
            const pickedItem = WEATHER_CLOTHING_ITEMS.find((entry) => entry.id === pickedId);
            return (
              <span key={reqId} className="discovery-token">
                <span aria-hidden="true">{pickedItem ? pickedItem.emoji : "○"}</span>
                <small>{pickedItem ? pickedItem.label : `Prenda ${slotIdx + 1}`}</small>
              </span>
            );
          })}
        </div>

        <p className="discovery-feedback" role="status" aria-live="polite">
          {feedback}
        </p>

        {outfitComplete && (
          <button type="button" className="btn-primary" onClick={nextScenario}>
            {scenarioIdx + 1 < WEATHER_SCENARIOS.length ? "Siguiente clima" : "Terminar"}
          </button>
        )}
      </div>

      <div className="discovery-trays discovery-trays--three">
        {WEATHER_CLOTHING_ITEMS.map((item) => {
          const placed = selectedIds.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              className={`discovery-sound-card${placed ? " discovery-slot--placed" : ""}`}
              disabled={placed || outfitComplete}
              onClick={() => chooseClothing(item)}
            >
              <span className="discovery-tray-emoji" aria-hidden="true">
                {item.emoji}
              </span>
              <strong>{item.label}</strong>
            </button>
          );
        })}
      </div>
    </div>
  );
}
