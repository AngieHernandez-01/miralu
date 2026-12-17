import { useRef, useState } from "react";
import { ArrowCounterClockwise, BellSimple, MusicNotes, Sparkle } from "@phosphor-icons/react";
import {
  BELL_MATCH_LEVELS,
  createBellMatchState,
  isBellMatchComplete,
  MONTESSORI_BELL_NOTES,
  pickBellForMatch,
} from "../../montessori/montessori-expansion";

function playCalmBellTone(
  ctxRef: React.MutableRefObject<AudioContext | null>,
  frequencyHz: number,
): void {
  if (typeof window === "undefined") return;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return;

  try {
    if (!ctxRef.current) ctxRef.current = new AudioCtx();
    const ctx = ctxRef.current;
    if (ctx.state === "suspended") void ctx.resume();

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const gain = ctx.createGain();
    const overGain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(frequencyHz, now);
    overtone.type = "triangle";
    overtone.frequency.setValueAtTime(frequencyHz * 2, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.22, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 1.15);

    overGain.gain.setValueAtTime(0.001, now);
    overGain.gain.exponentialRampToValueAtTime(0.045, now + 0.015);
    overGain.gain.exponentialRampToValueAtTime(0.0005, now + 0.45);

    osc.connect(gain);
    overtone.connect(overGain);
    gain.connect(ctx.destination);
    overGain.connect(ctx.destination);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + 1.2);
    overtone.stop(now + 0.5);
  } catch {
    // Audio playback unavailable in non-interactive environments.
  }
}

export function MontessoriBellsGame() {
  const audioRef = useRef<AudioContext | null>(null);
  const [mode, setMode] = useState<"match" | "free">("match");
  const [levelIndex, setLevelIndex] = useState(0);
  const [state, setState] = useState(() => createBellMatchState(0));
  const [calmHint, setCalmHint] = useState<string | null>(null);
  const [ringingId, setRingingId] = useState<string | null>(null);

  const complete = isBellMatchComplete(state);

  const triggerRing = (id: string, freq: number) => {
    playCalmBellTone(audioRef, freq);
    setRingingId(id);
    window.setTimeout(() => setRingingId((curr) => (curr === id ? null : curr)), 450);
  };

  const switchLevel = (idx: number) => {
    setLevelIndex(idx);
    setState(createBellMatchState(idx));
    setCalmHint(null);
  };

  const handleMatchPick = (bellId: string, freq: number) => {
    triggerRing(bellId, freq);
    const result = pickBellForMatch(state, bellId);
    setState(result.state);
    if (result.outcome === "matched") {
      setCalmHint("¡Suenan igual! Encontraste un par de campanas.");
    } else if (result.outcome === "mismatch") {
      setCalmHint("Escucha otra vez despacito para encontrar el mismo sonido.");
    } else if (result.outcome === "selected") {
      setCalmHint("Ahora toca otra campana que suene igual.");
    }
  };

  return (
    <div className="montessori-board">
      <div className="montessori-board-head">
        <div>
          <h3>Campanas Montessori</h3>
          <p className="child-subtitle">
            {mode === "match"
              ? "Toca dos campanas para escuchar su nota y encuentra los pares que suenan igual."
              : "Toca cada campana suavemente para explorar una melodía tranquila."}
          </p>
        </div>
        {mode === "match" && (
          <button
            type="button"
            className="btn-secondary btn-sm"
            onClick={() => switchLevel(levelIndex)}
          >
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Reiniciar
          </button>
        )}
      </div>

      <div className="level-pills" role="group" aria-label="Modo de campanas">
        <button
          type="button"
          className={`level-pill${mode === "match" ? " level-pill--active" : ""}`}
          aria-pressed={mode === "match"}
          onClick={() => {
            setMode("match");
            setCalmHint(null);
          }}
        >
          Emparejar sonidos
        </button>
        <button
          type="button"
          className={`level-pill${mode === "free" ? " level-pill--active" : ""}`}
          aria-pressed={mode === "free"}
          onClick={() => {
            setMode("free");
            setCalmHint(null);
          }}
        >
          Tocar libre
        </button>
        {mode === "match" &&
          BELL_MATCH_LEVELS.map((lvl) => (
            <button
              key={lvl.index}
              type="button"
              className={`level-pill${levelIndex === lvl.index ? " level-pill--active" : ""}`}
              aria-pressed={levelIndex === lvl.index}
              onClick={() => switchLevel(lvl.index)}
            >
              {lvl.title}
            </button>
          ))}
      </div>

      {mode === "free" ? (
        <div className="bells-grid bells-grid--free" role="group" aria-label="Campanas musicales pentatónicas">
          {MONTESSORI_BELL_NOTES.map((note) => (
            <button
              key={note.id}
              type="button"
              className={`bell-tile bell-tile--free${ringingId === note.id ? " bell-tile--ringing" : ""}`}
              style={{ borderColor: note.toneColor }}
              onClick={() => triggerRing(note.id, note.frequencyHz)}
            >
              <MusicNotes size={32} weight="duotone" style={{ color: note.toneColor }} aria-hidden="true" />
              <span className="bell-note-name">{note.name}</span>
            </button>
          ))}
        </div>
      ) : (
        <>
          <div className="bells-grid" role="group" aria-label="Campanas para emparejar">
            {state.bells.map((bell) => {
              const matched = state.matchedNoteIds.includes(bell.noteId);
              const selected = state.selectedBellId === bell.id;
              return (
                <button
                  key={bell.id}
                  type="button"
                  disabled={matched}
                  className={`bell-tile${selected ? " bell-tile--selected" : ""}${matched ? " bell-tile--matched" : ""}${ringingId === bell.id ? " bell-tile--ringing" : ""}`}
                  aria-label={matched ? `${bell.label} emparejada` : bell.label}
                  onClick={() => handleMatchPick(bell.id, bell.frequencyHz)}
                >
                  <BellSimple size={32} weight="duotone" aria-hidden="true" />
                  <span>{matched ? "Par listo" : bell.label}</span>
                </button>
              );
            })}
          </div>

          {calmHint && !complete && (
            <p className="montessori-hint" role="status" aria-live="polite">
              {calmHint}
            </p>
          )}

          {complete && (
            <div className="activity-celebration" role="status" aria-live="polite">
              <div className="activity-celebration-icon" aria-hidden="true">
                <Sparkle size={28} weight="duotone" />
              </div>
              <div className="celebration-copy">
                <p className="activity-celebration-kicker">¡Oído atento!</p>
                <p className="activity-celebration-text">
                  Encontraste todos los pares de campanas escuchando con calma.
                </p>
              </div>
              {levelIndex < BELL_MATCH_LEVELS.length - 1 && (
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => switchLevel(levelIndex + 1)}
                >
                  Nivel 2 (4 pares)
                </button>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
