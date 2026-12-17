import { useEffect, useState } from "react";
import {
  Baby,
  CheckCircle,
  Eye,
  Folders,
  PaintBrush,
  Plus,
  PlusCircle,
  Trash,
  X,
  XCircle,
} from "@phosphor-icons/react";
import {
  getCategoryLabel,
  type CatalogItem,
  type VideoCategory,
  type VideoCategoryOption,
} from "../catalog-repository";
import type { LibrarySnapshot } from "../library-controller";
import { ProfileAvatar, VideoCover } from "../VideoCover";
import type { AdultSection } from "./AdultHome";
import { CalmModal } from "./CalmModal";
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
  const [categoriesModalOpen, setCategoriesModalOpen] = useState(false);
  const [newCategoryLabel, setNewCategoryLabel] = useState("");
  const [videoToDelete, setVideoToDelete] = useState<CatalogItem | null>(null);

  const approvedIds = new Set(state.approvedItems.map((item) => item.id));
  const activePreview =
    preview?.profileId === state.selectedProfile.id
      ? state.catalog.find((item) => item.id === preview.itemId && item.videoUrl)
      : undefined;

  useEffect(() => {
    if (preview && preview.profileId !== state.selectedProfile.id) setPreview(null);
  }, [preview, state.selectedProfile.id]);

  // Filter bar shows ONLY clean filter pills for categories that exist
  const availableCategories = state.categories.filter(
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
            onClick={() => setCategoriesModalOpen(true)}
          >
            <Folders size={18} weight="duotone" aria-hidden="true" />
            Categorías
          </button>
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

        {availableCategories.length > 0 && (
          <div className="filter-bar" role="group" aria-label="Filtrar por categoría">
            <button
              type="button"
              className={`category-pill${categoryFilter === "all" ? " category-pill--active" : ""}`}
              aria-pressed={categoryFilter === "all"}
              onClick={() => setCategoryFilter("all")}
            >
              Todas las categorías
            </button>
            {availableCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`category-pill${categoryFilter === cat.id ? " category-pill--active" : ""}`}
                aria-pressed={categoryFilter === cat.id}
                onClick={() => setCategoryFilter(cat.id)}
              >
                {cat.label}
              </button>
            ))}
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
                  {isCustomVideo && (
                    <button
                      type="button"
                      className="catalog-card-trash"
                      aria-label={`Eliminar video ${item.title}`}
                      title={`Eliminar "${item.title}"`}
                      onClick={() => setVideoToDelete(item)}
                    >
                      <Trash size={16} weight="duotone" aria-hidden="true" />
                    </button>
                  )}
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
                  </div>
                </div>
              </li>
            );
          })}
          </ul>
        </HorizontalShelf>
      )}

      {categoriesModalOpen && (
        <CalmModal
          kicker="Organización del catálogo"
          title="Categorías de videos"
          titleId="manage-categories-title"
          onClose={() => {
            setCategoriesModalOpen(false);
            setNewCategoryLabel("");
          }}
        >
          <div className="categories-modal-body">
            <p className="section-subtitle">
              Crea categorías propias para organizar tus videos (por ejemplo, Matemáticas, Educación o Música).
            </p>
            <form
              className="categories-create-row"
              onSubmit={(event) => {
                event.preventDefault();
                handleCreateCategory();
              }}
            >
              <input
                type="text"
                maxLength={32}
                placeholder="Ej. Matemáticas, Educación..."
                aria-label="Nombre de la nueva categoría"
                value={newCategoryLabel}
                onChange={(event) => setNewCategoryLabel(event.currentTarget.value)}
              />
              <button type="submit" className="btn-primary">
                <Plus size={16} weight="bold" aria-hidden="true" />
                Crear
              </button>
            </form>

            <ul className="categories-manager-list">
              {state.categories.map((cat) => {
                const count = state.catalog.filter((item) => item.category === cat.id).length;
                return (
                  <li key={cat.id} className="categories-manager-row">
                    <div>
                      <strong>{cat.label}</strong>
                      <span className="categories-manager-meta">
                        {count} {count === 1 ? "video" : "videos"}
                        {!cat.isCustom ? " · Base de Miralú" : " · Personalizada"}
                      </span>
                    </div>
                    {cat.isCustom && (
                      <button
                        type="button"
                        className="btn-danger-ghost btn-sm"
                        aria-label={`Eliminar categoría ${cat.label}`}
                        onClick={() => {
                          const deleted = onDeleteCategory(cat.id);
                          if (deleted && categoryFilter === cat.id) {
                            setCategoryFilter("all");
                          }
                        }}
                      >
                        <Trash size={15} weight="duotone" aria-hidden="true" />
                        Eliminar
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </CalmModal>
      )}

      {videoToDelete && (
        <CalmModal
          kicker="Eliminar video"
          title={videoToDelete.title}
          titleId="delete-video-modal-title"
          onClose={() => setVideoToDelete(null)}
        >
          <div className="delete-modal-body">
            <p className="section-subtitle">
              Este video se quitará del catálogo familiar y de los perfiles donde estaba aprobado.
            </p>
            <div className="delete-modal-actions">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setVideoToDelete(null)}
              >
                Cancelar
              </button>
              <button
                type="button"
                className="btn-danger-solid"
                onClick={() => {
                  const deleted = onDeleteVideo(videoToDelete.id);
                  if (deleted) {
                    if (preview?.itemId === videoToDelete.id) setPreview(null);
                    setVideoToDelete(null);
                  }
                }}
              >
                <Trash size={17} weight="duotone" aria-hidden="true" />
                Sí, eliminar video
              </button>
            </div>
          </div>
        </CalmModal>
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
