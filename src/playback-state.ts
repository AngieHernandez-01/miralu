export type PlaybackStatus = "ready" | "playing" | "ended" | "error";
export type PlaybackEvent = "play" | "ended" | "error";

export function transitionPlayback(
  _status: PlaybackStatus,
  event: PlaybackEvent,
): PlaybackStatus {
  switch (event) {
    case "play": return "playing";
    case "ended": return _status === "playing" ? "ended" : _status;
    case "error": return "error";
  }
}

export function activityIsVisible(status: PlaybackStatus): boolean {
  return status === "ended";
}
