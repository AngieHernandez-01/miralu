import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle, SpeakerHigh } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import { NATURE_SOUND_ITEMS, type NatureSoundItem } from "../../montessori/montessori-discovery";

function playCalmNatureCue(item: NatureSoundItem) {
  if (typeof window === "undefined") return;
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const notes =
      item.pattern === "bird-chirp"
        ? [item.toneHz, item.toneHz * 1.25, item.toneHz * 1.12]
        : item.pattern === "gentle-drops"
          ? [item.toneHz, item.toneHz * 1.12, item.toneHz * 0.9]
          : item.pattern === "stream-flow"
            ? [item.toneHz, item.toneHz * 1.06, item.toneHz * 1.2]
            : [item.toneHz, item.toneHz * 0.75];

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + idx * 0.24);
      gain.gain.setValueAtTime(0.001, now + idx * 0.24);
      gain.gain.exponentialRampToValueAtTime(0.14, now + idx * 0.24 + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.24 + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.24);
      osc.stop(now + idx * 0.24 + 0.5);
    });
  } catch {
    // Ignore autoplay restrictions gracefully
  }
}

export function NatureSoundsGame() {
  const [round, setRound] = useState(0);
  const [feedback, setFeedback] = useState("Toca «Escuchar pista» y descubre qué sonido de la naturaleza es.");
  const target = NATURE_SOUND_ITEMS[round] ?? null;
  const done = round >= NATURE_SOUND_ITEMS.length;

  const listen = () => {
    if (!target) return;
    playCalmNatureCue(target);
    speakCalmSpanish(target.spokenHint);
    setFeedback(`Pista: ${target.clue}.`);
  };

  const pick = (item: NatureSoundItem) => {
    if (!target) return;
    if (item.id === target.id) {
      const msg = `¡Sí! Es ${item.label.toLowerCase()}.`;
      setFeedback(msg);
      speakCalmSpanish(msg);
      setRound((r) => r + 1);
    } else {
      const msg = `Escuchemos otra vez con calma. Pista: ${target.clue}.`;
      setFeedback(msg);
      speakCalmSpanish(target.spokenHint);
    }
  };

  const reset = () => {
    setRound(0);
    setFeedback("Toca «Escuchar pista» y descubre qué sonido de la naturaleza es.");
  };

  return (
    <div className="discovery-game">
      {!done && target ? (
        <>
          <div className="discovery-prompt-card">
            <button type="button" className="btn-primary btn-lg" onClick={listen}>
              <SpeakerHigh size={22} weight="duotone" aria-hidden="true" />
              Escuchar pista ({round + 1} de {NATURE_SOUND_ITEMS.length})
            </button>
            <p className="discovery-feedback" role="status" aria-live="polite">
              {feedback}
            </p>
          </div>

          <div className="discovery-sound-grid">
            {NATURE_SOUND_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="discovery-sound-card"
                onClick={() => pick(item)}
              >
                <span className="discovery-tray-emoji" aria-hidden="true">
                  {item.emoji}
                </span>
                <strong>{item.label}</strong>
              </button>
            ))}
          </div>
        </>
      ) : (
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Oídos muy atentos!</h3>
          <p>Reconociste todos los sonidos tranquilos de la naturaleza.</p>
          <button type="button" className="btn-primary" onClick={reset}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Escuchar otra vez
          </button>
        </div>
      )}
    </div>
  );
}
