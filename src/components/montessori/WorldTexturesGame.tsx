import { useState } from "react";
import {
  ArrowCounterClockwise,
  CheckCircle,
  SpeakerHigh,
} from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  isCorrectTextureMatch,
  WORLD_TEXTURE_ITEMS,
  WORLD_TEXTURES,
  type TextureId,
  type WorldTextureItem,
} from "../../montessori/montessori-language-pack";

const INITIAL_HINT =
  "Imagina cómo se siente este objeto en tus manos y elige su textura.";

export function WorldTexturesGame() {
  const [idx, setIdx] = useState(0);
  const [placed, setPlaced] = useState<Record<TextureId, WorldTextureItem[]>>({
    suave: [],
    aspero: [],
    duro: [],
    blando: [],
  });
  const [feedback, setFeedback] = useState(INITIAL_HINT);

  const current = WORLD_TEXTURE_ITEMS[idx] ?? null;
  const done = idx >= WORLD_TEXTURE_ITEMS.length;

  const chooseTexture = (textureId: TextureId, textureLabel: string) => {
    if (!current || done) return;

    if (isCorrectTextureMatch(current.id, textureId)) {
      const msg = `¡Sí! ${current.note}`;
      setPlaced((prev) => ({
        ...prev,
        [textureId]: [...prev[textureId], current],
      }));
      setFeedback(msg);
      speakCalmSpanish(msg);
      setIdx((prev) => prev + 1);
    } else {
      const msg = `Piensa despacito: ¿cómo se siente ${current.label.toLowerCase()} al tocarlo? No es ${textureLabel.toLowerCase()}.`;
      setFeedback(msg);
      speakCalmSpanish(msg);
    }
  };

  const reset = () => {
    setIdx(0);
    setPlaced({ suave: [], aspero: [], duro: [], blando: [] });
    setFeedback(INITIAL_HINT);
  };

  if (done || !current) {
    return (
      <div className="discovery-game">
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Exploraste todas las texturas del mundo!</h3>
          <p>
            Reconociste objetos suaves, ásperos, duros y blandos usando el sentido del tacto.
          </p>
          <button type="button" className="btn-primary" onClick={reset}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Clasificar otra vez
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="discovery-game">
      <div className="discovery-prompt-card">
        <span className="discovery-bowl-tag">
          Objeto {idx + 1} de {WORLD_TEXTURE_ITEMS.length}
        </span>
        <span className="discovery-active-emoji" aria-hidden="true">
          {current.emoji}
        </span>
        <strong>{current.label}</strong>
        <button
          type="button"
          className="btn-secondary btn-sm"
          onClick={() =>
            speakCalmSpanish(`${current.label}. ¿Cómo se siente al tocarlo?`)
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
        {WORLD_TEXTURES.map((texture) => {
          const itemsInTray = placed[texture.id];
          return (
            <button
              key={texture.id}
              type="button"
              className="discovery-sound-card"
              style={{ backgroundColor: texture.tint }}
              onClick={() => chooseTexture(texture.id, texture.label)}
            >
              <span className="discovery-tray-emoji" aria-hidden="true">
                {texture.emoji}
              </span>
              <strong>{texture.label}</strong>
              <small>{texture.description}</small>
              {itemsInTray.length > 0 && (
                <div className="discovery-tray-pills">
                  {itemsInTray.map((item) => (
                    <span
                      key={item.id}
                      className="discovery-token discovery-slot--placed"
                    >
                      <span aria-hidden="true">{item.emoji}</span>
                      {item.label}
                    </span>
                  ))}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
