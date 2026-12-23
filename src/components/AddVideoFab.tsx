import { Plus } from "@phosphor-icons/react";

export interface AddVideoFabProps {
  onClick(): void;
}

/**
 * Compact circular floating "+" button pinned to the bottom-right on Inicio and Catálogo
 * (both mobile and desktop) for one-tap video addition.
 */
export function AddVideoFab({ onClick }: AddVideoFabProps) {
  return (
    <button
      type="button"
      className="add-video-fab"
      aria-label="Agregar video"
      title="Agregar video"
      onClick={onClick}
    >
      <Plus size={24} weight="bold" aria-hidden="true" />
    </button>
  );
}
