import { useEffect, useState } from "react";

export interface ActiveDrag<TPayload> {
  payload: TPayload;
  x: number;
  y: number;
  startX: number;
  startY: number;
  dragging: boolean;
}

export interface UsePointerDragOptions<TPayload, TDropTarget> {
  resolveDropTarget(x: number, y: number): TDropTarget | null;
  onDrop(payload: TPayload, target: TDropTarget): void;
  onTap?(payload: TPayload): void;
}

/**
 * Shared touch + mouse pointer drag-and-drop hook for Montessori games.
 * Lifts a floating copy after a 6px move threshold and falls back to tap-to-select.
 */
export function usePointerDrag<TPayload, TDropTarget>({
  resolveDropTarget,
  onDrop,
  onTap,
}: UsePointerDragOptions<TPayload, TDropTarget>) {
  const [drag, setDrag] = useState<ActiveDrag<TPayload> | null>(null);
  const [hoverTarget, setHoverTarget] = useState<TDropTarget | null>(null);

  useEffect(() => {
    if (!drag) return;

    const handleMove = (event: PointerEvent) => {
      const moved =
        drag.dragging ||
        Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) > 6;
      setDrag((prev) =>
        prev ? { ...prev, x: event.clientX, y: event.clientY, dragging: moved } : null,
      );
      if (moved) {
        setHoverTarget(resolveDropTarget(event.clientX, event.clientY));
      }
    };

    const handleUp = (event: PointerEvent) => {
      if (drag.dragging) {
        const target = resolveDropTarget(event.clientX, event.clientY);
        if (target !== null) onDrop(drag.payload, target);
      } else if (onTap) {
        onTap(drag.payload);
      }
      setDrag(null);
      setHoverTarget(null);
    };

    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerup", handleUp);
    window.addEventListener("pointercancel", handleUp);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerup", handleUp);
      window.removeEventListener("pointercancel", handleUp);
    };
  }, [drag, resolveDropTarget, onDrop, onTap]);

  const startDrag = (payload: TPayload, event: React.PointerEvent) => {
    event.preventDefault();
    setDrag({
      payload,
      x: event.clientX,
      y: event.clientY,
      startX: event.clientX,
      startY: event.clientY,
      dragging: false,
    });
  };

  return { drag, hoverTarget, startDrag };
}
