import { lazy, Suspense, useState } from "react";
import {
  ArrowLeft,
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
  Planet,
  Plant,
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
  Tree,
  Umbrella,
  Wind,
  Wrench,
} from "@phosphor-icons/react";
import {
  BUILTIN_AREA_FILTERS,
  BUILTIN_DIFFICULTY_FILTERS,
  BUILTIN_DIFFICULTY_LABELS,
  MONTESSORI_GAME_CATALOG,
  type BuiltinAreaGroup,
  type BuiltinDifficulty,
  type BuiltinGameId,
  type FamilyGame,
} from "../games-repository";
import { HorizontalShelf } from "./HorizontalShelf";

const CalmBreathingGame = lazy(() =>
  import("./montessori/CalmBreathingGame").then((m) => ({ default: m.CalmBreathingGame })),
);
const CalmStudioCanvas = lazy(() =>
  import("./montessori/CalmStudioCanvas").then((m) => ({ default: m.CalmStudioCanvas })),
);
const ColorGradingGame = lazy(() =>
  import("./montessori/ColorGradingGame").then((m) => ({ default: m.ColorGradingGame })),
);
const ColorSortingGame = lazy(() =>
  import("./montessori/ColorSortingGame").then((m) => ({ default: m.ColorSortingGame })),
);
const CountingSeedsGame = lazy(() =>
  import("./montessori/CountingSeedsGame").then((m) => ({ default: m.CountingSeedsGame })),
);
const FamilyGamePlayer = lazy(() =>
  import("./montessori/FamilyGamePlayer").then((m) => ({ default: m.FamilyGamePlayer })),
);
const MemoryPairsGame = lazy(() =>
  import("./montessori/MemoryPairsGame").then((m) => ({ default: m.MemoryPairsGame })),
);
const MontessoriBellsGame = lazy(() =>
  import("./montessori/MontessoriBellsGame").then((m) => ({ default: m.MontessoriBellsGame })),
);
const NatureCyclesGame = lazy(() =>
  import("./montessori/NatureCyclesGame").then((m) => ({ default: m.NatureCyclesGame })),
);
const PatternSequenceGame = lazy(() =>
  import("./montessori/PatternSequenceGame").then((m) => ({ default: m.PatternSequenceGame })),
);
const PhonicsLettersGame = lazy(() =>
  import("./montessori/PhonicsLettersGame").then((m) => ({ default: m.PhonicsLettersGame })),
);
const PinkTowerGame = lazy(() =>
  import("./montessori/PinkTowerGame").then((m) => ({ default: m.PinkTowerGame })),
);
const PracticalLifeGame = lazy(() =>
  import("./montessori/PracticalLifeGame").then((m) => ({ default: m.PracticalLifeGame })),
);
const SandpaperTraceGame = lazy(() =>
  import("./montessori/SandpaperTraceGame").then((m) => ({ default: m.SandpaperTraceGame })),
);
const ShapeInsetGame = lazy(() =>
  import("./montessori/ShapeInsetGame").then((m) => ({ default: m.ShapeInsetGame })),
);
const ThreePeriodLessonGame = lazy(() =>
  import("./montessori/ThreePeriodLessonGame").then((m) => ({
    default: m.ThreePeriodLessonGame,
  })),
);
const WoodenPuzzleGame = lazy(() =>
  import("./montessori/WoodenPuzzleGame").then((m) => ({ default: m.WoodenPuzzleGame })),
);
const FloatSinkGame = lazy(() =>
  import("./montessori/FloatSinkGame").then((m) => ({ default: m.FloatSinkGame })),
);
const LandWaterAirGame = lazy(() =>
  import("./montessori/LandWaterAirGame").then((m) => ({ default: m.LandWaterAirGame })),
);
const LivingNonlivingGame = lazy(() =>
  import("./montessori/LivingNonlivingGame").then((m) => ({ default: m.LivingNonlivingGame })),
);
const NatureSoundsGame = lazy(() =>
  import("./montessori/NatureSoundsGame").then((m) => ({ default: m.NatureSoundsGame })),
);
const TableSettingGame = lazy(() =>
  import("./montessori/TableSettingGame").then((m) => ({ default: m.TableSettingGame })),
);
const SeasonsWheelGame = lazy(() =>
  import("./montessori/SeasonsWheelGame").then((m) => ({ default: m.SeasonsWheelGame })),
);
const MoreLessEqualGame = lazy(() =>
  import("./montessori/MoreLessEqualGame").then((m) => ({ default: m.MoreLessEqualGame })),
);
const GentleSubtractionGame = lazy(() =>
  import("./montessori/GentleSubtractionGame").then((m) => ({ default: m.GentleSubtractionGame })),
);
const OddOneOutGame = lazy(() =>
  import("./montessori/OddOneOutGame").then((m) => ({ default: m.OddOneOutGame })),
);
const TrayMemoryGame = lazy(() =>
  import("./montessori/TrayMemoryGame").then((m) => ({ default: m.TrayMemoryGame })),
);
const MovableAlphabetGame = lazy(() =>
  import("./montessori/MovableAlphabetGame").then((m) => ({ default: m.MovableAlphabetGame })),
);
const PlantPartsGame = lazy(() =>
  import("./montessori/PlantPartsGame").then((m) => ({ default: m.PlantPartsGame })),
);
const AnimalHomesGame = lazy(() =>
  import("./montessori/AnimalHomesGame").then((m) => ({ default: m.AnimalHomesGame })),
);
const ShadowMatchGame = lazy(() =>
  import("./montessori/ShadowMatchGame").then((m) => ({ default: m.ShadowMatchGame })),
);
const SolarSystemGame = lazy(() =>
  import("./montessori/SolarSystemGame").then((m) => ({ default: m.SolarSystemGame })),
);
const MoonPhasesGame = lazy(() =>
  import("./montessori/MoonPhasesGame").then((m) => ({ default: m.MoonPhasesGame })),
);
const PhotosynthesisGame = lazy(() =>
  import("./montessori/PhotosynthesisGame").then((m) => ({ default: m.PhotosynthesisGame })),
);
const MetamorphosisGame = lazy(() =>
  import("./montessori/MetamorphosisGame").then((m) => ({ default: m.MetamorphosisGame })),
);
const AnimalCoveringsGame = lazy(() =>
  import("./montessori/AnimalCoveringsGame").then((m) => ({ default: m.AnimalCoveringsGame })),
);
const EarthTreasuresGame = lazy(() =>
  import("./montessori/EarthTreasuresGame").then((m) => ({ default: m.EarthTreasuresGame })),
);
const HumanBodyGame = lazy(() =>
  import("./montessori/HumanBodyGame").then((m) => ({ default: m.HumanBodyGame })),
);
const FiveSensesGame = lazy(() =>
  import("./montessori/FiveSensesGame").then((m) => ({ default: m.FiveSensesGame })),
);
const HealthyPlateGame = lazy(() =>
  import("./montessori/HealthyPlateGame").then((m) => ({ default: m.HealthyPlateGame })),
);
const RhymingWordsGame = lazy(() =>
  import("./montessori/RhymingWordsGame").then((m) => ({ default: m.RhymingWordsGame })),
);
const SymmetryArtGame = lazy(() =>
  import("./montessori/SymmetryArtGame").then((m) => ({ default: m.SymmetryArtGame })),
);
const DayRoutineGame = lazy(() =>
  import("./montessori/DayRoutineGame").then((m) => ({ default: m.DayRoutineGame })),
);
const NumberRodsGame = lazy(() =>
  import("./montessori/NumberRodsGame").then((m) => ({ default: m.NumberRodsGame })),
);
const GoldenBeadsGame = lazy(() =>
  import("./montessori/GoldenBeadsGame").then((m) => ({ default: m.GoldenBeadsGame })),
);
const AppleAdditionGame = lazy(() =>
  import("./montessori/AppleAdditionGame").then((m) => ({ default: m.AppleAdditionGame })),
);
const StorySequenceGame = lazy(() =>
  import("./montessori/StorySequenceGame").then((m) => ({ default: m.StorySequenceGame })),
);
const SizeWeightSortGame = lazy(() =>
  import("./montessori/SizeWeightSortGame").then((m) => ({ default: m.SizeWeightSortGame })),
);
const FoodChainGame = lazy(() =>
  import("./montessori/FoodChainGame").then((m) => ({ default: m.FoodChainGame })),
);
const VertebratesGame = lazy(() =>
  import("./montessori/VertebratesGame").then((m) => ({ default: m.VertebratesGame })),
);
const PlanetOrderGame = lazy(() =>
  import("./montessori/PlanetOrderGame").then((m) => ({ default: m.PlanetOrderGame })),
);
const WaterCycleGame = lazy(() =>
  import("./montessori/WaterCycleGame").then((m) => ({ default: m.WaterCycleGame })),
);
const TreeFlowerPartsGame = lazy(() =>
  import("./montessori/TreeFlowerPartsGame").then((m) => ({ default: m.TreeFlowerPartsGame })),
);
const GentleSyllablesGame = lazy(() =>
  import("./montessori/GentleSyllablesGame").then((m) => ({ default: m.GentleSyllablesGame })),
);
const BellEchoGame = lazy(() =>
  import("./montessori/BellEchoGame").then((m) => ({ default: m.BellEchoGame })),
);
const WorldTexturesGame = lazy(() =>
  import("./montessori/WorldTexturesGame").then((m) => ({ default: m.WorldTexturesGame })),
);
const OppositesGame = lazy(() =>
  import("./montessori/OppositesGame").then((m) => ({ default: m.OppositesGame })),
);
const WeatherDressGame = lazy(() =>
  import("./montessori/WeatherDressGame").then((m) => ({ default: m.WeatherDressGame })),
);
const PlantCareGame = lazy(() =>
  import("./montessori/PlantCareGame").then((m) => ({ default: m.PlantCareGame })),
);
const WoodenMosaicGame = lazy(() =>
  import("./montessori/WoodenMosaicGame").then((m) => ({ default: m.WoodenMosaicGame })),
);
const EmotionsCornerGame = lazy(() =>
  import("./montessori/EmotionsCornerGame").then((m) => ({ default: m.EmotionsCornerGame })),
);
const ContinentsMapGame = lazy(() =>
  import("./montessori/ContinentsMapGame").then((m) => ({ default: m.ContinentsMapGame })),
);
const MusicalInstrumentsGame = lazy(() =>
  import("./montessori/MusicalInstrumentsGame").then((m) => ({
    default: m.MusicalInstrumentsGame,
  })),
);
const ClockHoursGame = lazy(() =>
  import("./montessori/ClockHoursGame").then((m) => ({ default: m.ClockHoursGame })),
);
const FractionCirclesGame = lazy(() =>
  import("./montessori/FractionCirclesGame").then((m) => ({ default: m.FractionCirclesGame })),
);
const SeedToTableGame = lazy(() =>
  import("./montessori/SeedToTableGame").then((m) => ({ default: m.SeedToTableGame })),
);
const RecyclingSortGame = lazy(() =>
  import("./montessori/RecyclingSortGame").then((m) => ({ default: m.RecyclingSortGame })),
);
const AnimalTracksGame = lazy(() =>
  import("./montessori/AnimalTracksGame").then((m) => ({ default: m.AnimalTracksGame })),
);
const ColorMixingGame = lazy(() =>
  import("./montessori/ColorMixingGame").then((m) => ({ default: m.ColorMixingGame })),
);
const CompassDirectionsGame = lazy(() =>
  import("./montessori/CompassDirectionsGame").then((m) => ({ default: m.CompassDirectionsGame })),
);
const AnimalFamiliesGame = lazy(() =>
  import("./montessori/AnimalFamiliesGame").then((m) => ({ default: m.AnimalFamiliesGame })),
);
const TransportPathsGame = lazy(() =>
  import("./montessori/TransportPathsGame").then((m) => ({ default: m.TransportPathsGame })),
);
const RhythmClapGame = lazy(() =>
  import("./montessori/RhythmClapGame").then((m) => ({ default: m.RhythmClapGame })),
);
const ToolHelpersGame = lazy(() =>
  import("./montessori/ToolHelpersGame").then((m) => ({ default: m.ToolHelpersGame })),
);
const NightSkyConstellationsGame = lazy(() =>
  import("./montessori/NightSkyConstellationsGame").then((m) => ({
    default: m.NightSkyConstellationsGame,
  })),
);
const CalmBreathingShapesGame = lazy(() =>
  import("./montessori/CalmBreathingShapesGame").then((m) => ({
    default: m.CalmBreathingShapesGame,
  })),
);

type AreaFilterId = "all" | BuiltinAreaGroup;

const AREA_FILTERS = BUILTIN_AREA_FILTERS;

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

export function BuiltinMontessoriActivity({ gameId }: { gameId: BuiltinGameId }) {
  return (
    <Suspense fallback={<p className="empty-state">Cargando actividad...</p>}>
      {gameId === "calm-canvas" && <CalmStudioCanvas />}
      {gameId === "three-period-lesson" && <ThreePeriodLessonGame />}
      {gameId === "nature-cycles" && <NatureCyclesGame />}
      {gameId === "color-grading" && <ColorGradingGame />}
      {gameId === "montessori-bells" && <MontessoriBellsGame />}
      {gameId === "calm-breathing" && <CalmBreathingGame />}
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
      {gameId === "float-sink" && <FloatSinkGame />}
      {gameId === "land-water-air" && <LandWaterAirGame />}
      {gameId === "living-nonliving" && <LivingNonlivingGame />}
      {gameId === "nature-sounds" && <NatureSoundsGame />}
      {gameId === "table-setting" && <TableSettingGame />}
      {gameId === "seasons-wheel" && <SeasonsWheelGame />}
      {gameId === "more-less-equal" && <MoreLessEqualGame />}
      {gameId === "gentle-subtraction" && <GentleSubtractionGame />}
      {gameId === "odd-one-out" && <OddOneOutGame />}
      {gameId === "tray-memory" && <TrayMemoryGame />}
      {gameId === "movable-alphabet" && <MovableAlphabetGame />}
      {gameId === "plant-parts" && <PlantPartsGame />}
      {gameId === "animal-homes" && <AnimalHomesGame />}
      {gameId === "shadow-match" && <ShadowMatchGame />}
      {gameId === "solar-system" && <SolarSystemGame />}
      {gameId === "moon-phases" && <MoonPhasesGame />}
      {gameId === "photosynthesis-lab" && <PhotosynthesisGame />}
      {gameId === "metamorphosis-journey" && <MetamorphosisGame />}
      {gameId === "animal-coverings" && <AnimalCoveringsGame />}
      {gameId === "earth-treasures" && <EarthTreasuresGame />}
      {gameId === "human-body" && <HumanBodyGame />}
      {gameId === "five-senses" && <FiveSensesGame />}
      {gameId === "healthy-plate" && <HealthyPlateGame />}
      {gameId === "rhyming-words" && <RhymingWordsGame />}
      {gameId === "symmetry-art" && <SymmetryArtGame />}
      {gameId === "day-routine" && <DayRoutineGame />}
      {gameId === "number-rods" && <NumberRodsGame />}
      {gameId === "golden-beads" && <GoldenBeadsGame />}
      {gameId === "apple-addition" && <AppleAdditionGame />}
      {gameId === "story-sequence" && <StorySequenceGame />}
      {gameId === "size-weight-sort" && <SizeWeightSortGame />}
      {gameId === "food-chain" && <FoodChainGame />}
      {gameId === "vertebrates-sort" && <VertebratesGame />}
      {gameId === "planet-order" && <PlanetOrderGame />}
      {gameId === "water-cycle" && <WaterCycleGame />}
      {gameId === "tree-flower-parts" && <TreeFlowerPartsGame />}
      {gameId === "gentle-syllables" && <GentleSyllablesGame />}
      {gameId === "bell-echo" && <BellEchoGame />}
      {gameId === "world-textures" && <WorldTexturesGame />}
      {gameId === "illustrated-opposites" && <OppositesGame />}
      {gameId === "weather-dress" && <WeatherDressGame />}
      {gameId === "plant-care" && <PlantCareGame />}
      {gameId === "wooden-mosaic" && <WoodenMosaicGame />}
      {gameId === "emotions-corner" && <EmotionsCornerGame />}
      {gameId === "continents-map" && <ContinentsMapGame />}
      {gameId === "musical-instruments" && <MusicalInstrumentsGame />}
      {gameId === "clock-hours" && <ClockHoursGame />}
      {gameId === "fraction-circles" && <FractionCirclesGame />}
      {gameId === "seed-to-table" && <SeedToTableGame />}
      {gameId === "recycling-sort" && <RecyclingSortGame />}
      {gameId === "animal-tracks" && <AnimalTracksGame />}
      {gameId === "color-mixing" && <ColorMixingGame />}
      {gameId === "compass-directions" && <CompassDirectionsGame />}
      {gameId === "animal-families" && <AnimalFamiliesGame />}
      {gameId === "transport-paths" && <TransportPathsGame />}
      {gameId === "rhythm-clap" && <RhythmClapGame />}
      {gameId === "tool-helpers" && <ToolHelpersGame />}
      {gameId === "night-constellations" && <NightSkyConstellationsGame />}
      {gameId === "breathing-shapes" && <CalmBreathingShapesGame />}
    </Suspense>
  );
}

export interface MontessoriHubProps {
  profileLabel: string;
  enabledBuiltinIds?: readonly BuiltinGameId[];
  familyGames?: readonly FamilyGame[];
  onGameOpened?: (game: { id: string; title: string }) => void;
}

export function MontessoriHub({
  profileLabel,
  enabledBuiltinIds,
  familyGames = [],
  onGameOpened,
}: MontessoriHubProps) {
  const [activeBuiltinId, setActiveBuiltinId] = useState<BuiltinGameId | null>(null);
  const [activeFamilyGameId, setActiveFamilyGameId] = useState<string | null>(null);
  const [areaFilter, setAreaFilter] = useState<AreaFilterId>("all");
  const [difficultyFilter, setDifficultyFilter] = useState<"all" | BuiltinDifficulty>("all");

  const enabledBuiltins = enabledBuiltinIds
    ? MONTESSORI_GAME_CATALOG.filter((card) => enabledBuiltinIds.includes(card.id))
    : MONTESSORI_GAME_CATALOG;

  const visibleBuiltins = enabledBuiltins.filter((card) => {
    if (areaFilter !== "all" && card.areaGroup !== areaFilter) return false;
    if (difficultyFilter !== "all" && card.difficulty !== difficultyFilter) return false;
    return true;
  });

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
        <Suspense fallback={<p className="empty-state">Cargando juego...</p>}>
          <FamilyGamePlayer game={activeFamilyGame} />
        </Suspense>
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
          Aprende naturaleza, música, colores, matemáticas, letras, calma y juegos de tu familia a tu propio ritmo.
        </p>
      </div>

      {familyGames.length > 0 && (
        <div className="child-family-games-block">
          <h3 className="child-section-title">Juegos de tu familia</h3>
          <HorizontalShelf ariaLabel="Juegos de tu familia">
            <ul className="montessori-cards-grid shelf-list">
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
                    onClick={() => {
                      setActiveFamilyGameId(game.id);
                      onGameOpened?.({ id: game.id, title: game.title });
                    }}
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
          </HorizontalShelf>
        </div>
      )}

      {enabledBuiltins.length > 0 && (
        <div className="child-family-games-block">
          {familyGames.length > 0 && (
            <h3 className="child-section-title">Actividades Montessori</h3>
          )}
          <div className="montessori-area-filters" role="group" aria-label="Áreas Montessori">
            {AREA_FILTERS.map((filter) => (
              <button
                key={filter.id}
                type="button"
                className={`montessori-filter-pill${areaFilter === filter.id ? " montessori-filter-pill--active" : ""}`}
                aria-pressed={areaFilter === filter.id}
                onClick={() => setAreaFilter(filter.id)}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <div className="montessori-area-filters montessori-difficulty-filters" role="group" aria-label="Nivel de dificultad">
            {BUILTIN_DIFFICULTY_FILTERS.map((diff) => (
              <button
                key={diff.id}
                type="button"
                className={`montessori-filter-pill${difficultyFilter === diff.id ? " montessori-filter-pill--active" : ""}`}
                aria-pressed={difficultyFilter === diff.id}
                onClick={() => setDifficultyFilter(diff.id)}
              >
                {diff.label}
              </button>
            ))}
          </div>

          <HorizontalShelf ariaLabel="Actividades Montessori">
            <ul className="montessori-cards-grid shelf-list">
              {visibleBuiltins.map((card) => {
              const Icon = BUILTIN_ICONS[card.id];
              return (
                <li key={card.id}>
                  <button
                    type="button"
                    className={`montessori-card montessori-card--${card.tone}`}
                    onClick={() => {
                      setActiveBuiltinId(card.id);
                      onGameOpened?.({ id: card.id, title: card.title });
                    }}
                  >
                    <div className="montessori-card-top">
                      <span className="montessori-card-icon" aria-hidden="true">
                        <Icon size={34} weight="duotone" />
                      </span>
                      <span className="montessori-card-area">{card.area}</span>
                    </div>
                    <span className="montessori-card-title">{card.title}</span>
                    <span className="montessori-card-subtitle">{card.subtitle}</span>
                    <div className="montessori-card-badges">
                      <span className={`difficulty-pill difficulty-pill--${card.difficulty}`}>
                        {BUILTIN_DIFFICULTY_LABELS[card.difficulty]}
                      </span>
                      <span className="montessori-card-badge">{card.badge}</span>
                    </div>
                  </button>
                </li>
              );
            })}
            </ul>
          </HorizontalShelf>
        </div>
      )}
    </section>
  );
}
