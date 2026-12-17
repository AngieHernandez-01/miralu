import { useState } from "react";
import {
  ArrowLeft,
  Brain,
  Calculator,
  Cards,
  HouseLine,
  LinkSimple,
  ListChecks,
  PaintBrush,
  Palette,
  PencilLine,
  PuzzlePiece,
  Shapes,
  Basket,
  Stack,
  TextAa,
} from "@phosphor-icons/react";
import {
  MONTESSORI_GAME_CATALOG,
  type BuiltinGameId,
  type FamilyGame,
} from "../games-repository";
import { CalmStudioCanvas } from "./montessori/CalmStudioCanvas";
import { ColorSortingGame } from "./montessori/ColorSortingGame";
import { CountingSeedsGame } from "./montessori/CountingSeedsGame";
import { FamilyGamePlayer } from "./montessori/FamilyGamePlayer";
import { MemoryPairsGame } from "./montessori/MemoryPairsGame";
import { PatternSequenceGame } from "./montessori/PatternSequenceGame";
import { PhonicsLettersGame } from "./montessori/PhonicsLettersGame";
import { PinkTowerGame } from "./montessori/PinkTowerGame";
import { PracticalLifeGame } from "./montessori/PracticalLifeGame";
import { SandpaperTraceGame } from "./montessori/SandpaperTraceGame";
import { ShapeInsetGame } from "./montessori/ShapeInsetGame";
import { WoodenPuzzleGame } from "./montessori/WoodenPuzzleGame";

const BUILTIN_ICONS: Record<BuiltinGameId, typeof Shapes> = {
  "calm-canvas": PaintBrush,
  "pink-tower": Stack,
  "sandpaper-trace": PencilLine,
  "practical-life": HouseLine,
  "counting-seeds": Calculator,
  "phonics-letters": TextAa,
  "pattern-sequence": Brain,
  "memory-pairs": Cards,
  "wooden-puzzle": PuzzlePiece,
  "shape-inset": Shapes,
  "color-sorting": Palette,
};

export function BuiltinMontessoriActivity({ gameId }: { gameId: BuiltinGameId }) {
  return (
    <>
      {gameId === "calm-canvas" && <CalmStudioCanvas />}
      {gameId === "pink-tower" && <PinkTowerGame />}
      {gameId === "sandpaper-trace" && <SandpaperTraceGame />}
      {gameId === "practical-life" && <PracticalLifeGame />}
      {gameId === "counting-seeds" && <CountingSeedsGame />}
      {gameId === "phonics-letters" && <PhonicsLettersGame />}
      {gameId === "pattern-sequence" && <PatternSequenceGame />}
      {gameId === "memory-pairs" && <MemoryPairsGame />}
      {gameId === "wooden-puzzle" && <WoodenPuzzleGame />}
      {gameId === "shape-inset" && <ShapeInsetGame />}
      {gameId === "color-sorting" && <ColorSortingGame />}
    </>
  );
}

export interface MontessoriHubProps {
  profileLabel: string;
  enabledBuiltinIds?: readonly BuiltinGameId[];
  familyGames?: readonly FamilyGame[];
}

export function MontessoriHub({
  profileLabel,
  enabledBuiltinIds,
  familyGames = [],
}: MontessoriHubProps) {
  const [activeBuiltinId, setActiveBuiltinId] = useState<BuiltinGameId | null>(null);
  const [activeFamilyGameId, setActiveFamilyGameId] = useState<string | null>(null);

  const visibleBuiltins = enabledBuiltinIds
    ? MONTESSORI_GAME_CATALOG.filter((card) => enabledBuiltinIds.includes(card.id))
    : MONTESSORI_GAME_CATALOG;

  const activeFamilyGame = familyGames.find((g) => g.id === activeFamilyGameId) ?? null;

  if (activeFamilyGame) {
    return (
      <section className="montessori-workspace" aria-label="Juego de la familia">
        <button
          type="button"
          className="back-to-library"
          onClick={() => setActiveFamilyGameId(null)}
        >
          <ArrowLeft size={22} weight="bold" aria-hidden="true" />
          Volver a actividades
        </button>
        <FamilyGamePlayer game={activeFamilyGame} />
      </section>
    );
  }

  if (activeBuiltinId) {
    return (
      <section className="montessori-workspace" aria-label="Actividad Montessori">
        <button
          type="button"
          className="back-to-library"
          onClick={() => setActiveBuiltinId(null)}
        >
          <ArrowLeft size={22} weight="bold" aria-hidden="true" />
          Volver a actividades
        </button>
        <BuiltinMontessoriActivity gameId={activeBuiltinId} />
      </section>
    );
  }

  return (
    <section className="montessori-hub" aria-labelledby="montessori-hub-title">
      <div className="child-hero">
        <h2 id="montessori-hub-title">Rincón Montessori de {profileLabel}</h2>
        <p className="child-subtitle">
          Aprende matemáticas, letras, lógica, vida práctica, memoria y juegos de tu familia a tu propio ritmo.
        </p>
      </div>

      {familyGames.length > 0 && (
        <div className="child-family-games-block">
          <h3 className="child-section-title">Juegos de tu familia</h3>
          <ul className="montessori-cards-grid">
            {familyGames.map((game) => {
              const Icon =
                game.kind === "quiz"
                  ? ListChecks
                  : game.kind === "pairs"
                    ? LinkSimple
                    : Basket;
              const tone =
                game.kind === "quiz"
                  ? "honey"
                  : game.kind === "pairs"
                    ? "sage"
                    : "sky";
              const kindLabel =
                game.kind === "quiz"
                  ? "Preguntas"
                  : game.kind === "pairs"
                    ? "Unir parejas"
                    : "2 canastas";
              const countBadge =
                game.kind === "quiz"
                  ? `${game.questions.length} ${game.questions.length === 1 ? "pregunta" : "preguntas"}`
                  : game.kind === "pairs"
                    ? `${game.pairs.length} parejas`
                    : `${game.items.length} fichas`;

              return (
                <li key={game.id}>
                  <button
                    type="button"
                    className={`montessori-card montessori-card--${tone}`}
                    onClick={() => setActiveFamilyGameId(game.id)}
                  >
                    <div className="montessori-card-top">
                      <span className="montessori-card-icon" aria-hidden="true">
                        <Icon size={34} weight="duotone" />
                      </span>
                      <span className="montessori-card-area">De tu familia · {kindLabel}</span>
                    </div>
                    <span className="montessori-card-title">{game.title}</span>
                    <span className="montessori-card-subtitle">
                      {game.description ?? "Juego creado en casa para aprender jugando con calma"}
                    </span>
                    <span className="montessori-card-badge">{countBadge}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {visibleBuiltins.length > 0 && (
        <div className="child-family-games-block">
          {familyGames.length > 0 && (
            <h3 className="child-section-title">Actividades Montessori</h3>
          )}
          <ul className="montessori-cards-grid">
            {visibleBuiltins.map((card) => {
              const Icon = BUILTIN_ICONS[card.id];
              return (
                <li key={card.id}>
                  <button
                    type="button"
                    className={`montessori-card montessori-card--${card.tone}`}
                    onClick={() => setActiveBuiltinId(card.id)}
                  >
                    <div className="montessori-card-top">
                      <span className="montessori-card-icon" aria-hidden="true">
                        <Icon size={34} weight="duotone" />
                      </span>
                      <span className="montessori-card-area">{card.area}</span>
                    </div>
                    <span className="montessori-card-title">{card.title}</span>
                    <span className="montessori-card-subtitle">{card.subtitle}</span>
                    <span className="montessori-card-badge">{card.badge}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </section>
  );
}
