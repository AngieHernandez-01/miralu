export type RoutinePresetId =
  | "unlimited"
  | "videos-1"
  | "videos-2"
  | "minutes-10"
  | "minutes-15"
  | "minutes-20"
  | "custom-minutes";

export interface RoutinePreset {
  id: Exclude<RoutinePresetId, "custom-minutes">;
  label: string;
  maxVideos?: number;
  maxMinutes?: number;
}

export interface RoutineSession {
  presetId: RoutinePresetId;
  startedAtMs: number;
  videosCompleted: number;
  maxVideos?: number;
  maxMinutes?: number;
}

export const ROUTINE_PRESETS: readonly RoutinePreset[] = [
  { id: "unlimited", label: "Sin límite" },
  { id: "videos-1", label: "1 video", maxVideos: 1 },
  { id: "videos-2", label: "2 videos", maxVideos: 2 },
  { id: "minutes-10", label: "10 min", maxMinutes: 10 },
  { id: "minutes-15", label: "15 min", maxMinutes: 15 },
  { id: "minutes-20", label: "20 min", maxMinutes: 20 },
];

export function clampCustomMinutes(minutes: number): number {
  if (!Number.isFinite(minutes)) return 15;
  return Math.min(240, Math.max(1, Math.round(minutes)));
}

export function hoursAndMinutesToTotal(hours: number, minutes: number): number {
  const safeHours = Number.isFinite(hours) ? Math.max(0, Math.min(4, Math.trunc(hours))) : 0;
  const safeMinutes = Number.isFinite(minutes) ? Math.max(0, Math.min(59, Math.trunc(minutes))) : 0;
  return clampCustomMinutes(safeHours * 60 + safeMinutes);
}

export function createRoutineSession(
  presetId: RoutinePresetId,
  nowMs: number = Date.now(),
  customMinutes = 15,
): RoutineSession {
  if (presetId === "custom-minutes") {
    return {
      presetId: "custom-minutes",
      startedAtMs: nowMs,
      videosCompleted: 0,
      maxMinutes: clampCustomMinutes(customMinutes),
    };
  }
  const preset = ROUTINE_PRESETS.find((p) => p.id === presetId) ?? ROUTINE_PRESETS[0];
  return {
    presetId: preset.id,
    startedAtMs: nowMs,
    videosCompleted: 0,
    maxVideos: preset.maxVideos,
    maxMinutes: preset.maxMinutes,
  };
}

export function recordVideoCompleted(session: RoutineSession): RoutineSession {
  return { ...session, videosCompleted: session.videosCompleted + 1 };
}

export function isRoutineEnded(session: RoutineSession, nowMs: number = Date.now()): boolean {
  if (session.maxVideos !== undefined && session.videosCompleted >= session.maxVideos) {
    return true;
  }
  if (session.maxMinutes !== undefined) {
    const elapsedMs = Math.max(0, nowMs - session.startedAtMs);
    if (elapsedMs >= session.maxMinutes * 60_000) return true;
  }
  return false;
}

export type VisualRoutinePlanId =
  | "afternoon-play"
  | "bedtime-calm"
  | "meal-time"
  | "outdoor-walk"
  | "none";

export type VisualRoutineStepIcon =
  | "tablet-off"
  | "hands"
  | "blocks"
  | "book"
  | "food"
  | "walk"
  | "moon"
  | "brush";

export interface VisualRoutineStep {
  id: string;
  label: string;
  icon: VisualRoutineStepIcon;
}

export interface VisualRoutinePlan {
  id: VisualRoutinePlanId;
  label: string;
  subtitle: string;
  steps: readonly VisualRoutineStep[];
}

export const VISUAL_ROUTINE_PLANS: readonly VisualRoutinePlan[] = [
  {
    id: "afternoon-play",
    label: "Tarde de juego",
    subtitle: "Transición suave hacia el juego físico en casa",
    steps: [
      { id: "ap-1", label: "Guardar la pantalla", icon: "tablet-off" },
      { id: "ap-2", label: "Tomar agüita o merienda", icon: "food" },
      { id: "ap-3", label: "Jugar con bloques o dibujar", icon: "blocks" },
    ],
  },
  {
    id: "bedtime-calm",
    label: "Antes de dormir",
    subtitle: "Cierre tranquilo para preparar la noche",
    steps: [
      { id: "bc-1", label: "Despedir la pantalla", icon: "tablet-off" },
      { id: "bc-2", label: "Lavar dientes y manos", icon: "brush" },
      { id: "bc-3", label: "Leer un cuento en papel", icon: "book" },
      { id: "bc-4", label: "A descansar en la cama", icon: "moon" },
    ],
  },
  {
    id: "meal-time",
    label: "Hora de comer",
    subtitle: "De la pantalla a la mesa familiar sin prisas",
    steps: [
      { id: "mt-1", label: "Guardar la pantalla", icon: "tablet-off" },
      { id: "mt-2", label: "Lavarse las manos", icon: "hands" },
      { id: "mt-3", label: "Ayudar a poner la mesa", icon: "food" },
    ],
  },
  {
    id: "outdoor-walk",
    label: "Salir a explorar",
    subtitle: "Llevar la curiosidad al parque o jardín",
    steps: [
      { id: "ow-1", label: "Guardar la pantalla", icon: "tablet-off" },
      { id: "ow-2", label: "Ponerse los zapatos", icon: "walk" },
      { id: "ow-3", label: "Observar hojas y nubes afuera", icon: "blocks" },
    ],
  },
  {
    id: "none",
    label: "Solo despedida simple",
    subtitle: "Mostrar solo el mensaje tranquilo de cierre",
    steps: [],
  },
];

const VALID_VISUAL_PLAN_IDS = new Set<string>(VISUAL_ROUTINE_PLANS.map((p) => p.id));

export function getVisualRoutinePlan(planId: VisualRoutinePlanId): VisualRoutinePlan {
  return VISUAL_ROUTINE_PLANS.find((p) => p.id === planId) ?? VISUAL_ROUTINE_PLANS[0];
}

export interface RoutinePreferences {
  presetId: RoutinePresetId;
  customMinutes: number;
  visualPlanId: VisualRoutinePlanId;
}

export type RoutineStorage = Pick<Storage, "getItem" | "setItem">;

const ROUTINE_STORAGE_KEY = "miralu.routine.v1";
const VALID_ROUTINE_PRESETS = new Set<string>([
  "unlimited",
  "videos-1",
  "videos-2",
  "minutes-10",
  "minutes-15",
  "minutes-20",
  "custom-minutes",
]);

export function loadRoutinePreferences(storage?: RoutineStorage | null): RoutinePreferences {
  const fallback: RoutinePreferences = {
    presetId: "unlimited",
    customMinutes: 15,
    visualPlanId: "afternoon-play",
  };
  if (!storage) return fallback;
  try {
    const raw = storage.getItem(ROUTINE_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return fallback;
    const record = parsed as Record<string, unknown>;
    const presetId =
      typeof record.presetId === "string" && VALID_ROUTINE_PRESETS.has(record.presetId)
        ? (record.presetId as RoutinePresetId)
        : "unlimited";
    const customMinutes =
      typeof record.customMinutes === "number"
        ? clampCustomMinutes(record.customMinutes)
        : 15;
    const visualPlanId =
      typeof record.visualPlanId === "string" && VALID_VISUAL_PLAN_IDS.has(record.visualPlanId)
        ? (record.visualPlanId as VisualRoutinePlanId)
        : "afternoon-play";
    return { presetId, customMinutes, visualPlanId };
  } catch {
    return fallback;
  }
}

export function saveRoutinePreferences(
  storage: RoutineStorage | null | undefined,
  prefs: RoutinePreferences,
): void {
  if (!storage) return;
  try {
    storage.setItem(
      ROUTINE_STORAGE_KEY,
      JSON.stringify({
        presetId: VALID_ROUTINE_PRESETS.has(prefs.presetId) ? prefs.presetId : "unlimited",
        customMinutes: clampCustomMinutes(prefs.customMinutes),
        visualPlanId: VALID_VISUAL_PLAN_IDS.has(prefs.visualPlanId)
          ? prefs.visualPlanId
          : "afternoon-play",
      }),
    );
  } catch {
    // Ignore storage write errors in restricted browsing contexts
  }
}

export function routineRemainingLabel(
  session: RoutineSession,
  nowMs: number = Date.now(),
): string | null {
  if (session.maxVideos !== undefined) {
    const left = Math.max(0, session.maxVideos - session.videosCompleted);
    return left === 1 ? "1 video restante" : `${left} videos restantes`;
  }
  if (session.maxMinutes !== undefined) {
    const elapsedMs = Math.max(0, nowMs - session.startedAtMs);
    const leftMin = Math.max(0, Math.ceil((session.maxMinutes * 60_000 - elapsedMs) / 60_000));
    if (leftMin >= 60) {
      const h = Math.floor(leftMin / 60);
      const m = leftMin % 60;
      return m === 0 ? `${h} h restantes` : `${h} h ${m} min restantes`;
    }
    return `${leftMin} min restantes`;
  }
  return null;
}
