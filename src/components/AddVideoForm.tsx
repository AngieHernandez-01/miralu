import { useEffect, useState } from "react";
import { CaretDown, CheckCircle, Clock, PaintBrush, Plus, PlusCircle } from "@phosphor-icons/react";
import {
  COVER_THEME_OPTIONS,
  DEFAULT_ACTIVITY_PROMPT,
  parseVideoUrl,
  type AddVideoInput,
  type CoverTheme,
  type ParsedVideoUrl,
  type VideoCategory,
  type VideoCategoryOption,
} from "../catalog-repository";
import { fetchVideoMetadata } from "../video-metadata";
import { VideoCover } from "../VideoCover";

const QUICK_ACTIVITIES: readonly string[] = [
  DEFAULT_ACTIVITY_PROMPT,
  "Dibuja el personaje o animal que más te gustó del video.",
  "Busca en casa dos objetos que tengan el mismo color que viste.",
];

export interface AddVideoFormProps {
  activeProfileLabel: string;
  categories: readonly VideoCategoryOption[];
  disabled: boolean;
  onAddVideo(input: AddVideoInput, approveNow: boolean): boolean;
  onAddCategory(label: string): VideoCategoryOption | null;
}

export function AddVideoForm({
  activeProfileLabel,
  categories,
  disabled,
  onAddVideo,
  onAddCategory,
}: AddVideoFormProps) {
  const [videoUrl, setVideoUrl] = useState("");
  const [title, setTitle] = useState("");
  const [creator, setCreator] = useState("");
  const [durationLabel, setDurationLabel] = useState("");
  const [detectingMeta, setDetectingMeta] = useState(false);
  const [activityPrompt, setActivityPrompt] = useState(DEFAULT_ACTIVITY_PROMPT);
  const [coverTheme, setCoverTheme] = useState<CoverTheme>("linen");
  const [category, setCategory] = useState<VideoCategory>("familia");
  const [creatingCategory, setCreatingCategory] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [seriesTitle, setSeriesTitle] = useState("");
  const [episodeNumber, setEpisodeNumber] = useState("");
  const [approveNow, setApproveNow] = useState(true);

  let parsedUrl: ParsedVideoUrl | null = null;
  if (videoUrl.trim()) {
    try {
      parsedUrl = parseVideoUrl(videoUrl);
    } catch {
      parsedUrl = null;
    }
  }
  const detectedKind = parsedUrl?.sourceKind ?? null;
  const parsedCacheKey = parsedUrl ? `${parsedUrl.sourceKind}:${parsedUrl.videoUrl}` : "";

  useEffect(() => {
    if (!parsedUrl) {
      setDetectingMeta(false);
      return;
    }
    let cancelled = false;
    const currentParsed = parsedUrl;
    setDetectingMeta(true);

    fetchVideoMetadata(currentParsed)
      .then((meta) => {
        if (cancelled) return;
        if (meta.title) {
          setTitle((prev) => (prev.trim() ? prev : meta.title!));
        }
        if (meta.creator) {
          setCreator(meta.creator);
        }
        if (meta.durationLabel) {
          setDurationLabel((prev) => (prev.trim() ? prev : meta.durationLabel!));
        }
      })
      .finally(() => {
        if (!cancelled) setDetectingMeta(false);
      });

    return () => {
      cancelled = true;
    };
  }, [parsedCacheKey]);

  const handleCreateCategory = () => {
    const created = onAddCategory(newCategoryName);
    if (created) {
      setCategory(created.id);
      setNewCategoryName("");
      setCreatingCategory(false);
    }
  };

  return (
    <section className="adult-section" aria-labelledby="add-video-title">
      <div className="section-header">
        <div>
          <p className="section-kicker">Rápido y sencillo</p>
          <h2 id="add-video-title">Agregar video</h2>
          <p className="section-subtitle">
            Pega un enlace de YouTube o un video directo (.mp4 / .webm) y elige una portada tranquila de Miralú.
          </p>
        </div>
      </div>

      <div className="add-video-grid">
        <form
          className="surface-card add-video-form"
          onSubmit={(event) => {
            event.preventDefault();
            const parsedEp = Number.parseInt(episodeNumber, 10);
            const ok = onAddVideo(
              {
                videoUrl,
                title,
                creator: creator.trim() || undefined,
                durationLabel: durationLabel.trim() || undefined,
                activityPrompt,
                coverTheme,
                category,
                seriesTitle: seriesTitle.trim() || undefined,
                episodeNumber: Number.isFinite(parsedEp) && parsedEp > 0 ? parsedEp : undefined,
              },
              approveNow,
            );
            if (ok) {
              setVideoUrl("");
              setTitle("");
              setCreator("");
              setDurationLabel("");
              setSeriesTitle("");
              setEpisodeNumber("");
              setActivityPrompt(DEFAULT_ACTIVITY_PROMPT);
            }
          }}
        >
          <div className="field-group">
            <label htmlFor="video-url-input">Pega el enlace del video</label>
            <input
              id="video-url-input"
              type="url"
              placeholder="https://www.youtube.com/watch?v=... o enlace .mp4"
              value={videoUrl}
              onChange={(event) => {
                setVideoUrl(event.currentTarget.value);
                setDurationLabel("");
                setCreator("");
              }}
              disabled={disabled}
            />
            {detectedKind === "youtube" && (
              <span className="detected-pill">
                <CheckCircle size={16} weight="duotone" aria-hidden="true" />
                {detectingMeta
                  ? "Video de YouTube detectado · buscando título y duración..."
                  : durationLabel
                    ? `YouTube listo · duración detectada: ${durationLabel}`
                    : "Video de YouTube listo para agregar"}
              </span>
            )}
            {detectedKind === "direct" && (
              <span className="detected-pill">
                <CheckCircle size={16} weight="duotone" aria-hidden="true" />
                {detectingMeta
                  ? "Archivo de video detectado · leyendo duración..."
                  : durationLabel
                    ? `Video directo listo · duración: ${durationLabel}`
                    : "Archivo de video directo listo para agregar"}
              </span>
            )}
          </div>

          <div className="field-row">
            <div className="field-group">
              <label htmlFor="video-title-input">Nombre del video (opcional)</label>
              <input
                id="video-title-input"
                type="text"
                maxLength={80}
                placeholder="Ej. Cuento de la mariposa"
                value={title}
                onChange={(event) => setTitle(event.currentTarget.value)}
                disabled={disabled}
              />
            </div>

            <div className="field-group">
              <div className="field-label-row">
                <label htmlFor="video-category-select">Categoría</label>
                <button
                  type="button"
                  className="inline-link-btn"
                  onClick={() => setCreatingCategory((prev) => !prev)}
                  disabled={disabled}
                >
                  <Plus size={14} weight="bold" aria-hidden="true" />
                  {creatingCategory ? "Cerrar" : "Nueva"}
                </button>
              </div>
              <select
                id="video-category-select"
                value={category}
                onChange={(event) => setCategory(event.currentTarget.value)}
                disabled={disabled}
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.label}
                  </option>
                ))}
              </select>
              {creatingCategory && (
                <div className="inline-category-creator">
                  <input
                    type="text"
                    maxLength={32}
                    placeholder="Ej. Matemáticas, Educación..."
                    aria-label="Nombre de la nueva categoría"
                    value={newCategoryName}
                    onChange={(event) => setNewCategoryName(event.currentTarget.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter") {
                        event.preventDefault();
                        handleCreateCategory();
                      }
                    }}
                  />
                  <button
                    type="button"
                    className="btn-secondary btn-sm"
                    onClick={handleCreateCategory}
                  >
                    Crear
                  </button>
                </div>
              )}
            </div>
          </div>

          <details className="calm-disclosure">
            <summary className="calm-disclosure-summary">
              <span>Personalizar portada, serie o actividad al terminar (opcional)</span>
              <CaretDown size={16} weight="bold" aria-hidden="true" />
            </summary>
            <div className="calm-disclosure-body">
              <div className="field-row">
                <div className="field-group">
                  <label htmlFor="video-duration-input">Duración (automática u opcional)</label>
                  <input
                    id="video-duration-input"
                    type="text"
                    maxLength={32}
                    placeholder="Ej. 3:45"
                    value={durationLabel}
                    onChange={(event) => setDurationLabel(event.currentTarget.value)}
                    disabled={disabled}
                  />
                </div>

                <div className="field-group">
                  <label htmlFor="video-series-input">Serie (opcional)</label>
                  <input
                    id="video-series-input"
                    type="text"
                    maxLength={60}
                    placeholder="Ej. Pequeño Jardín"
                    value={seriesTitle}
                    onChange={(event) => setSeriesTitle(event.currentTarget.value)}
                    disabled={disabled}
                  />
                </div>
              </div>

              {seriesTitle.trim().length > 0 && (
                <div className="field-group">
                  <label htmlFor="video-episode-input">Número de capítulo (opcional)</label>
                  <input
                    id="video-episode-input"
                    type="number"
                    min={1}
                    max={99}
                    placeholder="Ej. 1"
                    value={episodeNumber}
                    onChange={(event) => setEpisodeNumber(event.currentTarget.value)}
                    disabled={disabled}
                  />
                </div>
              )}

              <div className="field-group">
                <label htmlFor="video-activity-input">Actividad al terminar</label>
                <div className="prompt-suggestions" aria-label="Elegir actividad rápida">
                  {QUICK_ACTIVITIES.map((idea) => (
                    <button
                      key={idea}
                      type="button"
                      className={`suggestion-chip${activityPrompt === idea ? " suggestion-chip--active" : ""}`}
                      onClick={() => setActivityPrompt(idea)}
                    >
                      {idea}
                    </button>
                  ))}
                </div>
                <input
                  id="video-activity-input"
                  type="text"
                  maxLength={160}
                  value={activityPrompt}
                  onChange={(event) => setActivityPrompt(event.currentTarget.value)}
                  disabled={disabled}
                />
              </div>

              <div className="field-group">
                <span className="field-label">Portada Montessori (tonos neutros y tranquilos)</span>
                <div className="cover-theme-grid" role="group" aria-label="Estilo de portada">
                  {COVER_THEME_OPTIONS.map((themeOption) => {
                    const active = coverTheme === themeOption.id;
                    return (
                      <button
                        key={themeOption.id}
                        type="button"
                        className={`cover-theme-option${active ? " cover-theme-option--active" : ""}`}
                        aria-pressed={active}
                        onClick={() => setCoverTheme(themeOption.id)}
                      >
                        <span className="cover-theme-thumb">
                          <VideoCover itemId={`thumb-${themeOption.id}`} theme={themeOption.id} />
                        </span>
                        <span className="cover-theme-name">{themeOption.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </details>

          <label className="checkbox-row checkbox-row--highlight">
            <input
              type="checkbox"
              checked={approveNow}
              onChange={(event) => setApproveNow(event.currentTarget.checked)}
              disabled={disabled}
            />
            <span>
              Aprobar de inmediato para <strong>{activeProfileLabel}</strong>
            </span>
          </label>

          <div className="form-actions">
            <button type="submit" className="btn-primary btn-lg" disabled={disabled}>
              <PlusCircle size={20} weight="duotone" aria-hidden="true" />
              Agregar video
            </button>
          </div>
        </form>

        <aside className="live-preview-column" aria-label="Vista previa de tarjeta">
          <div className="surface-card live-preview-card">
            <p className="live-preview-label">Así lo verá {activeProfileLabel}</p>
            <div className="live-preview-mock">
              <VideoCover itemId="preview-draft" theme={coverTheme} />
              <div className="live-preview-body">
                <div className="catalog-card-head">
                  <h4>
                    {title.trim() ||
                      (detectedKind === "youtube" ? "Video de YouTube" : "Tu nuevo video")}
                  </h4>
                  {durationLabel.trim() && (
                    <span className="duration-tag">
                      <Clock size={12} weight="duotone" aria-hidden="true" /> {durationLabel.trim()}
                    </span>
                  )}
                </div>
                <div className="activity-mini-card">
                  <PaintBrush size={18} weight="duotone" aria-hidden="true" />
                  <p>{activityPrompt.trim() || DEFAULT_ACTIVITY_PROMPT}</p>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
