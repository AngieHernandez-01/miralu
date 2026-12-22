import { useEffect, useState } from "react";
import {
  Baby,
  CheckCircle,
  Folders,
  MagnifyingGlass,
  PaintBrush,
  PencilSimple,
  Plus,
  PlusCircle,
  Trash,
  X,
  XCircle,
} from "@phosphor-icons/react";
import {
  COVER_THEME_OPTIONS,
  type CatalogItem,
  type CoverTheme,
  type UpdateVideoInput,
  type VideoCategory,
  type VideoCategoryOption,
} from "../catalog-repository";
import type { LibrarySnapshot } from "../library-controller";
import { ProfileAvatar, VideoCover } from "../VideoCover";
import type { AdultSection } from "./AdultHome";
import { CalmModal } from "./CalmModal";
import { CatalogVideoCard } from "./CatalogVideoCard";
import { HorizontalShelf } from "./HorizontalShelf";
import { VideoPlayer } from "./VideoPlayer";

type CatalogFilter = "all" | "approved" | "unapproved";

export interface AdultCatalogProps {
  state: LibrarySnapshot;
  onSelectProfile(profileId: string): void;
  onApprove(itemId: string): void;
  onRemove(itemId: string): void;
  onSetSeriesApproval(seriesTitle: string, approved: boolean): boolean;
  onUpdateVideo(itemId: string, input: UpdateVideoInput): boolean;
  onDeleteVideo(itemId: string): boolean;
  onAddCategory(label: string): VideoCategoryOption | null;
  onRenameCategory(categoryId: string, newLabel: string): boolean;
  onDeleteCategory(categoryId: string): boolean;
  onOpenChildMode(profileId: string): void;
  onNavigate(section: AdultSection): void;
}

export function AdultCatalog({
  state,
  onSelectProfile,
  onApprove,
  onRemove,
  onSetSeriesApproval,
  onUpdateVideo,
  onDeleteVideo,
  onAddCategory,
  onRenameCategory,
  onDeleteCategory,
  onOpenChildMode,
  onNavigate,
}: AdultCatalogProps) {
  const [preview, setPreview] = useState<{ profileId: string; itemId: string } | null>(null);
  const [filter, setFilter] = useState<CatalogFilter>("all");
  const [categoryFilter, setCategoryFilter] = useState<VideoCategory | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [categoriesModalOpen, setCategoriesModalOpen] = useState(false);
  const [newCategoryLabel, setNewCategoryLabel] = useState("");
  const [editingCategoryId, setEditingCategoryId] = useState<string | null>(null);
  const [editingCategoryLabel, setEditingCategoryLabel] = useState("");
  const [videoToDelete, setVideoToDelete] = useState<CatalogItem | null>(null);
  const [editingVideo, setEditingVideo] = useState<CatalogItem | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDuration, setEditDuration] = useState("");
  const [editActivity, setEditActivity] = useState("");
  const [editCategory, setEditCategory] = useState<VideoCategory>("familia");
  const [editSeries, setEditSeries] = useState("");
  const [editEpisode, setEditEpisode] = useState("");
  const [editCover, setEditCover] = useState<CoverTheme>("linen");

  const approvedIds = new Set(state.approvedItems.map((item) => item.id));
  const activePreview =
    preview?.profileId === state.selectedProfile.id
      ? state.catalog.find((item) => item.id === preview.itemId && item.videoUrl)
      : undefined;

  useEffect(() => {
    if (preview && preview.profileId !== state.selectedProfile.id) setPreview(null);
  }, [preview, state.selectedProfile.id]);

  const availableCategories = state.categories.filter(
    (cat) => cat.isCustom || state.catalog.some((item) => item.category === cat.id),
  );

  // Build 1-click series summary for series with 2+ episodes
  const seriesGroups = (() => {
    const map = new Map<string, CatalogItem[]>();
    for (const item of state.catalog) {
      if (!item.seriesTitle) continue;
      const list = map.get(item.seriesTitle) ?? [];
      list.push(item);
      map.set(item.seriesTitle, list);
    }
    return [...map.entries()]
      .filter(([, items]) => items.length >= 2)
      .map(([seriesTitle, items]) => {
        const approvedCount = items.filter((item) => approvedIds.has(item.id)).length;
        return {
          seriesTitle,
          totalCount: items.length,
          approvedCount,
          allApproved: approvedCount === items.length,
        };
      });
  })();

  const normalizedQuery = searchQuery.trim().toLocaleLowerCase("es");
  const filteredCatalog = state.catalog.filter((item) => {
    if (filter === "approved" && !approvedIds.has(item.id)) return false;
    if (filter === "unapproved" && approvedIds.has(item.id)) return false;
    if (categoryFilter !== "all" && item.category !== categoryFilter) return false;
    if (normalizedQuery) {
      const haystack = `${item.title} ${item.seriesTitle ?? ""} ${item.creator ?? ""}`.toLocaleLowerCase("es");
      if (!haystack.includes(normalizedQuery)) return false;
    }
    return true;
  });

  const handleCreateCategory = () => {
    const created = onAddCategory(newCategoryLabel);
    if (created) {
      setNewCategoryLabel("");
    }
  };

  const openEditVideoModal = (item: CatalogItem) => {
    setEditingVideo(item);
    setEditTitle(item.title);
    setEditDuration(item.durationLabel ?? "");
    setEditActivity(item.activityPrompt);
    setEditCategory(item.category ?? "familia");
    setEditSeries(item.seriesTitle ?? "");
    setEditEpisode(item.episodeNumber !== undefined ? String(item.episodeNumber) : "");
    setEditCover(item.coverTheme ?? "linen");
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
        <div className="catalog-search-row">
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

          <div className="adult-search-box">
            <MagnifyingGlass size={17} weight="duotone" aria-hidden="true" className="adult-search-icon" />
            <label htmlFor="adult-catalog-search" className="sr-only">
              Buscar en el catálogo familiar
            </label>
            <input
              id="adult-catalog-search"
              type="search"
              placeholder="Buscar video, serie o canal..."
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.currentTarget.value)}
            />
            {searchQuery && (
              <button
                type="button"
                className="adult-search-clear"
                aria-label="Limpiar búsqueda"
                onClick={() => setSearchQuery("")}
              >
                <X size={14} weight="bold" aria-hidden="true" />
              </button>
            )}
          </div>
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

        {seriesGroups.length > 0 && (
          <div className="series-quick-bar" aria-label="Aprobar series completas">
            <span className="series-quick-label">Series:</span>
            {seriesGroups.map((group) => (
              <button
                key={group.seriesTitle}
                type="button"
                className={`series-quick-pill${group.allApproved ? " series-quick-pill--approved" : ""}`}
                disabled={state.readError !== null}
                aria-pressed={group.allApproved}
                onClick={() => onSetSeriesApproval(group.seriesTitle, !group.allApproved)}
              >
                <CheckCircle
                  size={15}
                  weight={group.allApproved ? "fill" : "duotone"}
                  aria-hidden="true"
                />
                <span>
                  {group.seriesTitle} ({group.approvedCount}/{group.totalCount})
                </span>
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
              setSearchQuery("");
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
              return (
                <CatalogVideoCard
                  key={item.id}
                  item={item}
                  categories={state.categories}
                  profileLabel={state.selectedProfile.label}
                  approved={approved}
                  previewOpen={previewOpen}
                  readError={state.readError}
                  onToggleApproval={() => (approved ? onRemove(item.id) : onApprove(item.id))}
                  onTogglePreview={
                    item.videoUrl
                      ? () =>
                          setPreview(
                            previewOpen
                              ? null
                              : { profileId: state.selectedProfile.id, itemId: item.id },
                          )
                      : undefined
                  }
                  onEdit={isCustomVideo ? () => openEditVideoModal(item) : undefined}
                  onDelete={isCustomVideo ? () => setVideoToDelete(item) : undefined}
                />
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
            setEditingCategoryId(null);
            setEditingCategoryLabel("");
          }}
        >
          <div className="categories-modal-body">
            <p className="section-subtitle">
              Crea, renombra o elimina categorías propias para organizar tus videos (por ejemplo, Matemáticas, Educación o Música).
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
                const isRenaming = editingCategoryId === cat.id;
                return (
                  <li key={cat.id} className="categories-manager-row">
                    {isRenaming ? (
                      <form
                        className="categories-rename-form"
                        onSubmit={(event) => {
                          event.preventDefault();
                          if (onRenameCategory(cat.id, editingCategoryLabel)) {
                            setEditingCategoryId(null);
                            setEditingCategoryLabel("");
                          }
                        }}
                      >
                        <input
                          type="text"
                          maxLength={32}
                          aria-label={`Nuevo nombre para ${cat.label}`}
                          value={editingCategoryLabel}
                          onChange={(event) => setEditingCategoryLabel(event.currentTarget.value)}
                        />
                        <button type="submit" className="btn-primary btn-sm">
                          Guardar
                        </button>
                        <button
                          type="button"
                          className="btn-ghost btn-sm"
                          onClick={() => {
                            setEditingCategoryId(null);
                            setEditingCategoryLabel("");
                          }}
                        >
                          Cancelar
                        </button>
                      </form>
                    ) : (
                      <>
                        <div>
                          <strong>{cat.label}</strong>
                          <span className="categories-manager-meta">
                            {count} {count === 1 ? "video" : "videos"}
                            {!cat.isCustom ? " · Base de Miralú" : " · Personalizada"}
                          </span>
                        </div>
                        {cat.isCustom && (
                          <div className="categories-manager-actions">
                            <button
                              type="button"
                              className="btn-secondary btn-sm"
                              aria-label={`Renombrar categoría ${cat.label}`}
                              onClick={() => {
                                setEditingCategoryId(cat.id);
                                setEditingCategoryLabel(cat.label);
                              }}
                            >
                              <PencilSimple size={15} weight="duotone" aria-hidden="true" />
                              Editar
                            </button>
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
                          </div>
                        )}
                      </>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </CalmModal>
      )}

      {editingVideo && (
        <CalmModal
          wide
          kicker="Editar video familiar"
          title={editingVideo.title}
          titleId="edit-video-modal-title"
          onClose={() => setEditingVideo(null)}
        >
          <form
            className="edit-video-modal-form"
            onSubmit={(event) => {
              event.preventDefault();
              const parsedEp = Number.parseInt(editEpisode, 10);
              const ok = onUpdateVideo(editingVideo.id, {
                title: editTitle,
                durationLabel: editDuration,
                activityPrompt: editActivity,
                category: editCategory,
                seriesTitle: editSeries,
                episodeNumber:
                  editSeries.trim() && Number.isFinite(parsedEp) && parsedEp > 0
                    ? parsedEp
                    : undefined,
                coverTheme: editCover,
              });
              if (ok) setEditingVideo(null);
            }}
          >
            <div className="field-row">
              <div className="field-group">
                <label htmlFor="edit-video-title">Nombre del video</label>
                <input
                  id="edit-video-title"
                  type="text"
                  maxLength={80}
                  value={editTitle}
                  onChange={(event) => setEditTitle(event.currentTarget.value)}
                />
              </div>
              <div className="field-group">
                <label htmlFor="edit-video-duration">Duración</label>
                <input
                  id="edit-video-duration"
                  type="text"
                  maxLength={32}
                  placeholder="Ej. 3:45"
                  value={editDuration}
                  onChange={(event) => setEditDuration(event.currentTarget.value)}
                />
              </div>
            </div>

            <div className="field-row">
              <div className="field-group">
                <label htmlFor="edit-video-category">Categoría</label>
                <select
                  id="edit-video-category"
                  value={editCategory}
                  onChange={(event) => setEditCategory(event.currentTarget.value)}
                >
                  {state.categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field-group">
                <label htmlFor="edit-video-series">Serie (opcional)</label>
                <input
                  id="edit-video-series"
                  type="text"
                  maxLength={60}
                  placeholder="Ej. Pequeño Jardín"
                  value={editSeries}
                  onChange={(event) => setEditSeries(event.currentTarget.value)}
                />
              </div>
            </div>

            {editSeries.trim().length > 0 && (
              <div className="field-group">
                <label htmlFor="edit-video-episode">Número de capítulo (opcional)</label>
                <input
                  id="edit-video-episode"
                  type="number"
                  min={1}
                  max={99}
                  value={editEpisode}
                  onChange={(event) => setEditEpisode(event.currentTarget.value)}
                />
              </div>
            )}

            <div className="field-group">
              <label htmlFor="edit-video-activity">Actividad al terminar</label>
              <input
                id="edit-video-activity"
                type="text"
                maxLength={160}
                value={editActivity}
                onChange={(event) => setEditActivity(event.currentTarget.value)}
              />
            </div>

            <div className="field-group">
              <span className="field-label">Portada Montessori</span>
              <div className="cover-theme-grid" role="group" aria-label="Elegir portada">
                {COVER_THEME_OPTIONS.map((themeOption) => {
                  const active = editCover === themeOption.id;
                  return (
                    <button
                      key={themeOption.id}
                      type="button"
                      className={`cover-theme-option${active ? " cover-theme-option--active" : ""}`}
                      aria-pressed={active}
                      onClick={() => setEditCover(themeOption.id)}
                    >
                      <span className="cover-theme-thumb">
                        <VideoCover itemId={`edit-thumb-${themeOption.id}`} theme={themeOption.id} />
                      </span>
                      <span className="cover-theme-name">{themeOption.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="delete-modal-actions">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setEditingVideo(null)}
              >
                Cancelar
              </button>
              <button type="submit" className="btn-primary">
                Guardar cambios
              </button>
            </div>
          </form>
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
