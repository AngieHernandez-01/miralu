import { useEffect, useRef, useState } from "react";
import {
  ArrowCounterClockwise,
  BellSimple,
  CheckCircle,
  SpeakerHigh,
} from "@phosphor-icons/react";
import {
  BELL_ECHO_LEVELS,
  ECHO_BELL_NOTES,
  evaluateBellEchoInput,
  getEchoBellById,
  type BellNoteId,
} from "../../montessori/montessori-language-pack";

function playGentleBellChime(
  ctxRef: React.MutableRefObject<AudioContext | null>,
  frequencyHz: number,
): void {
  if (typeof window === "undefined") return;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return;

  try {
    if (!ctxRef.current) ctxRef.current = new AudioCtx();
    const ctx = ctxRef.current;
    if (ctx.state === "suspended") void ctx.resume();

    const now = ctx.currentTime;
    const fundamental = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const gain = ctx.createGain();
    const overGain = ctx.createGain();

    fundamental.type = "sine";
    fundamental.frequency.setValueAtTime(frequencyHz, now);
    overtone.type = "triangle";
    overtone.frequency.setValueAtTime(frequencyHz * 2, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.2, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 1.05);

    overGain.gain.setValueAtTime(0.001, now);
    overGain.gain.exponentialRampToValueAtTime(0.04, now + 0.015);
    overGain.gain.exponentialRampToValueAtTime(0.0005, now + 0.42);

    fundamental.connect(gain);
    overtone.connect(overGain);
    gain.connect(ctx.destination);
    overGain.connect(ctx.destination);

    fundamental.start(now);
    overtone.start(now);
    fundamental.stop(now + 1.1);
    overtone.stop(now + 0.45);
  } catch {
    // Audio playback unavailable in non-interactive environments.
  }
}

const READY_HINT =
  "Toca «Escuchar secuencia» y luego repite las campanas en el mismo orden.";

export function BellEchoGame() {
  const audioRef = useRef<AudioContext | null>(null);
  const timersRef = useRef<number[]>([]);

  const [levelIdx, setLevelIdx] = useState(0);
  const [seqIdx, setSeqIdx] = useState(0);
  const [entered, setEntered] = useState<BellNoteId[]>([]);
  const [hasListened, setHasListened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeBellId, setActiveBellId] = useState<BellNoteId | null>(null);
  const [feedback, setFeedback] = useState(READY_HINT);

  const level = BELL_ECHO_LEVELS[levelIdx] ?? BELL_ECHO_LEVELS[0];
  const target = level.sequences[seqIdx] ?? null;
  const levelDone = seqIdx >= level.sequences.length;

  const clearScheduled = () => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearScheduled();
  }, []);

  const switchLevel = (nextIdx: number) => {
    clearScheduled();
    setLevelIdx(nextIdx);
    setSeqIdx(0);
    setEntered([]);
    setHasListened(false);
    setIsPlaying(false);
    setActiveBellId(null);
    setFeedback(READY_HINT);
  };

  const resetLevel = () => {
    switchLevel(levelIdx);
  };

  const playTargetSequence = () => {
    if (!target || isPlaying) return;
    clearScheduled();
    setIsPlaying(true);
    setHasListened(true);
    setEntered([]);
    setFeedback("Escucha con calma las campanas...");

    const stepMs = 760;
    target.forEach((noteId, i) => {
      const startTimer = window.setTimeout(() => {
        const note = getEchoBellById(noteId);
        if (note) {
          playGentleBellChime(audioRef, note.frequencyHz);
          setActiveBellId(note.id);
        }
      }, i * stepMs);

      const stopTimer = window.setTimeout(() => {
        setActiveBellId((curr) => (curr === noteId ? null : curr));
      }, i * stepMs + 480);

      timersRef.current.push(startTimer, stopTimer);
    });

    const endTimer = window.setTimeout(() => {
      setIsPlaying(false);
      setActiveBellId(null);
      setFeedback("Ahora es tu turno: toca las campanas en el mismo orden.");
    }, target.length * stepMs + 220);

    timersRef.current.push(endTimer);
  };

  const handleBellTap = (noteId: BellNoteId, frequencyHz: number) => {
    if (!target || isPlaying || levelDone) return;

    playGentleBellChime(audioRef, frequencyHz);
    setActiveBellId(noteId);
    const flashTimer = window.setTimeout(() => {
      setActiveBellId((curr) => (curr === noteId ? null : curr));
    }, 360);
    timersRef.current.push(flashTimer);

    if (!hasListened) {
      setFeedback("Primero toca «Escuchar secuencia» para oír el eco de las campanas.");
      return;
    }

    const nextEntered = [...entered, noteId];
    const status = evaluateBellEchoInput(target, nextEntered);

    if (status === "mismatch") {
      setEntered([]);
      setFeedback(
        "Casi lo logras. Toca «Escuchar secuencia» otra vez y repítelo despacito.",
      );
      return;
    }

    if (status === "completed") {
      setEntered([]);
      setHasListened(false);
      const nextSeq = seqIdx + 1;
      setSeqIdx(nextSeq);
      setFeedback(
        nextSeq < level.sequences.length
          ? "¡Eco perfecto! Toca «Escuchar secuencia» para la siguiente melodía."
          : "¡Escuchaste todas las melodías con mucha calma!",
      );
      return;
    }

    setEntered(nextEntered);
    const remaining = target.length - nextEntered.length;
    setFeedback(
      remaining === 1
        ? "¡Muy bien! Solo falta una campana."
        : `¡Muy bien! Faltan ${remaining} campanas.`,
    );
  };

  return (
    <div className="discovery-game">
      <div className="level-pills" role="group" aria-label="Nivel de eco de campanas">
        {BELL_ECHO_LEVELS.map((lvl) => (
          <button
            key={lvl.id}
            type="button"
            className={`level-pill${levelIdx === lvl.index ? " level-pill--active" : ""}`}
            aria-pressed={levelIdx === lvl.index}
            onClick={() => switchLevel(lvl.index)}
          >
            {lvl.title}
          </button>
        ))}
      </div>

      {levelDone || !target ? (
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Qué oído tan atento!</h3>
          <p>Recordaste cada melodía de {level.noteCount} campanas con serenidad.</p>
          <div className="discovery-tray-pills">
            <button type="button" className="btn-primary" onClick={resetLevel}>
              <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
              Repetir nivel
            </button>
            {levelIdx < BELL_ECHO_LEVELS.length - 1 && (
              <button
                type="button"
                className="btn-secondary"
                onClick={() => switchLevel(levelIdx + 1)}
              >
                Siguiente nivel ({BELL_ECHO_LEVELS[levelIdx + 1].title})
              </button>
            )}
          </div>
        </div>
      ) : (
        <>
          <div className="discovery-prompt-card">
            <span className="discovery-bowl-tag">
              Melodía {seqIdx + 1} de {level.sequences.length}
            </span>
            <strong>Eco de {level.noteCount} campanas</strong>

            <div className="discovery-tray-pills" aria-label="Notas repetidas">
              {target.map((_, slotIdx) => {
                const filledNote = entered[slotIdx]
                  ? getEchoBellById(entered[slotIdx])
                  : undefined;
                return (
                  <span
                    key={slotIdx}
                    className={`discovery-token${
                      filledNote ? " discovery-slot--placed" : ""
                    }`}
                  >
                    {filledNote ? filledNote.label : slotIdx + 1}
                  </span>
                );
              })}
            </div>

            <button
              type="button"
              className="btn-primary btn-sm"
              disabled={isPlaying}
              onClick={playTargetSequence}
            >
              <SpeakerHigh size={16} weight="duotone" aria-hidden="true" />
              {isPlaying ? "Escuchando..." : "Escuchar secuencia"}
            </button>

            <p className="discovery-feedback" role="status" aria-live="polite">
              {feedback}
            </p>
          </div>

          <div
            className="discovery-trays discovery-trays--three"
            role="group"
            aria-label="Campanas pentatónicas"
          >
            {ECHO_BELL_NOTES.map((note) => {
              const isRinging = activeBellId === note.id;
              return (
                <button
                  key={note.id}
                  type="button"
                  disabled={isPlaying}
                  className={`discovery-sound-card${
                    isRinging ? " discovery-slot--placed" : ""
                  }`}
                  style={{ borderColor: note.color }}
                  onClick={() => handleBellTap(note.id, note.frequencyHz)}
                >
                  <BellSimple
                    size={32}
                    weight="duotone"
                    style={{ color: note.color }}
                    aria-hidden="true"
                  />
                  <strong>{note.label}</strong>
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
