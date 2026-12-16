import { describe, expect, it } from "vitest";
import {
  createRoutineSession,
  isRoutineEnded,
  recordVideoCompleted,
  ROUTINE_PRESETS,
  routineRemainingLabel,
} from "./session-routine";

describe("calm screen-time routine", () => {
  it("supports unlimited, time-based, and video-count presets", () => {
    expect(ROUTINE_PRESETS.length).toBeGreaterThanOrEqual(5);

    const unlimited = createRoutineSession("unlimited", 1000);
    expect(isRoutineEnded(unlimited, 9999999)).toBe(false);
    expect(routineRemainingLabel(unlimited, 9999999)).toBeNull();
  });

  it("ends calmly after the allowed number of completed videos", () => {
    let session = createRoutineSession("videos-2", 0);
    expect(isRoutineEnded(session, 1000)).toBe(false);
    expect(routineRemainingLabel(session, 1000)).toBe("2 videos restantes");

    session = recordVideoCompleted(session);
    expect(isRoutineEnded(session, 2000)).toBe(false);
    expect(routineRemainingLabel(session, 2000)).toBe("1 video restante");

    session = recordVideoCompleted(session);
    expect(isRoutineEnded(session, 3000)).toBe(true);
  });

  it("ends calmly when the chosen minute limit elapses", () => {
    const start = 10_000;
    const session = createRoutineSession("minutes-10", start);
    expect(isRoutineEnded(session, start + 5 * 60_000)).toBe(false);
    expect(routineRemainingLabel(session, start + 5 * 60_000)).toBe("5 min restantes");
    expect(isRoutineEnded(session, start + 10 * 60_000)).toBe(true);
  });
});
