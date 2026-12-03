import { describe, expect, it } from "vitest";
import { activityIsVisible, transitionPlayback } from "./playback-state";

describe("child playback activity timing", () => {
  it("shows the activity only after completion and resets it on replay", () => {
    const ready = "ready" as const;
    const playing = transitionPlayback(ready, "play");
    const ended = transitionPlayback(playing, "ended");
    const replaying = transitionPlayback(ended, "play");

    expect(activityIsVisible(ready)).toBe(false);
    expect(activityIsVisible(playing)).toBe(false);
    expect(activityIsVisible(ended)).toBe(true);
    expect(activityIsVisible(replaying)).toBe(false);
  });

  it("ignores stale ended events before playback or after an error", () => {
    expect(transitionPlayback("ready", "ended")).toBe("ready");
    expect(transitionPlayback("error", "ended")).toBe("error");
  });

  it("does not mark playback complete after a media error", () => {
    const state = transitionPlayback("playing", "error");
    expect(state).toBe("error");
    expect(activityIsVisible(state)).toBe(false);
  });
});
