import { describe, expect, it } from "vitest";
import {
  countMatchingMosaicCells,
  createEmptyMosaicGrid,
  EMOTION_CARDS,
  EMOTION_SCENARIOS,
  getMosaicColorHex,
  getNextExpectedPlantCareStep,
  isClothingForWeather,
  isCorrectEmotionForScenario,
  isHelpfulComfortAction,
  isMosaicPatternComplete,
  isNextPlantCareStep,
  isPlantCareComplete,
  isWeatherOutfitComplete,
  MOSAIC_PALETTE,
  MOSAIC_PATTERNS,
  paintMosaicCell,
  PLANT_CARE_STEPS,
  PLANT_CARE_TRAY_ORDER,
  WEATHER_CLOTHING_ITEMS,
  WEATHER_SCENARIOS,
} from "./montessori-life-pack";

describe("montessori life pack (weather dress, plant care, wooden mosaic, emotions corner)", () => {
  it("validates weather dressing scenarios and appropriate clothing choices", () => {
    expect(WEATHER_SCENARIOS).toHaveLength(3);
    expect(WEATHER_CLOTHING_ITEMS).toHaveLength(6);

    expect(isClothingForWeather("sombrero", "sol")).toBe(true);
    expect(isClothingForWeather("camiseta", "sol")).toBe(true);
    expect(isClothingForWeather("botas", "sol")).toBe(false);
    expect(isClothingForWeather("paraguas", "lluvia")).toBe(true);
    expect(isClothingForWeather("abrigo", "frio")).toBe(true);
    expect(isClothingForWeather("bufanda", "frio")).toBe(true);

    expect(isWeatherOutfitComplete("sol", ["sombrero"])).toBe(false);
    expect(isWeatherOutfitComplete("sol", ["sombrero", "camiseta"])).toBe(true);
    expect(isWeatherOutfitComplete("lluvia", ["paraguas", "botas"])).toBe(true);
    expect(isWeatherOutfitComplete("frio", ["abrigo", "bufanda"])).toBe(true);
  });

  it("validates calm botanical plant care sequence and completion", () => {
    expect(PLANT_CARE_STEPS.map((step) => step.order)).toEqual([1, 2, 3, 4]);
    expect(PLANT_CARE_TRAY_ORDER).toHaveLength(4);

    expect(getNextExpectedPlantCareStep([])?.id).toBe("observar-tierra");
    expect(isNextPlantCareStep([], "observar-tierra")).toBe(true);
    expect(isNextPlantCareStep([], "regar-agua")).toBe(false);

    const afterStep1 = ["observar-tierra"];
    expect(isNextPlantCareStep(afterStep1, "observar-tierra")).toBe(false);
    expect(isNextPlantCareStep(afterStep1, "regar-agua")).toBe(true);

    const fullSequence = PLANT_CARE_STEPS.map((step) => step.id);
    expect(isPlantCareComplete(afterStep1)).toBe(false);
    expect(isPlantCareComplete(fullSequence)).toBe(true);
    expect(getNextExpectedPlantCareStep(fullSequence)).toBeUndefined();
  });

  it("validates wooden mosaic palette, grid painting, and pattern completion", () => {
    expect(MOSAIC_PALETTE.map((tile) => tile.hex)).toEqual([
      "#DF7A57",
      "#6B9080",
      "#E9C46A",
      "#8FB8CA",
    ]);
    expect(getMosaicColorHex("terracotta")).toBe("#DF7A57");
    expect(MOSAIC_PATTERNS).toHaveLength(3);

    const easyPattern = MOSAIC_PATTERNS[0];
    expect(easyPattern.size).toBe(2);
    expect(easyPattern.cells).toHaveLength(4);

    let grid = createEmptyMosaicGrid(easyPattern.size);
    expect(grid).toEqual([null, null, null, null]);
    expect(countMatchingMosaicCells(grid, easyPattern.cells)).toBe(0);
    expect(isMosaicPatternComplete(grid, easyPattern.cells)).toBe(false);

    grid = paintMosaicCell(grid, 0, "terracotta");
    grid = paintMosaicCell(grid, 1, "honey");
    expect(countMatchingMosaicCells(grid, easyPattern.cells)).toBe(2);
    expect(isMosaicPatternComplete(grid, easyPattern.cells)).toBe(false);

    grid = paintMosaicCell(grid, 2, "sage");
    grid = paintMosaicCell(grid, 3, "sky");
    expect(isMosaicPatternComplete(grid, easyPattern.cells)).toBe(true);

    // Out-of-bounds index leaves grid unchanged
    expect(paintMosaicCell(grid, 99, "sky")).toEqual(grid);

    // 3x3 patterns have 9 cells
    expect(MOSAIC_PATTERNS[1].cells).toHaveLength(9);
    expect(MOSAIC_PATTERNS[2].cells).toHaveLength(9);
  });

  it("validates emotions corner recognition and comforting actions across all five feelings", () => {
    expect(EMOTION_CARDS.map((card) => card.id)).toEqual([
      "alegria",
      "tristeza",
      "enojo",
      "miedo",
      "calma",
    ]);
    expect(EMOTION_SCENARIOS).toHaveLength(5);

    expect(isCorrectEmotionForScenario("torre-madera", "alegria")).toBe(true);
    expect(isCorrectEmotionForScenario("torre-madera", "miedo")).toBe(false);
    expect(isCorrectEmotionForScenario("piedrita-perdida", "tristeza")).toBe(true);
    expect(isCorrectEmotionForScenario("cordon-enredado", "enojo")).toBe(true);
    expect(isCorrectEmotionForScenario("trueno-ventana", "miedo")).toBe(true);
    expect(isCorrectEmotionForScenario("lluvia-cuento", "calma")).toBe(true);

    expect(isHelpfulComfortAction("piedrita-perdida", "abrazo-suave")).toBe(true);
    expect(isHelpfulComfortAction("piedrita-perdida", "ignorar-llanto")).toBe(false);
    expect(isHelpfulComfortAction("cordon-enredado", "respirar-despacito")).toBe(true);
    expect(isHelpfulComfortAction("cordon-enredado", "lanzar-zapato")).toBe(false);
  });
});
