import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle, SpeakerHigh } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  HELPER_TOOL_LEVELS,
  HELPER_TOOLS,
  isCorrectHelperTool,
} from "../../montessori/montessori-music-nature-pack";

export function ToolHelpersGame() {
  const [levelIdx, setLevelIdx] = useState(0);
  const [idx, setIdx] = useState(0);
  const [feedback, setFeedback] = useState("Elige la herramienta que ayuda a cada persona en su oficio.");

  const level = HELPER_TOOL_LEVELS[levelIdx] ?? HELPER_TOOL_LEVELS[0];
  const current = level.items[idx] ?? null;
  const done = idx >= level.items.length;

  const switchLevel = (nextIdx: number) => {
    setLevelIdx(nextIdx);
    setIdx(0);
    setFeedback("Elige la herramienta que ayuda a cada persona en su oficio.");
  };

  const choose = (toolId: string) => {
    if (!current) return;
    if (isCorrectHelperTool(current, toolId)) {
      setFeedback(current.fact);
      speakCalmSpanish(current.fact);
      setIdx((i) => i + 1);
    } else {
      const msg = `Pensemos con calma: ¿qué usa ${current.helperLabel.toLowerCase()} en su trabajo?`;
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  return (
    <div className="discovery-game">
      <div className="level-pills" role="group" aria-label="Nivel de Oficios y herramientas">
        {HELPER_TOOL_LEVELS.map((lvl) => (
          <button
            key={lvl.id}
            type="button"
            className={`level-pill${levelIdx === lvl.index ? " level-pill--active" : ""}`}
            aria-pressed={levelIdx === lvl.index}
            onClick={() => switchLevel(lvl.index)}
          >
            {lvl.label}
          </button>
        ))}
      </div>

      {done || !current ? (
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Conociste muchos oficios útiles!</h3>
          <p>Cada persona aporta a la comunidad con su cuidado y sus herramientas.</p>
          <button type="button" className="btn-primary" onClick={() => switchLevel(levelIdx)}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Explorar otra vez
          </button>
        </div>
      ) : (
        <>
          <div className="discovery-prompt-card">
            <span className="discovery-bowl-tag">
              Oficio {idx + 1} de {level.items.length}
            </span>
            <span className="discovery-active-emoji" aria-hidden="true">
              {current.helperEmoji}
            </span>
            <strong>¿Qué herramienta usa: {current.helperLabel}?</strong>
            <button
              type="button"
              className="btn-secondary btn-sm"
              onClick={() => speakCalmSpanish(`¿Qué herramienta usa ${current.helperLabel}?`)}
            >
              <SpeakerHigh size={16} weight="duotone" aria-hidden="true" />
              Escuchar pregunta
            </button>
            <p className="discovery-feedback" role="status" aria-live="polite">
              {feedback}
            </p>
          </div>

          <div className="discovery-trays discovery-trays--three">
            {current.optionToolIds.map((toolId) => {
              const found = HELPER_TOOLS.find((h) => h.toolId === toolId);
              if (!found) return null;
              return (
                <button
                  key={toolId}
                  type="button"
                  className="discovery-sound-card"
                  onClick={() => choose(toolId)}
                >
                  <span className="discovery-tray-emoji" aria-hidden="true">
                    {found.toolEmoji}
                  </span>
                  <strong>{found.toolLabel}</strong>
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
