import { useEffect, useRef, useState } from "react";
import { ArrowCounterClockwise, CheckCircle, HandsClapping, SpeakerHigh } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  isMatchingRhythmPrefix,
  RHYTHM_LEVELS,
  type BeatSymbol,
} from "../../montessori/montessori-music-nature-pack";

function playWoodenClave(beat: BeatSymbol) {
  if (typeof window === "undefined") return;
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = beat === "clap" ? "triangle" : "sine";
    osc.frequency.value = beat === "clap" ? 520 : 320;
    gain.gain.setValueAtTime(beat === "clap" ? 0.22 : 0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.16);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.18);
    window.setTimeout(() => {
      void ctx.close();
    }, 250);
  } catch {
    // ignore audio context errors in restricted environments
  }
}

export function RhythmClapGame() {
  const [levelIdx, setLevelIdx] = useState(0);
  const [patternIdx, setPatternIdx] = useState(0);
  const [attempt, setAttempt] = useState<BeatSymbol[]>([]);
  const [feedback, setFeedback] = useState("Toca «Escuchar ritmo» y luego repite los pulsos a tu propio paso.");
  const timersRef = useRef<number[]>([]);

  const level = RHYTHM_LEVELS[levelIdx] ?? RHYTHM_LEVELS[0];
  const pattern = level.patterns[patternIdx] ?? null;
  const done = patternIdx >= level.patterns.length;

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const resetForLevel = (nextIdx: number) => {
    clearTimers();
    setLevelIdx(nextIdx);
    setPatternIdx(0);
    setAttempt([]);
    setFeedback("Toca «Escuchar ritmo» y luego repite los pulsos a tu propio paso.");
  };

  const playTargetPattern = () => {
    if (!pattern) return;
    clearTimers();
    pattern.beats.forEach((beat, i) => {
      const id = window.setTimeout(() => playWoodenClave(beat), i * 520);
      timersRef.current.push(id);
    });
  };

  const tapBeat = (beat: BeatSymbol) => {
    if (!pattern) return;
    playWoodenClave(beat);
    const nextAttempt = [...attempt, beat];
    if (!isMatchingRhythmPrefix(pattern.beats, nextAttempt)) {
      setAttempt([]);
      const msg = "Escucha el ritmo otra vez e inténtalo despacito.";
      setFeedback(msg);
      speakCalmSpanish(msg);
      return;
    }
    if (nextAttempt.length === pattern.beats.length) {
      setFeedback(pattern.note);
      speakCalmSpanish(pattern.note);
      setAttempt([]);
      setPatternIdx((i) => i + 1);
    } else {
      setAttempt(nextAttempt);
    }
  };

  return (
    <div className="discovery-game">
      <div className="level-pills" role="group" aria-label="Nivel de Ritmos con palmas">
        {RHYTHM_LEVELS.map((lvl) => (
          <button
            key={lvl.id}
            type="button"
            className={`level-pill${levelIdx === lvl.index ? " level-pill--active" : ""}`}
            aria-pressed={levelIdx === lvl.index}
            onClick={() => resetForLevel(lvl.index)}
          >
            {lvl.label}
          </button>
        ))}
      </div>

      {done || !pattern ? (
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Qué buen sentido del ritmo!</h3>
          <p>Seguiste cada pulso musical con calma y atención.</p>
          <button type="button" className="btn-primary" onClick={() => resetForLevel(levelIdx)}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Practicar otra vez
          </button>
        </div>
      ) : (
        <>
          <div className="discovery-prompt-card">
            <span className="discovery-bowl-tag">
              Ritmo {patternIdx + 1} de {level.patterns.length}
            </span>
            <strong>{pattern.title}</strong>
            <div className="discovery-tray-pills">
              {pattern.beats.map((b, i) => (
                <span key={`${pattern.id}-${i}`} className="discovery-token">
                  <span aria-hidden="true">{b === "clap" ? "👏" : "🫧"}</span>
                  <small>{i < attempt.length ? "✓" : b === "clap" ? "Palma" : "Suave"}</small>
                </span>
              ))}
            </div>
            <button type="button" className="btn-secondary btn-sm" onClick={playTargetPattern}>
              <SpeakerHigh size={16} weight="duotone" aria-hidden="true" />
              Escuchar ritmo
            </button>
            <p className="discovery-feedback" role="status" aria-live="polite">
              {feedback}
            </p>
          </div>

          <div className="discovery-trays discovery-trays--two">
            <button
              type="button"
              className="discovery-sound-card"
              onClick={() => tapBeat("clap")}
            >
              <HandsClapping size={34} weight="duotone" aria-hidden="true" />
              <strong>Palma fuerte</strong>
              <small>Toque claro de madera</small>
            </button>
            <button
              type="button"
              className="discovery-sound-card"
              onClick={() => tapBeat("soft")}
            >
              <span className="discovery-tray-emoji" aria-hidden="true">🫧</span>
              <strong>Toque suave</strong>
              <small>Pulso bajito</small>
            </button>
          </div>
        </>
      )}
    </div>
  );
}
