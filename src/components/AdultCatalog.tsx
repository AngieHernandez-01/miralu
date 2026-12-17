import { useEffect, useState } from "react";
import {
  Baby,
  CheckCircle,
  Eye,
  PaintBrush,
  Plus,
  PlusCircle,
  Trash,
  X,
  XCircle,
} from "@phosphor-icons/react";
import {
  getCategoryLabel,
  type VideoCategory,
  type VideoCategoryOption,
} from "../catalog-repository";
import type { LibrarySnapshot } from "../library-controller";
import { ProfileAvatar, VideoCover } from "../VideoCover";
import type { AdultSection } from "./AdultHome";
import { HorizontalShelf } from "./HorizontalShelf";
import { VideoPlayer } from "./VideoPlayer";

type CatalogFilter = "all" | "approved" | "unapproved";

export interface AdultCatalogProps {
  state: LibrarySnapshot;
  onSelectProfile(profileId: string): void;
  onApprove(itemId: string): void;
  onRemove(itemId: string): void;
  onDeleteVideo(itemId: string): boolean;
  onAddCategory(label: string): VideoCategoryOption | null;
  onDeleteCategory(categoryId: string): boolean;
  onOpenChildMode(profileId: string): void;
  onNavigate(section: AdultSection): void;
}

export function AdultCatalog({
  state,
  onSelectProfile,
  onApprove,
  onRemove,
  onDeleteVideo,
  onAddCategory,
  onDeleteCategory,
  onOpenChildMode,
  onNavigate,
}: AdultCatalogProps) {
  const [preview, setPreview] = useState<{ profileId: string; itemId: string } | null>(null);
  const [filter, setFilter] = useState<CatalogFilter>("all");
  const [categoryFilter, setCategoryFilter] = useState<VideoCategory | "all">("all");
  const [addingCategory, setAddingCategory] = useState(false);
  const [newCategoryLabel, setNewCategoryLabel] = useState("");
  const [confirmDeleteVideoId, setConfirmDeleteVideoId] = useState<string | null>(null);

  const approvedIds = new Set(state.approvedItems.map((item) => item.id));
  const activePreview =
    preview?.profileId === state.selectedProfile.id
      ? state.catalog.find((item) => item.id === preview.itemId && item.videoUrl)
      : undefined;

  useEffect(() => {
    if (preview && preview.profileId !== state.selectedProfile.id) setPreview(null);
  }, [preview, state.selectedProfile.id]);

  // Show all custom categories (even if empty yet) + built-in categories that have videos
  const visibleCategories = state.categories.filter(
    (cat) => cat.isCustom || state.catalog.some((item) => item.category === cat.id),
  );

  const filteredCatalog = state.catalog.filter((item) => {
    if (filter === "approved" && !approvedIds.has(item.id)) return false;
    if (filter === "unapproved" && approvedIds.has(item.id)) return false;
    if (categoryFilter !== "all" && item.category !== categoryFilter) return false;
    return true;
  });

  const handleCreateCategory = () => {
    const created = onAddCategory(newCategoryLabel);
    if (created) {
      setNewCategoryLabel("");
      setAddingCategory(false);
    }
  };

  return (
    <section className="adult-section" aria-labelledby="adult-library-title">
      <div className="section-header">
        <div>
          <p className="section-kicker">Curaduría</p>
          <h2 id="adult-library-title">Catálogo familiar</h2>
          <p className="section-subtitle">
            Elige qué videos puede ver cada niño, organiza tus categorías y revisa la vista previa antes de aprobar.
          </p>
        </div>
        <div className="section-header-actions">
          <button
            type="button"
            className="btn-secondary"
            onClick={() => onNavigate("add")}
          >
            <PlusCircle size={18} weight="duotone" aria-hidden="true" />
            Agregar video
          </button>
          <button
            type="button"
            className="btn-warm"
            onClick={() => onOpenChildMode(state.selectedProfile.id)}
          >
            <Baby size={18} weight="duotone" aria-hidden="true" />
            Abrir modo niño
          </button>
        </div>
      </div>

      <div className="profile-bar" role="region" aria-label="Perfiles infantiles">
        <div className="profile-tabs" role="group" aria-label="Seleccionar perfil">
          {state.profiles.map((profile, index) => {
            const active = profile.id === state.selectedProfile.id;
            return (
              <button
                key={profile.id}
                type="button"
                className={`profile-chip${active ? " profile-chip--active" : ""}`}
                aria-pressed={active}
                onClick={() => onSelectProfile(profile.id)}
              >
                <ProfileAvatar
                  label={profile.label}
                  index={index}
                  color={profile.color}
                  size="sm"
                />
                <span>{profile.label}</span>
              </button>
            );
          })}
        </div>
        <div className="profile-bar-meta">
          <p className="active-profile" role="status" aria-live="polite">
            Perfil activo: {state.selectedProfile.label}
          </p>
          <p className="approval-summary" role="status" aria-live="polite">
            {state.readError
              ? "Conteo de aprobaciones no disponible"
              : `${state.approvedItems.length} ${state.approvedItems.length === 1 ? "video aprobado" : "videos aprobados"} para ${state.selectedProfile.label}`}
          </p>
        </div>
      </div>

      <div className="catalog-filters-stack">
        <div className="filter-bar" role="group" aria-label="Filtrar por aprobación">
          {(
            [
              { id: "all", label: `Todos (${state.catalog.length})` },
              { id: "approved", label: `Aprobados (${state.approvedItems.length})` },
              {
                id: "unapproved",
                label: `Sin aprobar (${Math.max(0, state.catalog.length - state.approvedItems.length)})`,
              },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`filter-pill${filter === tab.id ? " filter-pill--active" : ""}`}
              aria-pressed={filter === tab.id}
              onClick={() => setFilter(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="filter-bar" role="group" aria-label="Filtrar por categoría">
          <button
            type="button"
            className={`category-pill${categoryFilter === "all" ? " category-pill--active" : ""}`}
            aria-pressed={categoryFilter === "all"}
            onClick={() => setCategoryFilter("all")}
          >
            Todas las categorías
          </button>
          {visibleCategories.map((cat) => (
            <span key={cat.id} className="category-pill-wrap">
              <button
                type="button"
                className={`category-pill${categoryFilter === cat.id ? " category-pill--active" : ""}${cat.isCustom ? " category-pill--custom" : ""}`}
                aria-pressed={categoryFilter === cat.id}
                onClick={() => setCategoryFilter(cat.id)}
              >
                {cat.label}
              </button>
              {cat.isCustom && (
                <button
                  type="button"
                  className="category-pill-delete"
                  aria-label={`Eliminar categoría ${cat.label}`}
                  title={`Eliminar categoría ${cat.label}`}
                  onClick={() => {
                    const deleted = onDeleteCategory(cat.id);
                    if (deleted && categoryFilter === cat.id) {
                      setCategoryFilter("all");
                    }
                  }}
                >
                  <X size={12} weight="bold" aria-hidden="true" />
                </button>
              )}
            </span>
          ))}
          <button
            type="button"
            className="category-pill category-pill--add"
            onClick={() => setAddingCategory((prev) => !prev)}
          >
            <Plus size={14} weight="bold" aria-hidden="true" />
            Nueva categoría
          </button>
        </div>

        {addingCategory && (
          <div className="inline-category-creator inline-category-creator--bar">
            <input
              type="text"
              maxLength={32}
              placeholder="Nombre de categoría (ej. Matemáticas, Educación...)"
              aria-label="Nombre de la nueva categoría"
              value={newCategoryLabel}
              onChange={(event) => setNewCategoryLabel(event.currentTarget.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  handleCreateCategory();
                }
              }}
            />
            <button type="button" className="btn-primary btn-sm" onClick={handleCreateCategory}>
              Crear
            </button>
            <button
              type="button"
              className="btn-ghost btn-sm"
              onClick={() => {
                setAddingCategory(false);
                setNewCategoryLabel("");
              }}
            >
              Cancelar
            </button>
          </div>
        )}
      </div>

      {filteredCatalog.length === 0 ? (
        <div className="empty-state-card">
          <p className="empty-state">No hay videos en esta vista.</p>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => {
              setFilter("all");
              setCategoryFilter("all");
            }}
          >
            Ver todo el catálogo
          </button>
        </div>
      ) : (
        <HorizontalShelf ariaLabel="Catálogo de videos">
          <ul className="catalog-grid catalog-grid--shelf">
          {filteredCatalog.map((item) => {
            const approved = approvedIds.has(item.id);
            const previewOpen = activePreview?.id === item.id;
            const isCustomVideo = item.origin === "adult-url";
            const confirmingDelete = confirmDeleteVideoId === item.id;
            const approvalLabel = approved ? "Quitar aprobación" : "Aprobar";
            const approvalAriaLabel = approved
              ? `Quitar aprobación de ${item.title} para ${state.selectedProfile.label}`
              : `Aprobar ${item.title} para ${state.selectedProfile.label}`;
            const previewAction = previewOpen ? "Cerrar vista previa" : "Ver vista previa";
            const previewId = `adult-preview-${item.id}`;
            return (
              <li
                className={`catalog-card${approved ? " catalog-card--approved" : ""}`}
                key={item.id}
              >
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
                      {state.readError
                        ? "Estado de aprobación no disponible"
                        : `${approved ? "Aprobado" : "No aprobado"} para ${state.selectedProfile.label}`}
                    </span>
                    <span className="origin-badge">
                      {item.sourceKind === "youtube"
                        ? "YouTube"
                        : item.origin === "adult-url"
                          ? "Enlace"
                          : "Catálogo"}
                    </span>
                  </div>
                </div>
                <div className="catalog-card-content">
                  {(item.seriesTitle || item.category) && (
                    <div className="catalog-series-row">
                      {item.seriesTitle && (
                        <span className="series-chip">
                          {item.seriesTitle}
                          {item.episodeNumber !== undefined ? ` · Cap. ${item.episodeNumber}` : ""}
                        </span>
                      )}
                      {item.category && (
                        <span className="category-tag">
                          {getCategoryLabel(item.category, state.categories)}
                        </span>
                      )}
                    </div>
                  )}
                  <div className="catalog-card-head">
                    <h3>{item.title}</h3>
                    {item.durationLabel && (
                      <span className="duration-tag">{item.durationLabel}</span>
                    )}
                  </div>
                  <p className="catalog-meta">{item.creator ?? "Miralú"}</p>
                  <div className="card-actions">
                    <button
                      type="button"
                      className={approved ? "btn-secondary" : "btn-primary"}
                      disabled={state.readError !== null}
                      aria-label={approvalAriaLabel}
                      onClick={() => (approved ? onRemove(item.id) : onApprove(item.id))}
                    >
                      {approved ? (
                        <XCircle size={18} weight="duotone" aria-hidden="true" />
                      ) : (
                        <CheckCircle size={18} weight="duotone" aria-hidden="true" />
                      )}
                      {approvalLabel}
                    </button>
                    {item.videoUrl && (
                      <button
                        type="button"
                        className="preview-toggle"
                        aria-expanded={previewOpen}
                        aria-controls={previewId}
                        aria-label={`${previewAction} de ${item.title}`}
                        onClick={() =>
                          setPreview(
                            previewOpen
                              ? null
                              : { profileId: state.selectedProfile.id, itemId: item.id },
                          )
                        }
                      >
                        <Eye size={18} weight="duotone" aria-hidden="true" />
                        {previewAction}
                      </button>
                    )}
                    {isCustomVideo && !confirmingDelete && (
                      <button
                        type="button"
                        className="btn-danger-ghost"
                        aria-label={`Eliminar video ${item.title}`}
                        onClick={() => setConfirmDeleteVideoId(item.id)}
                      >
                        <Trash size={17} weight="duotone" aria-hidden="true" />
                        Eliminar
                      </button>
                    )}
                  </div>
                  {isCustomVideo && confirmingDelete && (
                    <div className="delete-confirm-bar" role="alert">
                      <span>¿Eliminar este video del catálogo?</span>
                      <div className="delete-confirm-actions">
                        <button
                          type="button"
                          className="btn-danger-solid btn-sm"
                          onClick={() => {
                            const deleted = onDeleteVideo(item.id);
                            if (deleted) {
                              setConfirmDeleteVideoId(null);
                              if (preview?.itemId === item.id) setPreview(null);
                            }
                          }}
                        >
                          Sí, eliminar
                        </button>
                        <button
                          type="button"
                          className="btn-ghost btn-sm"
                          onClick={() => setConfirmDeleteVideoId(null)}
                        >
                          Cancelar
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </li>
            );
          })}
          </ul>
        </HorizontalShelf>
      )}

      {activePreview && (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) setPreview(null);
          }}
        >
          <div
            id={`adult-preview-${activePreview.id}`}
            className="preview-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="preview-modal-title"
          >
            <div className="preview-modal-header">
              <div>
                <p className="section-kicker">Vista previa adulta</p>
                <h3 id="preview-modal-title">{activePreview.title}</h3>
                <p className="catalog-meta">{activePreview.creator ?? "Miralú"}</p>
              </div>
              <button
                type="button"
                className="icon-close-btn"
                aria-label="Cerrar vista previa"
                onClick={() => setPreview(null)}
              >
                <X size={20} weight="bold" aria-hidden="true" />
              </button>
            </div>

            <VideoPlayer
              key={`${state.selectedProfile.id}:${activePreview.id}`}
              item={activePreview}
              context="adult"
            />

            <div className="activity-prompt">
              <PaintBrush size={22} weight="duotone" aria-hidden="true" className="activity-icon" />
              <p>
                <strong>Actividad sin pantalla:</strong> {activePreview.activityPrompt}
              </p>
            </div>

            {activePreview.parentGuide && activePreview.parentGuide.length > 0 && (
              <div className="parent-guide-card">
                <p className="parent-guide-title">Guía para acompañar (papás)</p>
                <ul className="parent-guide-list">
                  {activePreview.parentGuide.map((tip) => (
                    <li key={tip}>{tip}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="preview-modal-footer">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setPreview(null)}
              >
                Cerrar
              </button>
              <button
                type="button"
                className={approvedIds.has(activePreview.id) ? "btn-secondary" : "btn-primary"}
                disabled={state.readError !== null}
                onClick={() => {
                  if (approvedIds.has(activePreview.id)) {
                    onRemove(activePreview.id);
                  } else {
                    onApprove(activePreview.id);
                  }
                }}
              >
                {approvedIds.has(activePreview.id) ? (
                  <>
                    <XCircle size={18} weight="duotone" aria-hidden="true" />
                    Quitar aprobación para {state.selectedProfile.label}
                  </>
                ) : (
                  <>
                    <CheckCircle size={18} weight="duotone" aria-hidden="true" />
                    Aprobar para {state.selectedProfile.label}
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
