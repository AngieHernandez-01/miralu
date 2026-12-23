import { useEffect, useRef, useState } from "react";
import { ArrowCounterClockwise, SpeakerHigh } from "@phosphor-icons/react";
import { speakCalmSpanish, useSpeechAvailable } from "../../montessori/calm-speech";
import { SANDPAPER_SETS } from "../../montessori/montessori-advanced";

export function SandpaperTraceGame() {
  const speechAvailable = useSpeechAvailable();
  const [setIndex, setSetIndex] = useState(0);
  const [glyphIndex, setGlyphIndex] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawingRef = useRef(false);

  const currentSet = SANDPAPER_SETS[setIndex];
  const glyph = currentSet.glyphs[glyphIndex];

  const resetBoard = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  useEffect(() => {
    resetBoard();
  }, [setIndex, glyphIndex]);

  const getPoint = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) * canvas.width) / rect.width,
      y: ((event.clientY - rect.top) * canvas.height) / rect.height,
    };
  };

  const startTrace = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const pt = getPoint(event);
    if (!canvas || !ctx || !pt) return;
    canvas.setPointerCapture(event.pointerId);
    drawingRef.current = true;
    ctx.beginPath();
    ctx.moveTo(pt.x, pt.y);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 24;
    ctx.strokeStyle = "#D47555";
    ctx.lineTo(pt.x + 0.1, pt.y + 0.1);
    ctx.stroke();
  };

  const moveTrace = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    const ctx = canvasRef.current?.getContext("2d");
    const pt = getPoint(event);
    if (!ctx || !pt) return;
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
  };

  const endTrace = () => {
    drawingRef.current = false;
  };

  return (
    <div className="montessori-board">
      <div className="montessori-board-head">
        <div>
          <h3>Letras y números de lija</h3>
          <p className="child-subtitle">
            Sigue la forma grande con tu dedo o el mouse despacio para aprender su trazo.
          </p>
        </div>
        <div className="studio-top-actions">
          {speechAvailable && (
            <button
              type="button"
              className="btn-secondary btn-sm"
              onClick={() =>
                speakCalmSpanish(
                  setIndex === 0 ? `Traza la letra ${glyph}` : `Traza el número ${glyph}`,
                )
              }
            >
              <SpeakerHigh size={18} weight="duotone" aria-hidden="true" />
              Escuchar
            </button>
          )}
          <button type="button" className="btn-secondary btn-sm" onClick={resetBoard}>
            <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
            Borrar trazo
          </button>
        </div>
      </div>

      <div className="level-pills" role="group" aria-label="Elegir vocales o números">
        {SANDPAPER_SETS.map((s) => (
          <button
            key={s.index}
            type="button"
            className={`level-pill${setIndex === s.index ? " level-pill--active" : ""}`}
            aria-pressed={setIndex === s.index}
            onClick={() => {
              setSetIndex(s.index);
              setGlyphIndex(0);
            }}
          >
            {s.title}
          </button>
        ))}
      </div>

      <div className="sandpaper-glyph-pills" role="group" aria-label="Elegir carácter">
        {currentSet.glyphs.map((g, idx) => (
          <button
            key={g}
            type="button"
            className={`glyph-pill${glyphIndex === idx ? " glyph-pill--active" : ""}`}
            aria-pressed={glyphIndex === idx}
            onClick={() => setGlyphIndex(idx)}
          >
            {g}
          </button>
        ))}
      </div>

      <div className="sandpaper-tablet">
        <span className="sandpaper-guide-glyph" aria-hidden="true">
          {glyph}
        </span>
        <canvas
          ref={canvasRef}
          width={640}
          height={420}
          className="sandpaper-canvas"
          aria-label={`Tablilla para trazar ${glyph}`}
          onPointerDown={startTrace}
          onPointerMove={moveTrace}
          onPointerUp={endTrace}
          onPointerCancel={endTrace}
        />
      </div>
    </div>
  );
}
