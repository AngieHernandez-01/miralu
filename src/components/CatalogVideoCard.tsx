import { CheckCircle, Eye, PencilSimple, Trash, XCircle } from "@phosphor-icons/react";
import {
  getCategoryLabel,
  type CatalogItem,
  type VideoCategoryOption,
} from "../catalog-repository";
import { VideoCover } from "../VideoCover";

export interface CatalogVideoCardProps {
  item: CatalogItem;
  categories: readonly VideoCategoryOption[];
  profileLabel: string;
  approved: boolean;
  previewOpen: boolean;
  readError: string | null;
  onToggleApproval(): void;
  onTogglePreview?(): void;
  onEdit?(): void;
  onDelete?(): void;
}

/**
 * Reusable adult catalog card with strict, uniform vertical slot alignment:
 * 1. Series / chapter row (reserved height even when empty)
 * 2. Category row
 * 3. Title (left) + duration badge (right)
 * 4. Source / creator origin
 * 5. Action buttons pinned uniformly at the bottom
 */
export function CatalogVideoCard({
  item,
  categories,
  profileLabel,
  approved,
  previewOpen,
  readError,
  onToggleApproval,
  onTogglePreview,
  onEdit,
  onDelete,
}: CatalogVideoCardProps) {
  const approvalLabel = approved ? "Quitar aprobación" : "Aprobar";
  const approvalAriaLabel = approved
    ? `Quitar aprobación de ${item.title} para ${profileLabel}`
    : `Aprobar ${item.title} para ${profileLabel}`;
  const previewAction = previewOpen ? "Cerrar vista previa" : "Ver vista previa";
  const previewId = `adult-preview-${item.id}`;
  const originLabel =
    item.sourceKind === "youtube"
      ? "YouTube"
      : item.origin === "adult-url"
        ? "Enlace"
        : "Catálogo";
  const sourceLine =
    item.creator ??
    (item.sourceKind === "youtube"
      ? "YouTube"
      : item.origin === "adult-url"
        ? "Enlace familiar"
        : "Miralú");

  return (
    <li className={`catalog-card${approved ? " catalog-card--approved" : ""}`}>
      <div className="catalog-card-media">
        <VideoCover
          itemId={item.id}
          theme={item.coverTheme}
          coverImageUrl={item.coverImageUrl}
        />
        <div className="catalog-card-badges">
          <span
            className={`approval-status${approved ? " approval-status--approved" : ""}`}
            role="status"
          >
            {readError
              ? "Estado de aprobación no disponible"
              : `${approved ? "Aprobado" : "No aprobado"} para ${profileLabel}`}
          </span>
          <span className="origin-badge">{originLabel}</span>
        </div>
        {(onEdit || onDelete) && (
          <div className="catalog-card-media-actions">
            {onEdit && (
              <button
                type="button"
                className="catalog-card-icon-btn"
                aria-label={`Editar video ${item.title}`}
                title={`Editar "${item.title}"`}
                onClick={onEdit}
              >
                <PencilSimple size={16} weight="duotone" aria-hidden="true" />
              </button>
            )}
            {onDelete && (
              <button
                type="button"
                className="catalog-card-icon-btn catalog-card-icon-btn--danger"
                aria-label={`Eliminar video ${item.title}`}
                title={`Eliminar "${item.title}"`}
                onClick={onDelete}
              >
                <Trash size={16} weight="duotone" aria-hidden="true" />
              </button>
            )}
          </div>
        )}
      </div>

      <div className="catalog-card-content">
        {/* Row 1: Series / Chapter (reserved slot for uniform alignment) */}
        <div className="catalog-slot-series" aria-hidden={!item.seriesTitle}>
          {item.seriesTitle && (
            <span className="series-chip">
              {item.seriesTitle}
              {item.episodeNumber !== undefined ? ` · Cap. ${item.episodeNumber}` : ""}
            </span>
          )}
        </div>

        {/* Row 2: Category */}
        <div className="catalog-slot-category">
          <span className="category-tag">
            {getCategoryLabel(item.category, categories)}
          </span>
        </div>

        {/* Row 3: Title + Duration */}
        <div className="catalog-card-head">
          <h3>{item.title}</h3>
          {item.durationLabel && (
            <span className="duration-tag">{item.durationLabel}</span>
          )}
        </div>

        {/* Row 4: Source / Creator */}
        <p className="catalog-meta">{sourceLine}</p>

        {/* Row 5: Uniform bottom actions */}
        <div className="card-actions">
          <button
            type="button"
            className={approved ? "btn-secondary" : "btn-primary"}
            disabled={readError !== null}
            aria-label={approvalAriaLabel}
            onClick={onToggleApproval}
          >
            {approved ? (
              <XCircle size={18} weight="duotone" aria-hidden="true" />
            ) : (
              <CheckCircle size={18} weight="duotone" aria-hidden="true" />
            )}
            {approvalLabel}
          </button>
          {item.videoUrl && onTogglePreview && (
            <button
              type="button"
              className="preview-toggle"
              aria-expanded={previewOpen}
              aria-controls={previewId}
              aria-label={`${previewAction} de ${item.title}`}
              onClick={onTogglePreview}
            >
              <Eye size={18} weight="duotone" aria-hidden="true" />
              {previewAction}
            </button>
          )}
        </div>
      </div>
    </li>
  );
}
