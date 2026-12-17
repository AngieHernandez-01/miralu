import { useEffect, type ReactNode } from "react";
import { X } from "@phosphor-icons/react";

export interface CalmModalProps {
  kicker?: string;
  title: string;
  titleId?: string;
  wide?: boolean;
  onClose(): void;
  footer?: ReactNode;
  children: ReactNode;
}

/**
 * Reusable calm dialog with a sticky top header so the "Cerrar" button
 * always stays visible even when scrolling tall games or previews.
 */
export function CalmModal({
  kicker,
  title,
  titleId = "calm-modal-title",
  wide = false,
  onClose,
  footer,
  children,
}: CalmModalProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className={`calm-modal${wide ? " calm-modal--wide" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="calm-modal-header">
          <div className="calm-modal-heading">
            {kicker && <p className="page-kicker">{kicker}</p>}
            <h3 id={titleId}>{title}</h3>
          </div>
          <button
            type="button"
            className="btn-secondary btn-sm calm-modal-close"
            onClick={onClose}
          >
            <X size={16} weight="bold" aria-hidden="true" />
            Cerrar
          </button>
        </div>

        <div className="calm-modal-body">{children}</div>

        {footer && <div className="calm-modal-footer">{footer}</div>}
      </div>
    </div>
  );
}
