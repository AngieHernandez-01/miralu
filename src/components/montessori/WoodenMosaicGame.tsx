import { useState } from "react";
import { ArrowCounterClockwise, CheckCircle, SpeakerHigh } from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  countMatchingMosaicCells,
  createEmptyMosaicGrid,
  getMosaicColorHex,
  isMosaicPatternComplete,
  MOSAIC_PALETTE,
  MOSAIC_PATTERNS,
  paintMosaicCell,
  type MosaicColorId,
} from "../../montessori/montessori-life-pack";

export function WoodenMosaicGame() {
  const [patternIdx, setPatternIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState<MosaicColorId>("terracotta");
  const [grid, setGrid] = useState<readonly (MosaicColorId | null)[]>(() =>
    createEmptyMosaicGrid(MOSAIC_PATTERNS[0].size),
  );
  const [feedback, setFeedback] = useState(
    "Elige un color de madera y toca los cuadritos para copiar el modelo.",
  );

  const pattern = MOSAIC_PATTERNS[patternIdx] ?? MOSAIC_PATTERNS[0];
  const matched = countMatchingMosaicCells(grid, pattern.cells);
  const complete = isMosaicPatternComplete(grid, pattern.cells);
  const activeTile = MOSAIC_PALETTE.find((tile) => tile.id === selectedColor) ?? MOSAIC_PALETTE[0];

  const switchPattern = (nextIdx: number) => {
    const nextPattern = MOSAIC_PATTERNS[nextIdx] ?? MOSAIC_PATTERNS[0];
    setPatternIdx(nextIdx);
    setGrid(createEmptyMosaicGrid(nextPattern.size));
    setFeedback("Elige un color de madera y toca los cuadritos para copiar el modelo.");
  };

  const handleSelectColor = (colorId: MosaicColorId, label: string) => {
    setSelectedColor(colorId);
    setFeedback(`Color elegido: ${label}. Ahora toca un cuadrito en tu tablero.`);
  };

  const handlePaintCell = (cellIndex: number) => {
    if (complete) return;
    const nextGrid = paintMosaicCell(grid, cellIndex, selectedColor);
    setGrid(nextGrid);

    if (isMosaicPatternComplete(nextGrid, pattern.cells)) {
      const msg = `¡Hermoso mosaico! Completaste ${pattern.title.toLowerCase()} con calma y atención.`;
      setFeedback(msg);
      speakCalmSpanish(msg);
    } else if (nextGrid[cellIndex] === pattern.cells[cellIndex]) {
      setFeedback("¡Ese color coincide con el modelo!");
    } else {
      setFeedback("Observa el modelo con calma; puedes tocar de nuevo para cambiar el color.");
    }
  };

  const clearBoard = () => {
    setGrid(createEmptyMosaicGrid(pattern.size));
    setFeedback("Tablero limpio. Copia el modelo paso a paso.");
  };

  const cellSize = pattern.size === 2 ? 68 : 56;
  const gridTemplate = `repeat(${pattern.size}, ${cellSize}px)`;

  return (
    <div className="discovery-game">
      <div className="level-pills" role="group" aria-label="Nivel de mosaico de madera">
        {MOSAIC_PATTERNS.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            className={`level-pill${patternIdx === idx ? " level-pill--active" : ""}`}
            aria-pressed={patternIdx === idx}
            onClick={() => switchPattern(idx)}
          >
            {item.levelLabel}
          </button>
        ))}
      </div>

      <div className="discovery-prompt-card">
        <span className="discovery-bowl-tag">
          {pattern.title} · {matched} de {pattern.cells.length} piezas
        </span>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "24px",
            justifyContent: "center",
            alignItems: "center",
            margin: "8px 0",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
            <small>Modelo</small>
            <div
              role="img"
              aria-label={`Modelo ${pattern.title} de ${pattern.size} por ${pattern.size}`}
              style={{
                display: "grid",
                gridTemplateColumns: gridTemplate,
                gap: "8px",
                padding: "12px",
                borderRadius: "18px",
                backgroundColor: "#F2E6D5",
                border: "2px solid #DEC9AA",
              }}
            >
              {pattern.cells.map((colorId, idx) => (
                <span
                  key={`model-${idx}`}
                  aria-hidden="true"
                  style={{
                    width: `${cellSize}px`,
                    height: `${cellSize}px`,
                    borderRadius: "12px",
                    backgroundColor: getMosaicColorHex(colorId),
                    boxShadow: "inset 0 -3px 0 rgba(36, 79, 68, 0.14)",
                  }}
                />
              ))}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
            <small>Tu mosaico</small>
            <div
              role="group"
              aria-label="Tablero de mosaico de madera"
              style={{
                display: "grid",
                gridTemplateColumns: gridTemplate,
                gap: "8px",
                padding: "12px",
                borderRadius: "18px",
                backgroundColor: "#EFE0C9",
                border: "2px solid #D4BC97",
              }}
            >
              {grid.map((cellColor, idx) => {
                const tileInfo = MOSAIC_PALETTE.find((tile) => tile.id === cellColor);
                return (
                  <button
                    key={`cell-${idx}`}
                    type="button"
                    aria-label={`Casilla ${idx + 1}: ${tileInfo ? tileInfo.label : "vacía"}`}
                    onClick={() => handlePaintCell(idx)}
                    style={{
                      width: `${cellSize}px`,
                      height: `${cellSize}px`,
                      borderRadius: "12px",
                      border: cellColor ? "2px solid rgba(36, 79, 68, 0.18)" : "2px dashed #C3A882",
                      backgroundColor: cellColor ? getMosaicColorHex(cellColor) : "#FFFDF9",
                      cursor: complete ? "default" : "pointer",
                      transition: "transform 150ms ease, background-color 150ms ease",
                    }}
                  />
                );
              })}
            </div>
          </div>
        </div>

        <div className="discovery-tray-pills">
          <button
            type="button"
            className="btn-secondary btn-sm"
            onClick={() =>
              speakCalmSpanish(
                `Mosaico ${pattern.title}. Elige un color de madera y toca los cuadritos para copiar el modelo.`,
              )
            }
          >
            <SpeakerHigh size={16} weight="duotone" aria-hidden="true" />
            Escuchar guía
          </button>
          <button type="button" className="btn-secondary btn-sm" onClick={clearBoard}>
            <ArrowCounterClockwise size={16} weight="duotone" aria-hidden="true" />
            Limpiar tablero
          </button>
        </div>

        <p className="discovery-feedback" role="status" aria-live="polite">
          {feedback}
        </p>
      </div>

      {complete ? (
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Mosaico terminado!</h3>
          <p>Copiaste cada color en su lugar con mucha paciencia.</p>
          <div className="discovery-tray-pills">
            {patternIdx + 1 < MOSAIC_PATTERNS.length && (
              <button
                type="button"
                className="btn-primary"
                onClick={() => switchPattern(patternIdx + 1)}
              >
                Siguiente mosaico
              </button>
            )}
            <button type="button" className="btn-secondary" onClick={clearBoard}>
              <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
              Armar otra vez
            </button>
          </div>
        </div>
      ) : (
        <div
          className="discovery-trays discovery-trays--two"
          role="group"
          aria-label={`Colores de madera (activo: ${activeTile.label})`}
        >
          {MOSAIC_PALETTE.map((tile) => {
            const isSelected = selectedColor === tile.id;
            return (
              <button
                key={tile.id}
                type="button"
                className="discovery-sound-card"
                aria-pressed={isSelected}
                onClick={() => handleSelectColor(tile.id, tile.label)}
                style={{
                  borderColor: isSelected ? "#244F44" : undefined,
                  borderWidth: isSelected ? "3px" : undefined,
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    display: "inline-block",
                    width: "40px",
                    height: "40px",
                    borderRadius: "12px",
                    backgroundColor: tile.hex,
                    boxShadow: "inset 0 -3px 0 rgba(36, 79, 68, 0.16)",
                  }}
                />
                <strong>{tile.label}</strong>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
