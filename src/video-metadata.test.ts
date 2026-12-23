import { describe, expect, it } from "vitest";
import { formatDurationSeconds } from "./video-metadata";

describe("video metadata helpers", () => {
  it("formats seconds into calm m:ss and h:mm:ss duration labels", () => {
    expect(formatDurationSeconds(0)).toBeUndefined();
    expect(formatDurationSeconds(-5)).toBeUndefined();
    expect(formatDurationSeconds(Number.NaN)).toBeUndefined();
    expect(formatDurationSeconds(45)).toBe("0:45");
    expect(formatDurationSeconds(165)).toBe("2:45");
    expect(formatDurationSeconds(600)).toBe("10:00");
    expect(formatDurationSeconds(3665)).toBe("1:01:05");
  });
});
