import { useRef, type ReactNode } from "react";
import { CaretLeft, CaretRight } from "@phosphor-icons/react";

export interface HorizontalShelfProps {
  ariaLabel: string;
  className?: string;
  showArrows?: boolean;
  children: ReactNode;
}

/**
 * Reusable calm horizontal swipe shelf with touch scroll-snap on mobile
 * and optional gentle left/right navigation buttons on desktop.
 */
export function HorizontalShelf({
  ariaLabel,
  className = "",
  showArrows = true,
  children,
}: HorizontalShelfProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const distance = Math.max(280, Math.round(track.clientWidth * 0.78));
    track.scrollBy({ left: direction * distance, behavior: "smooth" });
  };

  return (
    <div className={`horizontal-shelf ${className}`.trim()}>
      {showArrows && (
        <div className="horizontal-shelf-controls" aria-hidden="true">
          <button
            type="button"
            className="shelf-arrow-btn"
            tabIndex={-1}
            aria-label={`Deslizar ${ariaLabel} a la izquierda`}
            onClick={() => scrollByCard(-1)}
          >
            <CaretLeft size={18} weight="bold" />
          </button>
          <button
            type="button"
            className="shelf-arrow-btn"
            tabIndex={-1}
            aria-label={`Deslizar ${ariaLabel} a la derecha`}
            onClick={() => scrollByCard(1)}
          >
            <CaretRight size={18} weight="bold" />
          </button>
        </div>
      )}
      <div
        ref={trackRef}
        className="horizontal-shelf-track"
        role="region"
        aria-label={ariaLabel}
      >
        {children}
      </div>
    </div>
  );
}
