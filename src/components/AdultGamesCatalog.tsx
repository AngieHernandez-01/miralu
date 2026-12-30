import { lazy, Suspense, useState } from "react";
import {
  ArrowsLeftRight,
  Basket,
  BellRinging,
  BellSimple,
  BookOpen,
  BookOpenText,
  BowlFood,
  Brain,
  Butterfly,
  Calculator,
  Cards,
  ChartPie,
  CheckCircle,
  ClockAfternoon,
  Cloud,
  Compass,
  Drop,
  Ear,
  Eye,
  EyeClosed,
  Feather,
  FishSimple,
  FlipHorizontal,
  Flower,
  FlowerLotus,
  ForkKnife,
  GlobeHemisphereWest,
  Grains,
  GridFour,
  Hand,
  HandsClapping,
  Heart,
  HouseLine,
  Leaf,
  LinkSimple,
  ListChecks,
  MagnifyingGlass,
  MinusCircle,
  Moon,
  MoonStars,
  Mountains,
  MusicNotes,
  PaintBrush,
  Palette,
  PawPrint,
  PencilLine,
  PencilSimple,
  Planet,
  Plant,
  Play,
  PlusCircle,
  PottedPlant,
  PuzzlePiece,
  Recycle,
  Ruler,
  Scales,
  Shapes,
  Smiley,
  SquaresFour,
  Stack,
  Star,
  Sun,
  SunHorizon,
  Swatches,
  TextAa,
  TextColumns,
  Train,
  Trash,
  Tree,
  Umbrella,
  Wind,
  Wrench,
  X,
} from "@phosphor-icons/react";
import type { CatalogItem } from "../catalog-repository";
import {
  BUILTIN_AREA_FILTERS,
  BUILTIN_DIFFICULTY_FILTERS,
  BUILTIN_DIFFICULTY_LABELS,
  MONTESSORI_GAME_CATALOG,
  type BuiltinAreaGroup,
  type BuiltinDifficulty,
  type BuiltinGameId,
  type FamilyGame,
  type FamilyGameKind,
  type SaveFamilyGameInput,
} from "../games-repository";
import type { LocalProfile } from "../profile-repository";
import { CalmModal } from "./CalmModal";
import { HorizontalShelf } from "./HorizontalShelf";
import { ProfileSwitcherBar } from "./ProfileSwitcherBar";

const FamilyGameCreator = lazy(() =>
  import("./FamilyGameCreator").then((m) => ({ default: m.FamilyGameCreator })),
);

const BUILTIN_ICONS: Record<BuiltinGameId, typeof Shapes> = {
  "calm-canvas": PaintBrush,
  "three-period-lesson": BookOpenText,
  "nature-cycles": Plant,
  "color-grading": Swatches,
  "montessori-bells": BellSimple,
  "calm-breathing": Cloud,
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
  "float-sink": Drop,
  "land-water-air": GlobeHemisphereWest,
  "living-nonliving": Leaf,
  "nature-sounds": Ear,
  "table-setting": ForkKnife,
  "seasons-wheel": SunHorizon,
  "more-less-equal": Scales,
  "gentle-subtraction": MinusCircle,
  "odd-one-out": MagnifyingGlass,
  "tray-memory": EyeClosed,
  "movable-alphabet": TextColumns,
  "plant-parts": FlowerLotus,
  "animal-homes": PawPrint,
  "shadow-match": Moon,
  "solar-system": Planet,
  "moon-phases": MoonStars,
  "photosynthesis-lab": Sun,
  "metamorphosis-journey": Butterfly,
  "animal-coverings": Feather,
  "earth-treasures": Mountains,
  "human-body": Heart,
  "five-senses": Eye,
  "healthy-plate": BowlFood,
  "rhyming-words": MusicNotes,
  "symmetry-art": FlipHorizontal,
  "day-routine": ClockAfternoon,
  "number-rods": Ruler,
  "golden-beads": SquaresFour,
  "apple-addition": PlusCircle,
  "story-sequence": BookOpen,
  "size-weight-sort": Scales,
  "food-chain": Flower,
  "vertebrates-sort": FishSimple,
  "planet-order": Planet,
  "water-cycle": Drop,
  "tree-flower-parts": Tree,
  "gentle-syllables": TextAa,
  "bell-echo": BellRinging,
  "world-textures": Hand,
  "illustrated-opposites": ArrowsLeftRight,
  "weather-dress": Umbrella,
  "plant-care": PottedPlant,
  "wooden-mosaic": GridFour,
  "emotions-corner": Smiley,
  "continents-map": GlobeHemisphereWest,
  "musical-instruments": MusicNotes,
  "clock-hours": ClockAfternoon,
  "fraction-circles": ChartPie,
  "seed-to-table": Grains,
  "recycling-sort": Recycle,
  "animal-tracks": PawPrint,
  "color-mixing": Palette,
  "compass-directions": Compass,
  "animal-families": Heart,
  "transport-paths": Train,
  "rhythm-clap": HandsClapping,
  "tool-helpers": Wrench,
  "night-constellations": Star,
  "breathing-shapes": Wind,
};

const KIND_LABELS: Record<FamilyGameKind, string> = {
  quiz: "Preguntas",
  pairs: "Unir parejas",
  baskets: "2 canastas",
};

function countLabel(game: FamilyGame): string {
  if (game.kind === "quiz") {
    return `${game.questions.length} ${game.questions.length === 1 ? "pregunta" : "preguntas"}`;
  }
  if (game.kind === "pairs") {
    return `${game.pairs.length} parejas`;
  }
  return `${game.items.length} fichas`;
}

export type GamesCatalogView = "all" | "activities" | "games";

export interface AdultGamesCatalogProps {
  view?: GamesCatalogView;
  profiles: readonly LocalProfile[];
  selectedProfile: LocalProfile;
  videos: readonly CatalogItem[];
  familyGames: readonly FamilyGame[];
  enabledBuiltinIds: readonly BuiltinGameId[];
  onSelectProfile(profileId: string): void;
  onToggleBuiltinGame(gameId: BuiltinGameId, enabled: boolean): void;
  onToggleFamilyGameApproval(gameId: string, approved: boolean): void;
  onSaveFamilyGame(input: SaveFamilyGameInput): void;
  onDeleteFamilyGame(gameId: string): void;
  onPreviewFamilyGame(game: FamilyGame): void;
  onPreviewBuiltinGame(gameId: BuiltinGameId): void;
}

export function AdultGamesCatalog({
  view = "all",
  profiles,
  selectedProfile,
  videos,
  familyGames,
  enabledBuiltinIds,
  onSelectProfile,
  onToggleBuiltinGame,
  onToggleFamilyGameApproval,
  onSaveFamilyGame,
  onDeleteFamilyGame,
  onPreviewFamilyGame,
  onPreviewBuiltinGame,
}: AdultGamesCatalogProps) {
  const [creatorKind, setCreatorKind] = useState<FamilyGameKind | null>(null);
  const [editingGame, setEditingGame] = useState<FamilyGame | null>(null);
  const [gameToDelete, setGameToDelete] = useState<FamilyGame | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [areaFilter, setAreaFilter] = useState<"all" | BuiltinAreaGroup>("all");
  const [difficultyFilter, setDifficultyFilter] = useState<"all" | BuiltinDifficulty>("all");
  const [kindFilter, setKindFilter] = useState<"all" | FamilyGameKind>("all");

  const showGames = view === "all" || view === "games";
  const showActivities = view === "all" || view === "activities";

  const enabledSet = new Set(enabledBuiltinIds);
  const approvedFamilyCount = familyGames.filter((g) =>
    g.profileIds.includes(selectedProfile.id),
  ).length;

  const videoTitleMap = new Map(videos.map((v) => [v.id, v.title]));
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredFamilyGames = familyGames.filter((game) => {
    if (kindFilter !== "all" && game.kind !== kindFilter) return false;
    if (!normalizedQuery) return true;
    return (
      game.title.toLowerCase().includes(normalizedQuery) ||
      (game.description ?? "").toLowerCase().includes(normalizedQuery)
    );
  });

  const filteredBuiltinGames = MONTESSORI_GAME_CATALOG.filter((game) => {
    if (areaFilter !== "all" && game.areaGroup !== areaFilter) return false;
    if (difficultyFilter !== "all" && game.difficulty !== difficultyFilter) return false;
    if (!normalizedQuery) return true;
    return (
      game.title.toLowerCase().includes(normalizedQuery) ||
      game.subtitle.toLowerCase().includes(normalizedQuery) ||
      game.area.toLowerCase().includes(normalizedQuery)
    );
  });

  function openNewCreator(kind: FamilyGameKind) {
    setEditingGame(null);
    setCreatorKind(kind);
  }

  function openEditCreator(game: FamilyGame) {
    setEditingGame(game);
    setCreatorKind(game.kind);
  }

  function closeCreator() {
    setCreatorKind(null);
    setEditingGame(null);
  }

  const pageKicker =
    view === "activities"
      ? "Actividades Montessori"
      : view === "games"
        ? "Taller de juegos familiares"
        : "Juegos y actividades";
  const pageTitle =
    view === "activities"
      ? `Actividades para ${selectedProfile.label}`
      : `Juegos para ${selectedProfile.label}`;
  const pageLead =
    view === "activities"
      ? `Filtra por área, prueba cada actividad Montessori y decide cuáles verá ${selectedProfile.label} en el modo niño.`
      : view === "games"
        ? `Crea juegos de preguntas, parejas o canastas para tu familia y activa los que prefieras para ${selectedProfile.label}.`
        : `Aquí puedes crear tus propios juegos de preguntas, parejas o canastas, y probar o elegir qué actividades Montessori verá ${selectedProfile.label} en el modo niño.`;
  const switcherSummary =
    view === "activities"
      ? `${enabledBuiltinIds.length} de ${MONTESSORI_GAME_CATALOG.length} activas`
      : view === "games"
        ? `${approvedFamilyCount} ${approvedFamilyCount === 1 ? "juego activo" : "juegos activos"}`
        : `${approvedFamilyCount} familiares · ${enabledBuiltinIds.length} Montessori activos`;

  return (
    <section className="adult-page" aria-labelledby="games-page-title">
      <div className="page-header">
        <p className="page-kicker">{pageKicker}</p>
        <h2 id="games-page-title">{pageTitle}</h2>
        <p className="page-lead">{pageLead}</p>
      </div>

      {/* Clear "Seleccionar perfil" section */}
      <ProfileSwitcherBar
        profiles={profiles}
        selectedProfileId={selectedProfile.id}
        title="Seleccionar perfil"
        subtitle={
          view === "activities"
            ? "Elige qué niño o niña verá las actividades Montessori que actives abajo."
            : "Elige qué niño o niña verá los juegos que actives abajo."
        }
        summary={switcherSummary}
        onSelectProfile={onSelectProfile}
      />

      {/* SECTION 1: CREATE YOUR OWN GAME */}
      {showGames && (
      <div className="games-section-block">
        <div className="games-section-head">
          <div>
            <h3>Crea un juego para tu familia</h3>
            <p className="games-section-desc">
              Elige una plantilla, llena unas pocas tarjetas y Miralú arma el juego listo para
              jugar en el modo niño.
            </p>
          </div>
        </div>

        <HorizontalShelf ariaLabel="Plantillas para crear juegos">
          <div className="create-templates-grid shelf-list">
          <button
            type="button"
            className="create-template-card"
            onClick={() => openNewCreator("quiz")}
          >
            <span className="create-template-icon create-template-icon--honey" aria-hidden="true">
              <ListChecks size={26} weight="duotone" />
            </span>
            <strong>Juego de preguntas</strong>
            <p>
              Escribe preguntas sobre un video o tema de casa, agrega respuestas con íconos y marca
              la correcta.
            </p>
            <span className="create-template-cta">Crear preguntas →</span>
          </button>

          <button
            type="button"
            className="create-template-card"
            onClick={() => openNewCreator("pairs")}
          >
            <span className="create-template-icon create-template-icon--sage" aria-hidden="true">
              <LinkSimple size={26} weight="duotone" />
            </span>
            <strong>Unir parejas</strong>
            <p>
              Crea parejas que van juntas (ej. Abeja ↔ Flor, Vaca ↔ Muuu o palabras en inglés).
            </p>
            <span className="create-template-cta">Crear parejas →</span>
          </button>

          <button
            type="button"
            className="create-template-card"
            onClick={() => openNewCreator("baskets")}
          >
            <span className="create-template-icon create-template-icon--sky" aria-hidden="true">
              <Basket size={26} weight="duotone" />
            </span>
            <strong>Clasificar en 2 canastas</strong>
            <p>
              Nombra 2 grupos (ej. Día y Noche, o Frutas y Animales) para que tu hijo ordene cada
              ficha.
            </p>
            <span className="create-template-cta">Crear canastas →</span>
          </button>
          </div>
        </HorizontalShelf>
      </div>
      )}

      {/* Inline creator when opened */}
      {showGames && creatorKind && (
        <Suspense fallback={<p className="empty-state">Cargando taller de juegos...</p>}>
          <FamilyGameCreator
            initialKind={creatorKind}
            editingGame={editingGame}
            profiles={profiles}
            defaultProfileId={selectedProfile.id}
            videos={videos}
            onSave={(input) => {
              onSaveFamilyGame(input);
              closeCreator();
            }}
            onCancel={closeCreator}
          />
        </Suspense>
      )}

      {/* SECTION 2: FAMILY GAMES LIST */}
      {showGames && (
      <div className="games-section-block">
        <div className="games-section-head">
          <div>
            <h3>Juegos creados ({filteredFamilyGames.length})</h3>
            <p className="games-section-desc">
              Pruébalos como si fueras tu hijo, edítalos cuando quieras o actívalos para{" "}
              {selectedProfile.label}.
            </p>
          </div>
        </div>

        <div className="catalog-search-row">
          <div className="filter-bar" role="group" aria-label="Filtrar juegos familiares por tipo">
            {(
              [
                ["all", "Todos"],
                ["quiz", "Preguntas"],
                ["pairs", "Unir parejas"],
                ["baskets", "Canastas"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                className={`filter-pill${kindFilter === id ? " filter-pill--active" : ""}`}
                aria-pressed={kindFilter === id}
                onClick={() => setKindFilter(id)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="adult-search-box">
            <MagnifyingGlass size={16} weight="bold" className="adult-search-icon" aria-hidden="true" />
            <input
              type="search"
              placeholder="Buscar juego, astronomía, restas..."
              aria-label="Buscar juegos y actividades"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.currentTarget.value)}
            />
            {searchQuery && (
              <button
                type="button"
                className="adult-search-clear"
                aria-label="Limpiar búsqueda de juegos"
                onClick={() => setSearchQuery("")}
              >
                <X size={14} weight="bold" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {filteredFamilyGames.length === 0 ? (
          <p className="empty-state">No hay juegos familiares que coincidan con este filtro.</p>
        ) : (
        <HorizontalShelf ariaLabel="Juegos creados por la familia">
          <ul className="family-games-grid shelf-list">
          {filteredFamilyGames.map((game) => {
            const approved = game.profileIds.includes(selectedProfile.id);
            const linkedTitle = game.relatedVideoId
              ? videoTitleMap.get(game.relatedVideoId)
              : undefined;

            return (
              <li
                key={game.id}
                className={`family-game-card${approved ? " family-game-card--approved" : ""}`}
              >
                <div className="family-game-card-top">
                  <div className="family-game-badges">
                    <span className="game-kind-pill">{KIND_LABELS[game.kind]}</span>
                    <span className="game-count-tag">{countLabel(game)}</span>
                  </div>
                  <div className="family-game-icon-actions">
                    <button
                      type="button"
                      className="icon-action-btn"
                      aria-label={`Editar ${game.title}`}
                      title="Editar"
                      onClick={() => openEditCreator(game)}
                    >
                      <PencilSimple size={17} weight="duotone" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className="icon-action-btn icon-action-btn--danger"
                      aria-label={`Eliminar ${game.title}`}
                      title="Eliminar"
                      onClick={() => setGameToDelete(game)}
                    >
                      <Trash size={17} weight="duotone" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <h4>{game.title}</h4>
                {game.description && (
                  <p className="family-game-desc">{game.description}</p>
                )}
                {linkedTitle && (
                  <p className="family-game-linked">Relacionado con: {linkedTitle}</p>
                )}

                <div className="family-game-footer">
                  <button
                    type="button"
                    className="btn-secondary btn-sm"
                    onClick={() => onPreviewFamilyGame(game)}
                  >
                    <Play size={15} weight="fill" aria-hidden="true" />
                    Probar
                  </button>
                  <button
                    type="button"
                    className={approved ? "btn-approved btn-sm" : "btn-primary btn-sm"}
                    aria-pressed={approved}
                    onClick={() => onToggleFamilyGameApproval(game.id, !approved)}
                  >
                    <CheckCircle
                      size={16}
                      weight={approved ? "fill" : "duotone"}
                      aria-hidden="true"
                    />
                    {approved ? "Activo" : "Activar"}
                  </button>
                </div>
              </li>
            );
          })}
          </ul>
        </HorizontalShelf>
        )}
      </div>
      )}

      {/* SECTION 3: BUILT-IN MONTESSORI ACTIVITIES WITH PREVIEW */}
      {showActivities && (
      <div className="games-section-block">
        <div className="games-section-head">
          <div>
            <h3>Actividades Montessori incluidas ({filteredBuiltinGames.length})</h3>
            <p className="games-section-desc">
              Son actividades educativas tranquilas que ya vienen listas en Miralú (sin anuncios ni
              puntajes). Filtra por área, toca «Probar» o usa el interruptor para mostrarla u
              ocultarla a {selectedProfile.label}.
            </p>
          </div>
        </div>

        <div className="catalog-search-row">
          <div className="filter-bar montessori-area-filters" role="group" aria-label="Filtrar actividades Montessori por área">
            {BUILTIN_AREA_FILTERS.map((area) => (
              <button
                key={area.id}
                type="button"
                className={`category-pill${areaFilter === area.id ? " category-pill--active" : ""}`}
                aria-pressed={areaFilter === area.id}
                onClick={() => setAreaFilter(area.id)}
              >
                {area.label}
              </button>
            ))}
          </div>

          <div className="adult-search-box">
            <MagnifyingGlass size={16} weight="bold" className="adult-search-icon" aria-hidden="true" />
            <input
              type="search"
              placeholder="Buscar actividad, astronomía, restas..."
              aria-label="Buscar actividades Montessori"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.currentTarget.value)}
            />
            {searchQuery && (
              <button
                type="button"
                className="adult-search-clear"
                aria-label="Limpiar búsqueda de actividades"
                onClick={() => setSearchQuery("")}
              >
                <X size={14} weight="bold" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <div className="filter-bar montessori-difficulty-filters" role="group" aria-label="Filtrar actividades por dificultad">
          {BUILTIN_DIFFICULTY_FILTERS.map((diff) => (
            <button
              key={diff.id}
              type="button"
              className={`category-pill${difficultyFilter === diff.id ? " category-pill--active" : ""}`}
              aria-pressed={difficultyFilter === diff.id}
              onClick={() => setDifficultyFilter(diff.id)}
            >
              {diff.label}
            </button>
          ))}
        </div>

        {filteredBuiltinGames.length === 0 ? (
          <p className="empty-state">No encontramos actividades con esa búsqueda.</p>
        ) : (
        <HorizontalShelf ariaLabel="Actividades Montessori incluidas">
          <ul className="builtin-games-grid shelf-list">
          {filteredBuiltinGames.map((game) => {
            const enabled = enabledSet.has(game.id);
            const Icon = BUILTIN_ICONS[game.id];
            return (
              <li
                key={game.id}
                className={`builtin-game-card${enabled ? "" : " builtin-game-card--paused"}`}
              >
                <div className="builtin-game-card-top">
                  <span
                    className={`builtin-game-icon builtin-game-icon--${game.tone}`}
                    aria-hidden="true"
                  >
                    <Icon size={26} weight="duotone" />
                  </span>
                  <div className="builtin-game-meta">
                    <span className="builtin-game-area">{game.area}</span>
                    <h4>{game.title}</h4>
                  </div>
                </div>

                <p className="builtin-game-desc">{game.subtitle}</p>
                <div className="builtin-game-badges">
                  <span className={`difficulty-pill difficulty-pill--${game.difficulty}`}>
                    {BUILTIN_DIFFICULTY_LABELS[game.difficulty]}
                    {game.hasLevels ? " · Progresivo" : ""}
                  </span>
                  <span className="builtin-game-badge">{game.badge}</span>
                </div>

                <div className="builtin-game-footer">
                  <button
                    type="button"
                    className="btn-secondary btn-sm"
                    onClick={() => onPreviewBuiltinGame(game.id)}
                  >
                    <Play size={15} weight="fill" aria-hidden="true" />
                    Probar juego
                  </button>

                  <div className="builtin-game-switch-wrap">
                    <span className="builtin-game-status">
                      {enabled ? "Visible" : "Oculto"}
                    </span>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={enabled}
                      aria-label={`${enabled ? "Ocultar" : "Mostrar"} ${game.title} para ${selectedProfile.label}`}
                      className={`calm-switch${enabled ? " calm-switch--on" : ""}`}
                      onClick={() => onToggleBuiltinGame(game.id, !enabled)}
                    >
                      <span className="calm-switch-thumb" />
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
          </ul>
        </HorizontalShelf>
        )}
      </div>
      )}

      {gameToDelete && (
        <CalmModal
          kicker="Eliminar juego familiar"
          title={gameToDelete.title}
          titleId="delete-game-modal-title"
          onClose={() => setGameToDelete(null)}
        >
          <div className="delete-modal-body">
            <p className="section-subtitle">
              Este juego se quitará del taller familiar y dejará de aparecer en el modo niño.
            </p>
            <div className="delete-modal-actions">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setGameToDelete(null)}
              >
                Cancelar
              </button>
              <button
                type="button"
                className="btn-danger-solid"
                onClick={() => {
                  onDeleteFamilyGame(gameToDelete.id);
                  setGameToDelete(null);
                }}
              >
                <Trash size={17} weight="duotone" aria-hidden="true" />
                Sí, eliminar juego
              </button>
            </div>
          </div>
        </CalmModal>
      )}
    </section>
  );
}
