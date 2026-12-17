import { Plus } from "@phosphor-icons/react";

export interface AddVideoFabProps {
  onClick(): void;
}

/**
 * Floating action button pinned to the bottom-right on Inicio and Catálogo
 * (both mobile and desktop) for one-tap video addition.
 */
export function AddVideoFab({ onClick }: AddVideoFabProps) {
  return (
    <button
      type="button"
      className="add-video-fab"
      aria-label="Agregar video"
      onClick={onClick}
    >
      <Plus size={20} weight="bold" aria-hidden="true" />
      <span>Agregar video</span>
    </button>
  );
}
