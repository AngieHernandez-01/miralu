export type RoutinePresetId =
  | "unlimited"
  | "videos-1"
  | "videos-2"
  | "minutes-10"
  | "minutes-15"
  | "minutes-20";

export interface RoutinePreset {
  id: RoutinePresetId;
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
  { id: "minutes-10", label: "10 minutos", maxMinutes: 10 },
  { id: "minutes-15", label: "15 minutos", maxMinutes: 15 },
  { id: "minutes-20", label: "20 minutos", maxMinutes: 20 },
];

export function createRoutineSession(
  presetId: RoutinePresetId,
  nowMs: number = Date.now(),
): RoutineSession {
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
    return `${leftMin} min restantes`;
  }
  return null;
}
