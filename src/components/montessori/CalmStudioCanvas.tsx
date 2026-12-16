import { useEffect, useRef, useState } from "react";
import {
  ArrowCounterClockwise,
  ArrowUUpLeft,
  DownloadSimple,
  Eraser,
  PaintBrush,
  PaintBucket,
  PencilSimple,
  Stamp,
} from "@phosphor-icons/react";
import {
  CALM_CRAYONS,
  type StampId,
} from "../../montessori/montessori-activities";

type ToolMode = "crayon" | "watercolor" | "fill" | "stamp" | "eraser";
type CroquisId = "blank" | "butterfly" | "turtle" | "house" | "boat" | "flower";

const STAMPS: readonly { id: StampId; label: string }[] = [
  { id: "flower", label: "Flor" },
  { id: "leaf", label: "Hoja" },
  { id: "star", label: "Estrella" },
  { id: "butterfly", label: "Mariposa" },
  { id: "cloud", label: "Nube" },
];

const CROQUIS_TEMPLATES: readonly { id: CroquisId; label: string }[] = [
  { id: "butterfly", label: "Mariposa" },
  { id: "turtle", label: "Tortuga" },
  { id: "house", label: "Casita" },
  { id: "boat", label: "Barco" },
  { id: "flower", label: "Flor" },
  { id: "blank", label: "Hoja libre" },
];

const STROKE_SIZES = [
  { id: "sm", label: "Fino", width: 7 },
  { id: "md", label: "Medio", width: 14 },
  { id: "lg", label: "Grueso", width: 26 },
] as const;

function CroquisOverlaySvg({
  svgRef,
  template,
  fills,
  interactive,
  onFillRegion,
}: {
  svgRef: React.RefObject<SVGSVGElement | null>;
  template: CroquisId;
  fills: Readonly<Record<string, string>>;
  interactive: boolean;
  onFillRegion(regionId: string): void;
}) {
  if (template === "blank") return null;

  const regionProps = (id: string) => ({
    fill: fills[id] ?? "transparent",
    stroke: "#26332C",
    strokeWidth: 4.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    style: interactive ? { cursor: "pointer" } : undefined,
    onClick: interactive ? () => onFillRegion(id) : undefined,
  });

  return (
    <svg
      ref={svgRef}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 900 480"
      className={`croquis-svg${interactive ? " croquis-svg--interactive" : ""}`}
      aria-hidden={!interactive}
    >
      {template === "butterfly" && (
        <>
          <ellipse cx="320" cy="185" rx="135" ry="96" transform="rotate(-16 320 185)" {...regionProps("bf-wing-tl")} />
          <ellipse cx="580" cy="185" rx="135" ry="96" transform="rotate(16 580 185)" {...regionProps("bf-wing-tr")} />
          <ellipse cx="345" cy="325" rx="98" ry="74" transform="rotate(14 345 325)" {...regionProps("bf-wing-bl")} />
          <ellipse cx="555" cy="325" rx="98" ry="74" transform="rotate(-14 555 325)" {...regionProps("bf-wing-br")} />
          <circle cx="295" cy="175" r="34" {...regionProps("bf-dot-tl")} />
          <circle cx="605" cy="175" r="34" {...regionProps("bf-dot-tr")} />
          <circle cx="340" cy="328" r="24" {...regionProps("bf-dot-bl")} />
          <circle cx="560" cy="328" r="24" {...regionProps("bf-dot-br")} />
          <rect x="424" y="138" width="52" height="242" rx="26" {...regionProps("bf-body")} />
          <circle cx="450" cy="112" r="34" {...regionProps("bf-head")} />
          <path d="M436 82C418 42 386 34 374 44" fill="none" stroke="#26332C" strokeWidth="5" strokeLinecap="round" />
          <path d="M464 82C482 42 514 34 526 44" fill="none" stroke="#26332C" strokeWidth="5" strokeLinecap="round" />
          <circle cx="438" cy="108" r="4" fill="#26332C" />
          <circle cx="462" cy="108" r="4" fill="#26332C" />
          <path d="M440 122C446 128 454 128 460 122" fill="none" stroke="#26332C" strokeWidth="4" strokeLinecap="round" />
        </>
      )}

      {template === "turtle" && (
        <>
          <circle cx="745" cy="95" r="46" {...regionProps("tu-sun")} />
          <rect x="265" y="348" width="64" height="66" rx="22" {...regionProps("tu-leg-l")} />
          <rect x="510" y="348" width="64" height="66" rx="22" {...regionProps("tu-leg-r")} />
          <circle cx="668" cy="285" r="56" {...regionProps("tu-head")} />
          <path d="M210 355C210 205 315 135 420 135C525 135 620 205 620 355H210Z" {...regionProps("tu-shell")} />
          <polygon points="420,165 490,220 465,300 375,300 350,220" {...regionProps("tu-shell-center")} />
          <circle cx="688" cy="272" r="5" fill="#26332C" />
          <path d="M666 302C680 312 698 310 708 298" fill="none" stroke="#26332C" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M90 426C170 408 240 442 320 424C400 406 470 442 550 424C630 406 710 442 810 424" fill="none" stroke="#26332C" strokeWidth="4" strokeLinecap="round" />
        </>
      )}

      {template === "house" && (
        <>
          <circle cx="745" cy="96" r="48" {...regionProps("ho-sun")} />
          <path d="M120 125C120 105 136 92 156 92C164 72 186 62 208 66C228 70 242 84 246 102C262 104 274 116 274 132H120V125Z" {...regionProps("ho-cloud")} />
          <rect x="275" y="218" width="350" height="214" rx="12" {...regionProps("ho-wall")} />
          <polygon points="235,226 450,76 665,226" {...regionProps("ho-roof")} />
          <rect x="520" y="95" width="44" height="72" rx="6" {...regionProps("ho-chimney")} />
          <rect x="410" y="308" width="84" height="124" rx="14" {...regionProps("ho-door")} />
          <rect x="312" y="264" width="66" height="66" rx="10" {...regionProps("ho-win-l")} />
          <rect x="522" y="264" width="66" height="66" rx="10" {...regionProps("ho-win-r")} />
          <rect x="135" y="318" width="28" height="114" rx="8" {...regionProps("ho-trunk")} />
          <circle cx="149" cy="272" r="58" {...regionProps("ho-tree")} />
        </>
      )}

      {template === "boat" && (
        <>
          <circle cx="748" cy="94" r="46" {...regionProps("bo-sun")} />
          <path d="M128 118C128 98 144 86 164 86C172 68 194 58 214 62C232 66 246 80 250 96C264 98 274 110 274 124H128V118Z" {...regionProps("bo-cloud")} />
          <polygon points="445,86 445,294 270,294" {...regionProps("bo-sail-l")} />
          <polygon points="468,118 468,294 612,294" {...regionProps("bo-sail-r")} />
          <path d="M210 314H690L625 404H275L210 314Z" {...regionProps("bo-hull")} />
          <circle cx="370" cy="358" r="18" {...regionProps("bo-port-1")} />
          <circle cx="450" cy="358" r="18" {...regionProps("bo-port-2")} />
          <circle cx="530" cy="358" r="18" {...regionProps("bo-port-3")} />
          <path d="M70 426C150 404 230 444 310 422C390 400 470 444 550 422C630 400 710 444 830 422" fill="none" stroke="#26332C" strokeWidth="4.5" strokeLinecap="round" />
        </>
      )}

      {template === "flower" && (
        <>
          <rect x="438" y="255" width="24" height="190" rx="12" {...regionProps("fl-stem")} />
          <ellipse cx="368" cy="360" rx="68" ry="34" transform="rotate(-24 368 360)" {...regionProps("fl-leaf-l")} />
          <ellipse cx="532" cy="360" rx="68" ry="34" transform="rotate(24 532 360)" {...regionProps("fl-leaf-r")} />
          <circle cx="450" cy="112" r="56" {...regionProps("fl-p1")} />
          <circle cx="534" cy="158" r="56" {...regionProps("fl-p2")} />
          <circle cx="534" cy="246" r="56" {...regionProps("fl-p3")} />
          <circle cx="450" cy="292" r="56" {...regionProps("fl-p4")} />
          <circle cx="366" cy="246" r="56" {...regionProps("fl-p5")} />
          <circle cx="366" cy="158" r="56" {...regionProps("fl-p6")} />
          <circle cx="450" cy="202" r="52" {...regionProps("fl-center")} />
          <circle cx="436" cy="194" r="4" fill="#26332C" />
          <circle cx="464" cy="194" r="4" fill="#26332C" />
          <path d="M434 214C442 224 458 224 466 214" fill="none" stroke="#26332C" strokeWidth="4.5" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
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

interface StudioSnapshot {
  image: ImageData;
  fills: Record<string, string>;
}

export function CalmStudioCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const drawingRef = useRef(false);
  const historyRef = useRef<StudioSnapshot[]>([]);
  const [canUndo, setCanUndo] = useState(false);
  const [tool, setTool] = useState<ToolMode>("fill");
  const [activeColor, setActiveColor] = useState<string>(CALM_CRAYONS[2].hex);
  const [strokeIndex, setStrokeIndex] = useState<number>(1);
  const [activeStamp, setActiveStamp] = useState<StampId>("flower");
  const [template, setTemplate] = useState<CroquisId>("butterfly");
  const [regionFills, setRegionFills] = useState<Record<string, string>>({});

  const resetPaper = (nextTemplate: CroquisId) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (canvas && ctx) {
      ctx.fillStyle = "#FFFDF9";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    historyRef.current = [];
    setCanUndo(false);
    setRegionFills({});
    if (nextTemplate === "blank" && tool === "fill") {
      setTool("crayon");
    }
  };

  useEffect(() => {
    resetPaper("butterfly");
  }, []);

  const saveSnapshot = (currentFills: Record<string, string> = regionFills) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const snapshot: StudioSnapshot = {
      image: ctx.getImageData(0, 0, canvas.width, canvas.height),
      fills: { ...currentFills },
    };
    historyRef.current = [...historyRef.current.slice(-19), snapshot];
    setCanUndo(true);
  };

  const handleUndo = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || historyRef.current.length === 0) return;
    const previous = historyRef.current[historyRef.current.length - 1];
    historyRef.current = historyRef.current.slice(0, -1);
    ctx.putImageData(previous.image, 0, 0);
    setRegionFills(previous.fills);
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
    if (tool === "fill") return;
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

  const triggerPngDownload = (dataUrl: string) => {
    const link = document.createElement("a");
    link.download = `miralu-${template}.png`;
    link.href = dataUrl;
    link.click();
  };

  const downloadArtwork = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const svgEl = svgRef.current;
    if (!svgEl || template === "blank") {
      triggerPngDownload(canvas.toDataURL("image/png"));
      return;
    }

    const exportCanvas = document.createElement("canvas");
    exportCanvas.width = canvas.width;
    exportCanvas.height = canvas.height;
    const exportCtx = exportCanvas.getContext("2d");
    if (!exportCtx) {
      triggerPngDownload(canvas.toDataURL("image/png"));
      return;
    }

    exportCtx.drawImage(canvas, 0, 0);
    const serialized = new XMLSerializer().serializeToString(svgEl);
    const svgDataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(serialized)}`;
    const img = new Image();
    img.onload = () => {
      exportCtx.drawImage(img, 0, 0, exportCanvas.width, exportCanvas.height);
      triggerPngDownload(exportCanvas.toDataURL("image/png"));
    };
    img.onerror = () => triggerPngDownload(canvas.toDataURL("image/png"));
    img.src = svgDataUrl;
  };

  return (
    <div className="montessori-board">
      <div className="montessori-board-head">
        <div>
          <h3>Libro de colorear y taller</h3>
          <p className="child-subtitle">
            Elige un croquis para rellenar con un toque o pinta libremente con crayón, acuarela y sellos sin borrar las líneas.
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
            onClick={() => resetPaper(template)}
          >
            <ArrowCounterClockwise size={17} weight="duotone" aria-hidden="true" />
            Limpiar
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

      <div className="template-strip" role="group" aria-label="Elegir croquis para colorear">
        <span className="template-strip-label">Dibujo:</span>
        {CROQUIS_TEMPLATES.map((tpl) => (
          <button
            key={tpl.id}
            type="button"
            className={`level-pill${template === tpl.id ? " level-pill--active" : ""}`}
            aria-pressed={template === tpl.id}
            onClick={() => {
              setTemplate(tpl.id);
              resetPaper(tpl.id);
            }}
          >
            {tpl.label}
          </button>
        ))}
      </div>

      <div className="studio-toolbar">
        <div className="studio-tool-group" role="group" aria-label="Herramienta de dibujo">
          {template !== "blank" && (
            <button
              type="button"
              className={`studio-tool-btn${tool === "fill" ? " studio-tool-btn--active" : ""}`}
              aria-pressed={tool === "fill"}
              onClick={() => setTool("fill")}
            >
              <PaintBucket size={18} weight="duotone" aria-hidden="true" />
              Rellenar
            </button>
          )}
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

        {tool !== "fill" && (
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
        )}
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
          aria-label="Hoja de dibujo y coloreado"
          onPointerDown={startStroke}
          onPointerMove={continueStroke}
          onPointerUp={endStroke}
          onPointerCancel={endStroke}
        />
        <CroquisOverlaySvg
          svgRef={svgRef}
          template={template}
          fills={regionFills}
          interactive={tool === "fill"}
          onFillRegion={(regionId) => {
            saveSnapshot(regionFills);
            setRegionFills((prev) => ({ ...prev, [regionId]: activeColor }));
          }}
        />
      </div>
    </div>
  );
}
