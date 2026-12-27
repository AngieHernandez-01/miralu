import { useState } from "react";
import {
  ArrowCounterClockwise,
  CheckCircle,
  GlobeHemisphereWest,
  SpeakerHigh,
} from "@phosphor-icons/react";
import { speakCalmSpanish } from "../../montessori/calm-speech";
import {
  CONTINENT_ANIMALS,
  CONTINENT_LEVELS,
  getContinentById,
  isCorrectAnimalContinent,
  MONTESSORI_CONTINENTS,
  type ContinentId,
} from "../../montessori/montessori-world-pack";

interface ContinentMapSvgProps {
  selectedId: ContinentId | null;
  visitedIds: readonly ContinentId[];
  onSelect: (id: ContinentId) => void;
}

function MontessoriContinentsMapSvg({
  selectedId,
  visitedIds,
  onSelect,
}: ContinentMapSvgProps) {
  const isHighlighted = (id: ContinentId) =>
    selectedId === id || visitedIds.includes(id);

  return (
    <svg
      viewBox="0 0 420 220"
      role="img"
      aria-label="Mapa Montessori de los continentes de colores"
      style={{
        width: "100%",
        maxWidth: "420px",
        height: "auto",
        borderRadius: "18px",
        background: "#D8EBF2",
        border: "2px solid #B7D4DF",
        display: "block",
        margin: "0 auto",
      }}
    >
      {/* América: Norte (naranja) y Sur (rosa) */}
      <g
        role="button"
        tabIndex={0}
        aria-label="América, naranja y rosa"
        onClick={() => onSelect("america")}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelect("america");
          }
        }}
        style={{ cursor: "pointer" }}
      >
        <path
          d="M 42 42 C 58 26, 98 28, 114 52 C 120 68, 102 88, 92 100 C 80 102, 66 90, 52 76 C 38 64, 34 50, 42 42 Z"
          fill="#E88D67"
          stroke={isHighlighted("america") ? "#4A3B32" : "#C96A49"}
          strokeWidth={selectedId === "america" ? 3 : 1.5}
        />
        <path
          d="M 94 106 C 110 104, 128 118, 126 140 C 124 162, 112 184, 98 186 C 88 184, 86 160, 84 140 C 82 122, 86 108, 94 106 Z"
          fill="#E598A5"
          stroke={isHighlighted("america") ? "#4A3B32" : "#C47280"}
          strokeWidth={selectedId === "america" ? 3 : 1.5}
        />
      </g>

      {/* Europa (rojo) */}
      <g
        role="button"
        tabIndex={0}
        aria-label="Europa, rojo"
        onClick={() => onSelect("europa")}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelect("europa");
          }
        }}
        style={{ cursor: "pointer" }}
      >
        <path
          d="M 182 40 C 198 30, 226 32, 238 48 C 242 60, 232 74, 214 76 C 198 78, 182 70, 178 58 C 176 50, 178 44, 182 40 Z"
          fill="#C95D55"
          stroke={isHighlighted("europa") ? "#4A3B32" : "#A3423B"}
          strokeWidth={selectedId === "europa" ? 3 : 1.5}
        />
      </g>

      {/* África (verde) */}
      <g
        role="button"
        tabIndex={0}
        aria-label="África, verde"
        onClick={() => onSelect("africa")}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelect("africa");
          }
        }}
        style={{ cursor: "pointer" }}
      >
        <path
          d="M 184 86 C 204 82, 232 88, 240 108 C 246 124, 232 146, 224 166 C 216 178, 200 176, 194 158 C 188 140, 174 126, 174 108 C 174 96, 178 88, 184 86 Z"
          fill="#629460"
          stroke={isHighlighted("africa") ? "#4A3B32" : "#477346"}
          strokeWidth={selectedId === "africa" ? 3 : 1.5}
        />
      </g>

      {/* Asia (amarillo) */}
      <g
        role="button"
        tabIndex={0}
        aria-label="Asia, amarillo"
        onClick={() => onSelect("asia")}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelect("asia");
          }
        }}
        style={{ cursor: "pointer" }}
      >
        <path
          d="M 244 40 C 276 28, 336 32, 360 56 C 372 72, 364 102, 340 114 C 314 124, 280 120, 256 106 C 244 96, 240 76, 242 58 C 242 48, 242 42, 244 40 Z"
          fill="#E6BF54"
          stroke={isHighlighted("asia") ? "#4A3B32" : "#BC9630"}
          strokeWidth={selectedId === "asia" ? 3 : 1.5}
        />
      </g>

      {/* Oceanía (café) */}
      <g
        role="button"
        tabIndex={0}
        aria-label="Oceanía, café"
        onClick={() => onSelect("oceania")}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelect("oceania");
          }
        }}
        style={{ cursor: "pointer" }}
      >
        <path
          d="M 322 134 C 344 126, 372 134, 376 152 C 378 168, 360 178, 338 176 C 320 174, 310 160, 314 146 C 316 140, 318 136, 322 134 Z"
          fill="#9F7250"
          stroke={isHighlighted("oceania") ? "#4A3B32" : "#7A5438"}
          strokeWidth={selectedId === "oceania" ? 3 : 1.5}
        />
      </g>

      {/* Antártida (blanco y celeste) */}
      <g
        role="button"
        tabIndex={0}
        aria-label="Antártida, blanco y celeste"
        onClick={() => onSelect("antartida")}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelect("antartida");
          }
        }}
        style={{ cursor: "pointer" }}
      >
        <path
          d="M 118 196 C 160 186, 260 186, 304 196 C 314 200, 312 212, 294 214 L 128 214 C 110 212, 108 200, 118 196 Z"
          fill="#F4FAFD"
          stroke={isHighlighted("antartida") ? "#4A3B32" : "#89B0C7"}
          strokeWidth={selectedId === "antartida" ? 3 : 1.8}
        />
      </g>
    </svg>
  );
}

export function ContinentsMapGame() {
  const [levelIdx, setLevelIdx] = useState(0);
  const [selectedId, setSelectedId] = useState<ContinentId | null>(null);
  const [exploredIds, setExploredIds] = useState<ContinentId[]>([]);
  const [animalIdx, setAnimalIdx] = useState(0);
  const [feedback, setFeedback] = useState(
    "Toca un continente en el mapa o en las tarjetas para descubrir su color.",
  );

  const level = CONTINENT_LEVELS[levelIdx] ?? CONTINENT_LEVELS[0];
  const activeContinent = selectedId ? getContinentById(selectedId) : undefined;
  const activeAnimal = CONTINENT_ANIMALS[animalIdx] ?? null;

  const isEasyDone =
    level.id === "facil" && exploredIds.length >= MONTESSORI_CONTINENTS.length;
  const isMediumDone =
    level.id === "medio" && animalIdx >= CONTINENT_ANIMALS.length;

  const switchLevel = (nextIdx: number) => {
    setLevelIdx(nextIdx);
    setSelectedId(null);
    setExploredIds([]);
    setAnimalIdx(0);
    setFeedback(
      nextIdx === 0
        ? "Toca un continente en el mapa o en las tarjetas para descubrir su color."
        : "Observa al animal y toca el continente donde vive.",
    );
  };

  const handleContinentSelect = (continentId: ContinentId) => {
    const continent = getContinentById(continentId);
    if (!continent) return;

    if (level.id === "facil") {
      setSelectedId(continentId);
      setExploredIds((prev) =>
        prev.includes(continentId) ? prev : [...prev, continentId],
      );
      setFeedback(`${continent.label} (${continent.colorName}): ${continent.fact}`);
      return;
    }

    if (!activeAnimal) return;
    setSelectedId(continentId);

    if (isCorrectAnimalContinent(activeAnimal.id, continentId)) {
      const msg = `¡Muy bien! ${activeAnimal.fact}`;
      setFeedback(msg);
      setAnimalIdx((prev) => prev + 1);
    } else {
      setFeedback(
        `Ese es ${continent.label}. Pista para el ${activeAnimal.label.toLowerCase()}: ${activeAnimal.clue}`,
      );
    }
  };

  return (
    <div className="discovery-game">
      <div className="level-pills" role="group" aria-label="Nivel de continentes">
        {CONTINENT_LEVELS.map((lvl) => (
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

      {isMediumDone ? (
        <div className="three-period-done">
          <CheckCircle size={36} weight="duotone" aria-hidden="true" />
          <h3>¡Viaje completo por el mundo!</h3>
          <p>Cada animal llegó con calma a su continente en el mapa Montessori.</p>
          <div className="discovery-tray-pills">
            <button
              type="button"
              className="btn-primary"
              onClick={() => switchLevel(1)}
            >
              <ArrowCounterClockwise size={18} weight="duotone" aria-hidden="true" />
              Jugar otra vez
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => switchLevel(0)}
            >
              Volver a explorar el mapa
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="discovery-prompt-card">
            {level.id === "facil" ? (
              <>
                <span className="discovery-bowl-tag">
                  Explorados: {exploredIds.length} de {MONTESSORI_CONTINENTS.length}
                </span>
                <strong>
                  <GlobeHemisphereWest
                    size={20}
                    weight="duotone"
                    aria-hidden="true"
                    style={{ verticalAlign: "middle", marginRight: "6px" }}
                  />
                  {activeContinent
                    ? `${activeContinent.label} · ${activeContinent.colorName}`
                    : "Los continentes de colores"}
                </strong>
              </>
            ) : (
              activeAnimal && (
                <>
                  <span className="discovery-bowl-tag">
                    Animal {animalIdx + 1} de {CONTINENT_ANIMALS.length}
                  </span>
                  <span className="discovery-tray-emoji" aria-hidden="true">
                    {activeAnimal.emoji}
                  </span>
                  <strong>¿En qué continente vive el {activeAnimal.label.toLowerCase()}?</strong>
                </>
              )
            )}

            <MontessoriContinentsMapSvg
              selectedId={selectedId}
              visitedIds={exploredIds}
              onSelect={handleContinentSelect}
            />

            <div className="discovery-tray-pills">
              <button
                type="button"
                className="btn-secondary btn-sm"
                onClick={() => {
                  if (level.id === "facil" && activeContinent) {
                    speakCalmSpanish(
                      `${activeContinent.label}. Color ${activeContinent.colorName}. ${activeContinent.fact}`,
                    );
                  } else if (level.id === "medio" && activeAnimal) {
                    speakCalmSpanish(
                      `${activeAnimal.label}. ${activeAnimal.clue}`,
                    );
                  } else {
                    speakCalmSpanish(feedback);
                  }
                }}
              >
                <SpeakerHigh size={16} weight="duotone" aria-hidden="true" />
                {level.id === "facil" ? "Escuchar dato" : "Escuchar pista"}
              </button>

              {isEasyDone && (
                <button
                  type="button"
                  className="btn-primary btn-sm"
                  onClick={() => switchLevel(1)}
                >
                  Pasar a Animales
                </button>
              )}
            </div>

            <p className="discovery-feedback" role="status" aria-live="polite">
              {feedback}
            </p>
          </div>

          <div
            className="discovery-trays discovery-trays--three"
            role="group"
            aria-label="Tarjetas de continentes"
          >
            {MONTESSORI_CONTINENTS.map((continent) => {
              const isVisited =
                level.id === "facil" && exploredIds.includes(continent.id);
              const isSelected = selectedId === continent.id;
              return (
                <button
                  key={continent.id}
                  type="button"
                  className={`discovery-sound-card${
                    isSelected || isVisited ? " discovery-slot--placed" : ""
                  }`}
                  style={{ borderColor: continent.borderHex }}
                  onClick={() => handleContinentSelect(continent.id)}
                >
                  <span
                    className="discovery-token"
                    aria-hidden="true"
                    style={{
                      backgroundColor: continent.colorHex,
                      borderColor: continent.borderHex,
                      width: "28px",
                      height: "28px",
                      borderRadius: "999px",
                      display: "inline-block",
                    }}
                  />
                  <strong>{continent.label}</strong>
                  <span className="discovery-bowl-tag">{continent.colorName}</span>
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
