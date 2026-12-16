import { useEffect, useRef, useState } from "react";
import {
  ArrowCounterClockwise,
  ArrowUUpLeft,
  DownloadSimple,
  Eraser,
  PaintBrush,
  PencilSimple,
  Stamp,
} from "@phosphor-icons/react";
import {
  CALM_CRAYONS,
  type CanvasTemplateId,
  type StampId,
} from "../../montessori/montessori-activities";

type ToolMode = "crayon" | "watercolor" | "stamp" | "eraser";

const STAMPS: readonly { id: StampId; label: string }[] = [
  { id: "flower", label: "Flor" },
  { id: "leaf", label: "Hoja" },
  { id: "star", label: "Estrella" },
  { id: "butterfly", label: "Mariposa" },
  { id: "cloud", label: "Nube" },
];

const TEMPLATES: readonly { id: CanvasTemplateId; label: string }[] = [
  { id: "blank", label: "Hoja libre" },
  { id: "butterfly", label: "Mariposa" },
  { id: "flower", label: "Flor" },
  { id: "house", label: "Casita" },
];

const STROKE_SIZES = [
  { id: "sm", label: "Fino", width: 6 },
  { id: "md", label: "Medio", width: 13 },
  { id: "lg", label: "Grueso", width: 24 },
] as const;

function drawTemplateGuides(ctx: CanvasRenderingContext2D, template: CanvasTemplateId) {
  if (template === "blank") return;
  ctx.save();
  ctx.strokeStyle = "rgba(83, 100, 91, 0.28)";
  ctx.lineWidth = 4;
  ctx.setLineDash([10, 8]);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  if (template === "butterfly") {
    ctx.beginPath();
    ctx.ellipse(340, 210, 120, 90, -0.25, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(560, 210, 120, 90, 0.25, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(360, 325, 90, 68, 0.2, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(540, 325, 90, 68, -0.2, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.roundRect(432, 140, 36, 220, 18);
    ctx.stroke();
  } else if (template === "flower") {
    ctx.beginPath();
    ctx.moveTo(450, 440);
    ctx.lineTo(450, 250);
    ctx.stroke();
    const petals = [
      [450, 145],
      [525, 195],
      [496, 275],
      [404, 275],
      [375, 195],
    ];
    for (const [px, py] of petals) {
      ctx.beginPath();
      ctx.arc(px, py, 56, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(450, 215, 42, 0, Math.PI * 2);
    ctx.stroke();
  } else if (template === "house") {
    ctx.beginPath();
    ctx.rect(310, 230, 280, 190);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(280, 235);
    ctx.lineTo(450, 105);
    ctx.lineTo(620, 235);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.rect(415, 320, 70, 100);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(690, 120, 45, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

function drawStamp(
  ctx: CanvasRenderingContext2D,
  stamp: StampId,
  x: number,
  y: number,
  color: string,
  scale: number,
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = color;

  if (stamp === "flower") {
    for (let i = 0; i < 5; i += 1) {
      const angle = (i * Math.PI * 2) / 5;
      ctx.beginPath();
      ctx.arc(Math.cos(angle) * 16, Math.sin(angle) * 16, 12, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = "#F5D27B";
    ctx.beginPath();
    ctx.arc(0, 0, 10, 0, Math.PI * 2);
    ctx.fill();
  } else if (stamp === "leaf") {
    ctx.beginPath();
    ctx.moveTo(-22, 22);
    ctx.quadraticCurveTo(-24, -18, 22, -22);
    ctx.quadraticCurveTo(24, 18, -22, 22);
    ctx.fill();
  } else if (stamp === "star") {
    ctx.beginPath();
    for (let i = 0; i < 10; i += 1) {
      const r = i % 2 === 0 ? 26 : 11;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
    ctx.fill();
  } else if (stamp === "butterfly") {
    ctx.beginPath();
    ctx.ellipse(-14, -6, 15, 11, -0.3, 0, Math.PI * 2);
    ctx.ellipse(14, -6, 15, 11, 0.3, 0, Math.PI * 2);
    ctx.ellipse(-11, 10, 11, 8, 0.3, 0, Math.PI * 2);
    ctx.ellipse(11, 10, 11, 8, -0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#2B4D42";
    ctx.beginPath();
    ctx.roundRect(-3, -16, 6, 32, 3);
    ctx.fill();
  } else if (stamp === "cloud") {
    ctx.beginPath();
    ctx.arc(-16, 4, 14, 0, Math.PI * 2);
    ctx.arc(0, -4, 18, 0, Math.PI * 2);
    ctx.arc(18, 4, 14, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function CalmStudioCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawingRef = useRef(false);
  const historyRef = useRef<ImageData[]>([]);
  const [canUndo, setCanUndo] = useState(false);
  const [tool, setTool] = useState<ToolMode>("crayon");
  const [activeColor, setActiveColor] = useState<string>(CALM_CRAYONS[0].hex);
  const [strokeIndex, setStrokeIndex] = useState<number>(1);
  const [activeStamp, setActiveStamp] = useState<StampId>("flower");
  const [template, setTemplate] = useState<CanvasTemplateId>("blank");

  const paintPaper = (nextTemplate: CanvasTemplateId) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    ctx.fillStyle = "#FFFDF9";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    drawTemplateGuides(ctx, nextTemplate);
    historyRef.current = [];
    setCanUndo(false);
  };

  useEffect(() => {
    paintPaper("blank");
  }, []);

  const saveSnapshot = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const snapshot = ctx.getImageData(0, 0, canvas.width, canvas.height);
    historyRef.current = [...historyRef.current.slice(-14), snapshot];
    setCanUndo(true);
  };

  const handleUndo = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || historyRef.current.length === 0) return;
    const previous = historyRef.current[historyRef.current.length - 1];
    historyRef.current = historyRef.current.slice(0, -1);
    ctx.putImageData(previous, 0, 0);
    setCanUndo(historyRef.current.length > 0);
  };

  const getPoint = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) * canvas.width) / rect.width,
      y: ((event.clientY - rect.top) * canvas.height) / rect.height,
    };
  };

  const startStroke = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const pt = getPoint(event);
    if (!canvas || !ctx || !pt) return;

    saveSnapshot();
    const size = STROKE_SIZES[strokeIndex].width;

    if (tool === "stamp") {
      drawStamp(ctx, activeStamp, pt.x, pt.y, activeColor, 0.8 + strokeIndex * 0.35);
      return;
    }

    canvas.setPointerCapture(event.pointerId);
    drawingRef.current = true;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(pt.x, pt.y);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    if (tool === "eraser") {
      ctx.globalAlpha = 1;
      ctx.lineWidth = size * 2.2;
      ctx.strokeStyle = "#FFFDF9";
    } else if (tool === "watercolor") {
      ctx.globalAlpha = 0.22;
      ctx.lineWidth = size * 2.4;
      ctx.strokeStyle = activeColor;
    } else {
      ctx.globalAlpha = 0.95;
      ctx.lineWidth = size;
      ctx.strokeStyle = activeColor;
    }
    ctx.lineTo(pt.x + 0.1, pt.y + 0.1);
    ctx.stroke();
  };

  const continueStroke = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    const ctx = canvasRef.current?.getContext("2d");
    const pt = getPoint(event);
    if (!ctx || !pt) return;
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
  };

  const endStroke = () => {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    canvasRef.current?.getContext("2d")?.restore();
  };

  const downloadArtwork = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = "dibujo-miralu.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  return (
    <div className="montessori-board">
      <div className="montessori-board-head">
        <div>
          <h3>Taller de dibujo tranquilo</h3>
          <p className="child-subtitle">
            Pinta con crayón, acuarela suave o estampas Montessori, sobre hoja libre o plantilla.
          </p>
        </div>
        <div className="studio-top-actions">
          <button
            type="button"
            className="btn-secondary btn-sm"
            disabled={!canUndo}
            onClick={handleUndo}
          >
            <ArrowUUpLeft size={17} weight="duotone" aria-hidden="true" />
            Deshacer
          </button>
          <button
            type="button"
            className="btn-secondary btn-sm"
            onClick={() => paintPaper(template)}
          >
            <ArrowCounterClockwise size={17} weight="duotone" aria-hidden="true" />
            Hoja limpia
          </button>
          <button
            type="button"
            className="btn-primary btn-sm"
            onClick={downloadArtwork}
          >
            <DownloadSimple size={17} weight="duotone" aria-hidden="true" />
            Guardar
          </button>
        </div>
      </div>

      <div className="studio-toolbar">
        <div className="studio-tool-group" role="group" aria-label="Herramienta de dibujo">
          <button
            type="button"
            className={`studio-tool-btn${tool === "crayon" ? " studio-tool-btn--active" : ""}`}
            aria-pressed={tool === "crayon"}
            onClick={() => setTool("crayon")}
          >
            <PencilSimple size={18} weight="duotone" aria-hidden="true" />
            Crayón
          </button>
          <button
            type="button"
            className={`studio-tool-btn${tool === "watercolor" ? " studio-tool-btn--active" : ""}`}
            aria-pressed={tool === "watercolor"}
            onClick={() => setTool("watercolor")}
          >
            <PaintBrush size={18} weight="duotone" aria-hidden="true" />
            Acuarela
          </button>
          <button
            type="button"
            className={`studio-tool-btn${tool === "stamp" ? " studio-tool-btn--active" : ""}`}
            aria-pressed={tool === "stamp"}
            onClick={() => setTool("stamp")}
          >
            <Stamp size={18} weight="duotone" aria-hidden="true" />
            Sellos
          </button>
          <button
            type="button"
            className={`studio-tool-btn${tool === "eraser" ? " studio-tool-btn--active" : ""}`}
            aria-pressed={tool === "eraser"}
            onClick={() => setTool("eraser")}
          >
            <Eraser size={18} weight="duotone" aria-hidden="true" />
            Borrador
          </button>
        </div>

        <div className="studio-tool-group" role="group" aria-label="Tamaño de trazo">
          {STROKE_SIZES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              className={`size-pill${strokeIndex === idx ? " size-pill--active" : ""}`}
              aria-pressed={strokeIndex === idx}
              onClick={() => setStrokeIndex(idx)}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {tool === "stamp" && (
        <div className="level-pills" role="group" aria-label="Elegir sello">
          {STAMPS.map((s) => (
            <button
              key={s.id}
              type="button"
              className={`level-pill${activeStamp === s.id ? " level-pill--active" : ""}`}
              aria-pressed={activeStamp === s.id}
              onClick={() => setActiveStamp(s.id)}
            >
              {s.label}
            </button>
          ))}
        </div>
      )}

      <div className="crayon-bar" role="group" aria-label="Colores Montessori">
        {CALM_CRAYONS.map((crayon) => {
          const active = tool !== "eraser" && activeColor === crayon.hex;
          return (
            <button
              key={crayon.id}
              type="button"
              className={`crayon-btn${active ? " crayon-btn--active" : ""}`}
              style={{ backgroundColor: crayon.hex }}
              aria-label={`Color ${crayon.label}`}
              aria-pressed={active}
              onClick={() => {
                if (tool === "eraser") setTool("crayon");
                setActiveColor(crayon.hex);
              }}
            />
          );
        })}
      </div>

      <div className="calm-canvas-frame">
        <canvas
          ref={canvasRef}
          width={900}
          height={480}
          className="calm-canvas"
          aria-label="Hoja de dibujo libre"
          onPointerDown={startStroke}
          onPointerMove={continueStroke}
          onPointerUp={endStroke}
          onPointerCancel={endStroke}
        />
      </div>

      <div className="template-strip" role="group" aria-label="Plantillas para colorear">
        <span className="template-strip-label">Plantilla:</span>
        {TEMPLATES.map((tpl) => (
          <button
            key={tpl.id}
            type="button"
            className={`level-pill${template === tpl.id ? " level-pill--active" : ""}`}
            aria-pressed={template === tpl.id}
            onClick={() => {
              setTemplate(tpl.id);
              paintPaper(tpl.id);
            }}
          >
            {tpl.label}
          </button>
        ))}
      </div>
    </div>
  );
}
