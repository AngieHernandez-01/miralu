import { useRef, useState } from "react";
import {
  ArrowCounterClockwise,
  CheckCircle,
  MusicNotes,
  SpeakerHigh,
} from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  getInstrumentsForLevel,
  INSTRUMENT_FAMILIES,
  INSTRUMENT_LEVELS,
  isCorrectInstrumentFamily,
  type InstrumentFamilyId,
  type MusicalInstrumentItem,
} from "../../montessori/montessori-world-pack";

function playGentleInstrumentPreview(
  ctxRef: React.MutableRefObject<AudioContext | null>,
  instrument: MusicalInstrumentItem,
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
    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const gain = ctx.createGain();
    const harmGain = ctx.createGain();

    if (instrument.familyId === "cuerda") {
      // Warm plucked string envelope
      osc.type = "triangle";
      osc.frequency.setValueAtTime(instrument.frequencyHz, now);
      harmonic.type = "sine";
      harmonic.frequency.setValueAtTime(instrument.frequencyHz * 2, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.18, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.95);

      harmGain.gain.setValueAtTime(0.001, now);
      harmGain.gain.exponentialRampToValueAtTime(0.05, now + 0.015);
      harmGain.gain.exponentialRampToValueAtTime(0.0005, now + 0.45);
    } else if (instrument.familyId === "viento") {
      // Soft breathy wind envelope
      osc.type = "sine";
      osc.frequency.setValueAtTime(instrument.frequencyHz, now);
      harmonic.type = "triangle";
      harmonic.frequency.setValueAtTime(instrument.frequencyHz * 1.5, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.15, now + 0.14);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.85);

      harmGain.gain.setValueAtTime(0.001, now);
      harmGain.gain.exponentialRampToValueAtTime(0.03, now + 0.14);
      harmGain.gain.exponentialRampToValueAtTime(0.0005, now + 0.7);
    } else {
      // Gentle percussion (warm drum or crystalline chime)
      osc.type = "sine";
      osc.frequency.setValueAtTime(instrument.frequencyHz, now);
      if (instrument.id === "tambor") {
        osc.frequency.exponentialRampToValueAtTime(
          instrument.frequencyHz * 0.68,
          now + 0.25,
        );
      }
      harmonic.type = "triangle";
      harmonic.frequency.setValueAtTime(instrument.frequencyHz * 2.5, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.2, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.55);

      harmGain.gain.setValueAtTime(0.001, now);
      harmGain.gain.exponentialRampToValueAtTime(0.04, now + 0.01);
      harmGain.gain.exponentialRampToValueAtTime(0.0005, now + 0.25);
    }

    osc.connect(gain);
    harmonic.connect(harmGain);
    gain.connect(ctx.destination);
    harmGain.connect(ctx.destination);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + 1.0);
    harmonic.stop(now + 0.75);
  } catch {
    // Audio playback unavailable in non-interactive environments.
  }
}

export function MusicalInstrumentsGame() {
  const audioRef = useRef<AudioContext | null>(null);
  const [levelIdx, setLevelIdx] = useState(0);
  const [itemIdx, setItemIdx] = useState(0);
  const [placedByFamily, setPlacedByFamily] = useState<
    Record<InstrumentFamilyId, string[]>
  >({
    cuerda: [],
    viento: [],
    percusion: [],
  });
  const [feedback, setFeedback] = useState(
    "Escucha el instrumento y colócalo en su familia: Cuerda, Viento o Percusión.",
  );

  const level = INSTRUMENT_LEVELS[levelIdx] ?? INSTRUMENT_LEVELS[0];
  const instruments = getInstrumentsForLevel(level.id);
  const activeInstrument = instruments[itemIdx] ?? null;
  const done = itemIdx >= instruments.length;

  const switchLevel = (nextIdx: number) => {
    setLevelIdx(nextIdx);
    setItemIdx(0);
    setPlacedByFamily({ cuerda: [], viento: [], percusion: [] });
    setFeedback(
      "Escucha el instrumento y colócalo en su familia: Cuerda, Viento o Percusión.",
    );
  };

  const handleChooseFamily = (familyId: InstrumentFamilyId, familyLabel: string) => {
    if (!activeInstrument) return;

    if (isCorrectInstrumentFamily(activeInstrument.id, familyId)) {
      playGentleInstrumentPreview(audioRef, activeInstrument);
      setPlacedByFamily((prev) => ({
        ...prev,
        [familyId]: [...prev[familyId], activeInstrument.label],
      }));
      setItemIdx((prev) => prev + 1);
      setFeedback(
        `¡Sí! ${activeInstrument.label} pertenece a la familia de ${familyLabel.toLowerCase()}.`,
      );
    } else {
      setFeedback(
        `Escuchemos con calma: ${activeInstrument.clue}`,
      );
    }
  };

  return (
    <div className="discovery-game">
      <div
        className="level-pills"
        role="group"
        aria-label="Nivel de familia de instrumentos"
      >
        {INSTRUMENT_LEVELS.map((lvl) => (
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

      {done || !activeInstrument ? (
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Orquesta ordenada con armonía!</h3>
          <p>
            Clasificaste los {instruments.length} instrumentos en Cuerda, Viento y
            Percusión.
          </p>
          <div className="discovery-tray-pills">
            <button
              type="button"
              className="btn-primary"
              onClick={() => switchLevel(levelIdx)}
            >
              <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
              Repetir nivel
            </button>
            {levelIdx < INSTRUMENT_LEVELS.length - 1 && (
              <button
                type="button"
                className="btn-secondary"
                onClick={() => switchLevel(levelIdx + 1)}
              >
                Siguiente nivel ({INSTRUMENT_LEVELS[levelIdx + 1].title})
              </button>
            )}
          </div>
        </div>
      ) : (
        <>
          <div className="discovery-prompt-card">
            <span className="discovery-bowl-tag">
              Instrumento {itemIdx + 1} de {instruments.length}
            </span>
            <span className="discovery-tray-emoji" aria-hidden="true">
              {activeInstrument.emoji}
            </span>
            <strong>{activeInstrument.label}</strong>

            <div className="discovery-tray-pills">
              <button
                type="button"
                className="btn-primary btn-sm"
                onClick={() => playGentleInstrumentPreview(audioRef, activeInstrument)}
              >
                <MusicNotes size={16} weight="duotone" aria-hidden="true" />
                Escuchar sonido
              </button>
              <button
                type="button"
                className="btn-secondary btn-sm"
                onClick={() =>
                  speakCalmSpanish(
                    `${activeInstrument.label}. ${activeInstrument.clue}`,
                  )
                }
              >
                <SpeakerHigh size={16} weight="duotone" aria-hidden="true" />
                Escuchar pista
              </button>
            </div>

            <p className="discovery-feedback" role="status" aria-live="polite">
              {feedback}
            </p>
          </div>

          <div
            className="discovery-trays discovery-trays--three"
            role="group"
            aria-label="Familias de instrumentos"
          >
            {INSTRUMENT_FAMILIES.map((family) => {
              const placed = placedByFamily[family.id];
              return (
                <button
                  key={family.id}
                  type="button"
                  className="discovery-sound-card"
                  style={{ borderColor: family.accentHex }}
                  onClick={() => handleChooseFamily(family.id, family.label)}
                >
                  <span className="discovery-tray-emoji" aria-hidden="true">
                    {family.emoji}
                  </span>
                  <strong>{family.label}</strong>
                  <span className="discovery-bowl-tag">
                    {placed.length > 0 ? placed.join(" · ") : family.description}
                  </span>
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
