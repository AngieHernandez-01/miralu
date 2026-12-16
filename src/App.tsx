import { useEffect, useReducer, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowSquareOut,
  Baby,
  CheckCircle,
  Compass,
  DeviceTablet,
  Eye,
  FilmStrip,
  House,
  LinkSimple,
  LockSimple,
  PaintBrush,
  PencilSimple,
  PlayCircle,
  PlusCircle,
  ShieldCheck,
  SignOut,
  Sparkle,
  UsersThree,
  X,
  XCircle,
} from "@phosphor-icons/react";
import type { ApprovalRepository } from "./approval-repository";
import {
  DEFAULT_ACTIVITY_PROMPT,
  parseVideoUrl,
  type AddVideoInput,
  type CatalogRepository,
  type CoverTheme,
} from "./catalog-repository";
import type { LibraryMode, LibrarySnapshot, SampleItem } from "./library-controller";
import { createLocalLibraryController } from "./library-controller";
import {
  createMathChallenge,
  verifyMathAnswer,
  type MathChallenge,
} from "./parental-gate";
import type { ProfileRepository } from "./profile-repository";
import { activityIsVisible, transitionPlayback } from "./playback-state";
import { ProfileAvatar, VideoCover } from "./VideoCover";

export type AdultSection = "home" | "videos" | "add" | "profiles";
type CatalogFilter = "all" | "approved" | "unapproved";

interface AppProps {
  repository: ApprovalRepository;
  profileRepository?: ProfileRepository;
  catalogRepository?: CatalogRepository;
  initialMode?: LibraryMode;
  initialAdultSection?: AdultSection;
}

interface ChildLibraryProps {
  profileId: string;
  profileLabel: string;
  items: readonly SampleItem[];
  readError?: string | null;
  onRequestExternalUrl?: (url: string) => void;
}

const COVER_THEMES: readonly { id: CoverTheme; label: string }[] = [
  { id: "nature", label: "Naturaleza" },
  { id: "shapes", label: "Formas" },
  { id: "sky", label: "Cielo" },
  { id: "story", label: "Cuento" },
];

const QUICK_ACTIVITIES: readonly string[] = [
  DEFAULT_ACTIVITY_PROMPT,
  "Dibuja el personaje o animal que más te gustó del video.",
  "Busca en casa dos objetos que tengan el mismo color que viste.",
];

function ParentalMathModal({
  title,
  description,
  confirmLabel,
  onCancel,
  onSuccess,
}: {
  title: string;
  description: string;
  confirmLabel: string;
  onCancel(): void;
  onSuccess(): void;
}) {
  const [challenge, setChallenge] = useState<MathChallenge>(() => createMathChallenge());
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState<string | null>(null);

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onCancel();
      }}
    >
      <div
        className="exit-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="parental-gate-title"
      >
        <div className="exit-modal-badge" aria-hidden="true">
          <LockSimple size={28} weight="duotone" />
        </div>
        <h2 id="parental-gate-title">{title}</h2>
        <p>{description}</p>
        <div className="math-challenge-box" aria-live="polite">
          <span className="math-challenge-label">Verificación para adultos</span>
          <strong className="math-challenge-question">{challenge.question}</strong>
        </div>
        <form
          className="math-challenge-form"
          onSubmit={(event) => {
            event.preventDefault();
            if (verifyMathAnswer(challenge, answer)) {
              onSuccess();
            } else {
              setError("Respuesta incorrecta. Intenta con esta nueva operación.");
              setChallenge(createMathChallenge());
              setAnswer("");
            }
          }}
        >
          <label htmlFor="parental-math-input" className="sr-only">
            Escribe el resultado numérico
          </label>
          <input
            id="parental-math-input"
            type="text"
            inputMode="numeric"
            autoComplete="off"
            placeholder="Escribe el resultado"
            value={answer}
            onChange={(event) => {
              setAnswer(event.currentTarget.value);
              if (error) setError(null);
            }}
          />
          {error && (
            <p className="math-error" role="alert">
              {error}
            </p>
          )}
          <div className="exit-modal-actions">
            <button type="button" className="btn-secondary" onClick={onCancel}>
              Seguir en modo niño
            </button>
            <button type="submit" className="btn-primary">
              {confirmLabel}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function LocalVideoPlayer({
  item,
  context,
  onRequestExternalUrl,
}: {
  item: SampleItem;
  context: "adult" | "child";
  onRequestExternalUrl?: (url: string) => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playbackStatus, dispatch] = useReducer(transitionPlayback, "ready");
  const [youtubeFinished, setYoutubeFinished] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    return () => video?.pause();
  }, []);

  if (item.sourceKind === "youtube") {
    return (
      <div className={`local-player local-player--${context}`}>
        <div className="video-frame video-frame--embed">
          <iframe
            className="youtube-embed"
            src={item.videoUrl}
            title={`${context === "adult" ? "Vista previa adulta" : "Video infantil"}: ${item.title}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
        {context === "child" && (
          <div className="youtube-child-controls">
            {!youtubeFinished && (
              <button
                type="button"
                className="btn-primary btn-lg"
                onClick={() => setYoutubeFinished(true)}
              >
                <CheckCircle size={20} weight="duotone" aria-hidden="true" />
                ¡Ya terminé de verlo!
              </button>
            )}
            {item.externalUrl && onRequestExternalUrl && (
              <button
                type="button"
                className="btn-secondary"
                onClick={() => onRequestExternalUrl(item.externalUrl!)}
              >
                <ArrowSquareOut size={18} weight="duotone" aria-hidden="true" />
                Abrir en YouTube (adultos)
              </button>
            )}
          </div>
        )}
        {context === "child" && youtubeFinished && (
          <div className="activity-celebration" role="status" aria-live="polite">
            <div className="activity-celebration-icon" aria-hidden="true">
              <PaintBrush size={28} weight="duotone" />
            </div>
            <div>
              <p className="activity-celebration-kicker">¡Hora de crear sin pantalla!</p>
              <p className="activity-celebration-text">
                <strong>Actividad sin pantalla:</strong> {item.activityPrompt}
              </p>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`local-player local-player--${context}`}>
      <div className="video-frame">
        <video
          ref={videoRef}
          className="local-video"
          src={item.videoUrl}
          controls
          playsInline
          preload="metadata"
          aria-label={`${context === "adult" ? "Vista previa adulta" : "Video infantil"}: ${item.title}`}
          onPlay={() => dispatch("play")}
          onEnded={() => dispatch("ended")}
          onError={() => dispatch("error")}
        />
      </div>
      {playbackStatus === "error" && (
        <p className="feedback feedback--error" role="alert">
          {context === "adult"
            ? "No se pudo cargar esta vista previa local."
            : "No se pudo reproducir este video. La actividad no se marca como completada."}
        </p>
      )}
      {context === "child" && activityIsVisible(playbackStatus) && (
        <div className="activity-celebration" role="status" aria-live="polite">
          <div className="activity-celebration-icon" aria-hidden="true">
            <PaintBrush size={28} weight="duotone" />
          </div>
          <div>
            <p className="activity-celebration-kicker">¡Hora de crear sin pantalla!</p>
            <p className="activity-celebration-text">
              <strong>Actividad sin pantalla:</strong> {item.activityPrompt}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export function ChildLibrary({
  profileId,
  profileLabel,
  items,
  readError = null,
  onRequestExternalUrl,
}: ChildLibraryProps) {
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const libraryHeading = useRef<HTMLHeadingElement>(null);
  const playerHeading = useRef<HTMLHeadingElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const restoreFocus = useRef(false);
  const playableItems = items.filter((item) => item.videoUrl);
  const activeItem = readError
    ? undefined
    : playableItems.find((item) => item.id === selectedItemId);

  useEffect(() => {
    if (selectedItemId && !activeItem) {
      setSelectedItemId(null);
      opener.current = null;
      libraryHeading.current?.focus({ preventScroll: true });
      return;
    }
    if (activeItem) {
      playerHeading.current?.focus({ preventScroll: true });
      return;
    }
    if (restoreFocus.current) {
      if (opener.current?.isConnected) opener.current.focus({ preventScroll: true });
      else libraryHeading.current?.focus({ preventScroll: true });
      opener.current = null;
      restoreFocus.current = false;
    }
  }, [activeItem?.id, selectedItemId]);

  return (
    <section className="child-library" aria-labelledby="child-library-title">
      {!activeItem && (
        <div className="child-hero">
          <h2 id="child-library-title" ref={libraryHeading} tabIndex={-1}>
            Biblioteca aprobada de {profileLabel}
          </h2>
          <p className="child-subtitle">
            Elige una portada para comenzar.
          </p>
        </div>
      )}
      {readError ? (
        <p className="feedback feedback--error" role="alert">{readError}</p>
      ) : (
        <>
          {playableItems.length === 0 ? (
            <div className="empty-state-card">
              <div className="empty-state-art" aria-hidden="true">
                <Sparkle size={36} weight="duotone" />
              </div>
              <p className="empty-state">No hay videos aprobados para este perfil.</p>
              <p className="empty-state-hint">
                Pide a un adulto que elija tus videos favoritos desde el catálogo familiar.
              </p>
            </div>
          ) : (
            <ul className="child-shelf child-card-list" hidden={Boolean(activeItem)}>
              {playableItems.map((item) => (
                <li className="child-card-item" key={item.id}>
                  <button
                    type="button"
                    className="child-video-card"
                    aria-label={`Ver video: ${item.title}`}
                    onClick={(event) => {
                      opener.current = event.currentTarget;
                      setSelectedItemId(item.id);
                    }}
                  >
                    <div className="child-card-cover-wrap">
                      <VideoCover itemId={item.id} theme={item.coverTheme} />
                    </div>
                    <span className="child-card-body">
                      <span className="child-card-title">{item.title}</span>
                      <span className="child-play-pill">
                        <PlayCircle size={24} weight="fill" aria-hidden="true" />
                        Ver video
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
          {activeItem && (
            <div className="child-player-view">
              <div className="child-player-header">
                <button
                  type="button"
                  className="back-to-library"
                  onClick={() => {
                    restoreFocus.current = true;
                    setSelectedItemId(null);
                  }}
                >
                  <ArrowLeft size={22} weight="bold" aria-hidden="true" />
                  Volver a los videos
                </button>
                <h3 ref={playerHeading} tabIndex={-1}>{activeItem.title}</h3>
              </div>
              <LocalVideoPlayer
                key={`${profileId}:${activeItem.id}`}
                item={activeItem}
                context="child"
                onRequestExternalUrl={onRequestExternalUrl}
              />
            </div>
          )}
        </>
      )}
    </section>
  );
}

function AddVideoWorkspace({
  activeProfileLabel,
  disabled,
  onAddVideo,
}: {
  activeProfileLabel: string;
  disabled: boolean;
  onAddVideo(input: AddVideoInput, approveNow: boolean): boolean;
}) {
  const [videoUrl, setVideoUrl] = useState("");
  const [title, setTitle] = useState("");
  const [activityPrompt, setActivityPrompt] = useState(DEFAULT_ACTIVITY_PROMPT);
  const [coverTheme, setCoverTheme] = useState<CoverTheme>("nature");
  const [approveNow, setApproveNow] = useState(true);

  let detectedKind: "youtube" | "direct" | null = null;
  if (videoUrl.trim()) {
    try {
      detectedKind = parseVideoUrl(videoUrl).sourceKind;
    } catch {
      detectedKind = null;
    }
  }

  return (
    <section className="adult-section" aria-labelledby="add-video-title">
      <div className="section-header">
        <div>
          <p className="section-kicker">Rápido y sencillo</p>
          <h2 id="add-video-title">Agregar video</h2>
          <p className="section-subtitle">
            Pega un enlace de YouTube o un video directo (.mp4 / .webm) y listo.
          </p>
        </div>
      </div>

      <div className="add-video-grid">
        <form
          className="surface-card add-video-form"
          onSubmit={(event) => {
            event.preventDefault();
            const ok = onAddVideo(
              {
                videoUrl,
                title,
                activityPrompt,
                coverTheme,
              },
              approveNow,
            );
            if (ok) {
              setVideoUrl("");
              setTitle("");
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
              onChange={(event) => setVideoUrl(event.currentTarget.value)}
              disabled={disabled}
            />
            {detectedKind === "youtube" && (
              <span className="detected-pill">
                <CheckCircle size={16} weight="duotone" aria-hidden="true" />
                Video de YouTube listo para agregar
              </span>
            )}
            {detectedKind === "direct" && (
              <span className="detected-pill">
                <CheckCircle size={16} weight="duotone" aria-hidden="true" />
                Archivo de video directo listo para agregar
              </span>
            )}
          </div>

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
            <span className="field-label">Portada</span>
            <div className="theme-picker" role="group" aria-label="Estilo de portada">
              {COVER_THEMES.map((themeOption) => (
                <button
                  key={themeOption.id}
                  type="button"
                  className={`theme-pill${coverTheme === themeOption.id ? " theme-pill--active" : ""}`}
                  aria-pressed={coverTheme === themeOption.id}
                  onClick={() => setCoverTheme(themeOption.id)}
                >
                  {themeOption.label}
                </button>
              ))}
            </div>
          </div>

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
                <h4>{title.trim() || (detectedKind === "youtube" ? "Video de YouTube" : "Tu nuevo video")}</h4>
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

function AdultHomeWorkspace({
  state,
  onSelectProfile,
  onOpenChildMode,
  onNavigate,
}: {
  state: LibrarySnapshot;
  onSelectProfile(profileId: string): void;
  onOpenChildMode(profileId: string): void;
  onNavigate(section: AdultSection): void;
}) {
  return (
    <section className="adult-section" aria-labelledby="adult-home-title">
      <div className="home-hero-card">
        <div className="home-hero-copy">
          <span className="eyebrow-pill">
            <Sparkle size={16} weight="duotone" aria-hidden="true" />
            Biblioteca familiar sin ruido
          </span>
          <h2 id="adult-home-title">Tú eliges los videos, ellos disfrutan en calma</h2>
          <p>
            Elige videos del catálogo o pega tus enlaces favoritos, apruébalos para cada niño y abre el modo infantil protegido con verificación para adultos.
          </p>
          <div className="home-hero-actions">
            <button type="button" className="btn-primary btn-lg" onClick={() => onNavigate("videos")}>
              <FilmStrip size={20} weight="duotone" aria-hidden="true" />
              Explorar catálogo
            </button>
            <button type="button" className="btn-secondary btn-lg" onClick={() => onNavigate("add")}>
              <LinkSimple size={20} weight="duotone" aria-hidden="true" />
              Agregar video
            </button>
          </div>
        </div>
        <div className="home-hero-art" aria-hidden="true">
          <VideoCover itemId="home-hero" theme="nature" />
        </div>
      </div>

      <div className="home-block">
        <div className="home-block-header">
          <h3>Tus perfiles infantiles</h3>
          <button type="button" className="text-link-btn" onClick={() => onNavigate("profiles")}>
            Administrar perfiles
          </button>
        </div>
        <ul className="family-cards-grid">
          {state.profiles.map((profile, index) => {
            const count = state.approvedCountByProfile[profile.id] ?? 0;
            const isSelected = profile.id === state.selectedProfile.id;
            return (
              <li
                key={profile.id}
                className={`surface-card family-profile-card${isSelected ? " family-profile-card--active" : ""}`}
              >
                <div className="family-profile-top">
                  <ProfileAvatar label={profile.label} index={index} size="lg" />
                  <div>
                    <h4>{profile.label}</h4>
                    <p className="family-profile-count">
                      {count} {count === 1 ? "video aprobado" : "videos aprobados"}
                    </p>
                  </div>
                </div>
                <div className="family-profile-actions">
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => {
                      onSelectProfile(profile.id);
                      onNavigate("videos");
                    }}
                  >
                    <FilmStrip size={18} weight="duotone" aria-hidden="true" />
                    Elegir videos
                  </button>
                  <button
                    type="button"
                    className="btn-warm"
                    onClick={() => onOpenChildMode(profile.id)}
                  >
                    <Baby size={18} weight="duotone" aria-hidden="true" />
                    Abrir modo niño
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="how-it-works-strip" aria-label="Cómo funciona Miralú">
        <div className="how-step">
          <span className="step-badge">1</span>
          <div>
            <strong>Explora o pega un link</strong>
            <p>Usa el catálogo o agrega un video de YouTube en segundos.</p>
          </div>
        </div>
        <div className="how-step">
          <span className="step-badge">2</span>
          <div>
            <strong>Aprueba por niño</strong>
            <p>Cada perfil tiene su propia biblioteca y actividad sin pantalla.</p>
          </div>
        </div>
        <div className="how-step">
          <span className="step-badge">3</span>
          <div>
            <strong>Modo niño protegido</strong>
            <p>Salir del modo niño o abrir enlaces externos pide verificación matemática.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function AdultLibrary({
  state,
  section,
  onChangeSection,
  onSelectProfile,
  onCreateProfile,
  onRenameProfile,
  onAddVideo,
  onApprove,
  onRemove,
  onOpenChildMode,
}: {
  state: LibrarySnapshot;
  section: AdultSection;
  onChangeSection(section: AdultSection): void;
  onSelectProfile(profileId: string): void;
  onCreateProfile(displayName: string): boolean;
  onRenameProfile(profileId: string, displayName: string): boolean;
  onAddVideo(input: AddVideoInput, approveNow: boolean): boolean;
  onApprove(itemId: string): void;
  onRemove(itemId: string): void;
  onOpenChildMode(profileId: string): void;
}) {
  const [preview, setPreview] = useState<{ profileId: string; itemId: string } | null>(null);
  const [filter, setFilter] = useState<CatalogFilter>("all");
  const [newProfileName, setNewProfileName] = useState("");
  const [editingProfileId, setEditingProfileId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState("");

  const approvedIds = new Set(state.approvedItems.map((item) => item.id));
  const activePreview =
    preview?.profileId === state.selectedProfile.id
      ? state.catalog.find((item) => item.id === preview.itemId && item.videoUrl)
      : undefined;

  useEffect(() => {
    if (preview && preview.profileId !== state.selectedProfile.id) setPreview(null);
  }, [preview, state.selectedProfile.id]);

  if (section === "home") {
    return (
      <AdultHomeWorkspace
        state={state}
        onSelectProfile={onSelectProfile}
        onOpenChildMode={onOpenChildMode}
        onNavigate={onChangeSection}
      />
    );
  }

  if (section === "add") {
    return (
      <AddVideoWorkspace
        activeProfileLabel={state.selectedProfile.label}
        disabled={state.readError !== null}
        onAddVideo={(input, approveNow) => {
          const ok = onAddVideo(input, approveNow);
          if (ok) onChangeSection("videos");
          return ok;
        }}
      />
    );
  }

  if (section === "profiles") {
    return (
      <section className="adult-section" aria-labelledby="adult-profiles-title">
        <div className="section-header">
          <div>
            <p className="section-kicker">Familia</p>
            <h2 id="adult-profiles-title">Perfiles infantiles</h2>
            <p className="section-subtitle">
              Crea y renombra los perfiles de tus niños para organizar su biblioteca por separado.
            </p>
          </div>
        </div>

        <div className="profiles-workspace">
          <form
            className="surface-card profile-create-card"
            onSubmit={(event) => {
              event.preventDefault();
              if (onCreateProfile(newProfileName.trim())) {
                setNewProfileName("");
              }
            }}
          >
            <h3>Nuevo perfil infantil</h3>
            <p className="field-hint">
              Usa un apodo o nombre corto (1 a 40 caracteres, sin datos personales innecesarios).
            </p>
            <div className="profile-create-row">
              <label htmlFor="new-profile-name" className="sr-only">Nombre del nuevo perfil</label>
              <input
                id="new-profile-name"
                type="text"
                maxLength={40}
                placeholder="Ej. Sofía o Lucas"
                value={newProfileName}
                onChange={(event) => setNewProfileName(event.currentTarget.value)}
                disabled={state.readError !== null}
              />
              <button
                type="submit"
                className="btn-primary"
                disabled={state.readError !== null}
              >
                <PlusCircle size={19} weight="duotone" aria-hidden="true" />
                Crear perfil
              </button>
            </div>
          </form>

          <ul className="profile-list">
            {state.profiles.map((profile, index) => {
              const isSelected = profile.id === state.selectedProfile.id;
              const isEditing = editingProfileId === profile.id;
              const count = state.approvedCountByProfile[profile.id] ?? 0;
              return (
                <li
                  key={profile.id}
                  className={`surface-card profile-row${isSelected ? " profile-row--active" : ""}`}
                >
                  <div className="profile-row-info">
                    <ProfileAvatar label={profile.label} index={index} size="md" />
                    {isEditing ? (
                      <form
                        className="profile-rename-form"
                        onSubmit={(event) => {
                          event.preventDefault();
                          if (onRenameProfile(profile.id, editingName.trim())) {
                            setEditingProfileId(null);
                            setEditingName("");
                          }
                        }}
                      >
                        <label htmlFor={`rename-${profile.id}`} className="sr-only">
                          Nuevo nombre para {profile.label}
                        </label>
                        <input
                          id={`rename-${profile.id}`}
                          type="text"
                          maxLength={40}
                          value={editingName}
                          onChange={(event) => setEditingName(event.currentTarget.value)}
                        />
                        <button type="submit" className="btn-primary">Guardar</button>
                        <button
                          type="button"
                          className="btn-secondary"
                          onClick={() => {
                            setEditingProfileId(null);
                            setEditingName("");
                          }}
                        >
                          Cancelar
                        </button>
                      </form>
                    ) : (
                      <div>
                        <p className="profile-row-name">{profile.label}</p>
                        <div className="profile-row-meta">
                          <span>
                            {count} {count === 1 ? "video aprobado" : "videos aprobados"}
                          </span>
                          {isSelected && <span className="profile-active-tag">Perfil activo</span>}
                        </div>
                      </div>
                    )}
                  </div>
                  {!isEditing && (
                    <div className="profile-row-actions">
                      <button
                        type="button"
                        className="btn-secondary"
                        disabled={state.readError !== null}
                        aria-label={`Renombrar ${profile.label}`}
                        onClick={() => {
                          setEditingProfileId(profile.id);
                          setEditingName(profile.label);
                        }}
                      >
                        <PencilSimple size={18} weight="duotone" aria-hidden="true" />
                        Renombrar
                      </button>
                      <button
                        type="button"
                        className="btn-secondary"
                        onClick={() => {
                          onSelectProfile(profile.id);
                          onChangeSection("videos");
                        }}
                      >
                        <FilmStrip size={18} weight="duotone" aria-hidden="true" />
                        Ver catálogo
                      </button>
                      <button
                        type="button"
                        className="btn-warm"
                        onClick={() => onOpenChildMode(profile.id)}
                      >
                        <Baby size={18} weight="duotone" aria-hidden="true" />
                        Modo niño
                      </button>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="surface-card pairing-roadmap-card">
            <div className="pairing-roadmap-icon" aria-hidden="true">
              <DeviceTablet size={28} weight="duotone" />
            </div>
            <div>
              <h3>Vincular tablet o celular del niño (próximamente)</h3>
              <p>
                Cuando conectemos las cuentas en Supabase, aquí podrás generar un código único para vincular cada dispositivo a un solo perfil y revocarlo en un clic.
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const filteredCatalog = state.catalog.filter((item) => {
    if (filter === "approved") return approvedIds.has(item.id);
    if (filter === "unapproved") return !approvedIds.has(item.id);
    return true;
  });

  return (
    <section className="adult-section" aria-labelledby="adult-library-title">
      <div className="section-header">
        <div>
          <p className="section-kicker">Curaduría</p>
          <h2 id="adult-library-title">Catálogo familiar</h2>
          <p className="section-subtitle">
            Elige qué videos puede ver cada niño y revisa su vista previa antes de aprobar.
          </p>
        </div>
        <div className="section-header-actions">
          <button
            type="button"
            className="btn-secondary"
            onClick={() => onChangeSection("add")}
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
                <ProfileAvatar label={profile.label} index={index} size="sm" />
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

      <div className="filter-bar" role="group" aria-label="Filtrar catálogo">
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

      {filteredCatalog.length === 0 ? (
        <div className="empty-state-card">
          <p className="empty-state">No hay videos en esta vista.</p>
          <button type="button" className="btn-secondary" onClick={() => setFilter("all")}>
            Ver todo el catálogo
          </button>
        </div>
      ) : (
        <ul className="catalog-grid">
          {filteredCatalog.map((item) => {
            const approved = approvedIds.has(item.id);
            const previewOpen = activePreview?.id === item.id;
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
                  <VideoCover itemId={item.id} theme={item.coverTheme} />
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
                  <div className="catalog-card-head">
                    <h3>{item.title}</h3>
                    {item.durationLabel && (
                      <span className="duration-tag">{item.durationLabel}</span>
                    )}
                  </div>
                  <p className="catalog-meta">
                    {item.creator ?? "Miralú"}
                  </p>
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
                <p className="catalog-meta">
                  {activePreview.creator ?? "Miralú"}
                </p>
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

            <LocalVideoPlayer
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

export function App({
  repository,
  profileRepository,
  catalogRepository,
  initialMode = "adult",
  initialAdultSection = "videos",
}: AppProps) {
  const [controller] = useState(() =>
    createLocalLibraryController(
      repository,
      initialMode,
      profileRepository,
      catalogRepository,
    ),
  );
  const [adultSection, setAdultSection] = useState<AdultSection>(initialAdultSection);
  const [gateAction, setGateAction] = useState<
    | { kind: "exit-child" }
    | { kind: "external-url"; url: string }
    | null
  >(null);
  const [, setRevision] = useState(0);
  const state = controller.snapshot();
  const refresh = () => setRevision((revision) => revision + 1);

  const selectedProfileIndex = Math.max(
    0,
    state.profiles.findIndex((p) => p.id === state.selectedProfile.id),
  );

  if (state.mode === "child") {
    return (
      <div className="child-stage">
        <header className="child-topbar">
          <div className="child-greeting">
            <ProfileAvatar
              label={state.selectedProfile.label}
              index={selectedProfileIndex}
              size="md"
            />
            <div>
              <p className="child-brand-pill">Miralú</p>
              <h1 id="app-title" className="child-hello">
                Hola, {state.selectedProfile.label}
              </h1>
            </div>
          </div>
          <button
            type="button"
            className="child-exit-btn"
            aria-label="Salir del modo niño"
            onClick={() => setGateAction({ kind: "exit-child" })}
          >
            <SignOut size={18} weight="duotone" aria-hidden="true" />
            Salir
          </button>
        </header>

        <main className="child-main" aria-labelledby="app-title">
          <ChildLibrary
            key={state.selectedProfile.id}
            profileId={state.selectedProfile.id}
            profileLabel={state.selectedProfile.label}
            items={state.approvedItems}
            readError={state.readError}
            onRequestExternalUrl={(url) => setGateAction({ kind: "external-url", url })}
          />
        </main>

        {gateAction && (
          <ParentalMathModal
            title={
              gateAction.kind === "exit-child"
                ? "Estás saliendo del modo niño"
                : "Estás saliendo hacia YouTube"
            }
            description={
              gateAction.kind === "exit-child"
                ? "Para volver al panel familiar, confirma que eres un adulto."
                : "Abrir este enlace te llevará fuera del modo niño. Confirma que eres un adulto para continuar."
            }
            confirmLabel={
              gateAction.kind === "exit-child" ? "Ir al panel familiar" : "Abrir YouTube"
            }
            onCancel={() => setGateAction(null)}
            onSuccess={() => {
              if (gateAction.kind === "exit-child") {
                setGateAction(null);
                controller.setMode("adult");
                refresh();
              } else {
                const targetUrl = gateAction.url;
                setGateAction(null);
                window.open(targetUrl, "_blank", "noopener,noreferrer");
              }
            }}
          />
        )}
      </div>
    );
  }

  const navItems: readonly {
    id: AdultSection;
    label: string;
    shortLabel: string;
    icon: typeof House;
  }[] = [
    { id: "home", label: "Inicio", shortLabel: "Inicio", icon: House },
    { id: "videos", label: "Catálogo", shortLabel: "Catálogo", icon: Compass },
    { id: "add", label: "Agregar video", shortLabel: "Agregar", icon: PlusCircle },
    { id: "profiles", label: "Perfiles", shortLabel: "Perfiles", icon: UsersThree },
  ];

  return (
    <div className="adult-shell">
      <aside className="adult-sidebar" aria-label="Navegación principal">
        <div className="sidebar-brand">
          <span className="brand-mark" aria-hidden="true">M</span>
          <div>
            <h1 id="app-title" className="brand-name">Miralú</h1>
            <p className="brand-tagline">Espacio adulto</p>
          </div>
        </div>

        <nav className="sidebar-nav" aria-label="Secciones de espacio adulto">
          {navItems.map((nav) => {
            const Icon = nav.icon;
            const active = adultSection === nav.id;
            return (
              <button
                key={nav.id}
                type="button"
                className={`sidebar-link${active ? " sidebar-link--active" : ""}`}
                aria-current={active ? "page" : undefined}
                onClick={() => setAdultSection(nav.id)}
              >
                <Icon size={20} weight="duotone" aria-hidden="true" />
                <span>{nav.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <button
            type="button"
            className="sidebar-child-launch"
            onClick={() => {
              controller.setMode("child");
              refresh();
            }}
          >
            <Baby size={20} weight="duotone" aria-hidden="true" />
            <span>Abrir modo niño</span>
          </button>
          <p className="sidebar-local-note">
            <ShieldCheck size={15} weight="duotone" aria-hidden="true" />
            Guardado en este dispositivo
          </p>
        </div>
      </aside>

      <div className="adult-workspace">
        <header className="mobile-topbar">
          <div className="sidebar-brand">
            <span className="brand-mark" aria-hidden="true">M</span>
            <span className="brand-name">Miralú</span>
          </div>
          <button
            type="button"
            className="btn-warm btn-sm"
            onClick={() => {
              controller.setMode("child");
              refresh();
            }}
          >
            <Baby size={18} weight="duotone" aria-hidden="true" />
            Modo niño
          </button>
        </header>

        <main className="app-content" aria-labelledby="app-title">
          {state.readError && (
            <p className="feedback feedback--error" role="alert">{state.readError}</p>
          )}
          {state.feedback && (
            <p
              className={`feedback feedback--${state.feedback.kind}`}
              role={state.feedback.kind === "error" ? "alert" : "status"}
            >
              {state.feedback.message}
            </p>
          )}
          <AdultLibrary
            state={state}
            section={adultSection}
            onChangeSection={setAdultSection}
            onSelectProfile={(profileId) => {
              controller.selectProfile(profileId);
              refresh();
            }}
            onCreateProfile={(displayName) => {
              const ok = controller.createProfile(displayName);
              refresh();
              return ok;
            }}
            onRenameProfile={(profileId, displayName) => {
              const ok = controller.renameProfile(profileId, displayName);
              refresh();
              return ok;
            }}
            onAddVideo={(input, approveNow) => {
              const ok = controller.addVideo(input, approveNow);
              refresh();
              return ok;
            }}
            onApprove={(itemId) => {
              controller.approve(itemId);
              refresh();
            }}
            onRemove={(itemId) => {
              controller.remove(itemId);
              refresh();
            }}
            onOpenChildMode={(profileId) => {
              controller.selectProfile(profileId);
              controller.setMode("child");
              refresh();
            }}
          />
        </main>
      </div>

      <nav className="mobile-bottom-nav" aria-label="Navegación móvil">
        {navItems.map((nav) => {
          const Icon = nav.icon;
          const active = adultSection === nav.id;
          return (
            <button
              key={nav.id}
              type="button"
              className={`mobile-nav-btn${active ? " mobile-nav-btn--active" : ""}`}
              aria-current={active ? "page" : undefined}
              onClick={() => setAdultSection(nav.id)}
            >
              <Icon size={22} weight="duotone" aria-hidden="true" />
              <span>{nav.shortLabel}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
