import { useEffect, useReducer, useRef, useState } from "react";
import {
  ArrowLeft,
  Baby,
  CheckCircle,
  Eye,
  EyeSlash,
  FilmStrip,
  PaintBrush,
  PencilSimple,
  PlayCircle,
  PlusCircle,
  ShieldCheck,
  UserCircle,
  UsersThree,
  XCircle,
} from "@phosphor-icons/react";
import type { ApprovalRepository } from "./approval-repository";
import type { LibraryMode, LibrarySnapshot, SampleItem } from "./library-controller";
import { createLocalLibraryController } from "./library-controller";
import type { ProfileRepository } from "./profile-repository";
import { activityIsVisible, transitionPlayback } from "./playback-state";
import { VideoCover } from "./VideoCover";

export type AdultSection = "videos" | "profiles";

interface AppProps {
  repository: ApprovalRepository;
  profileRepository?: ProfileRepository;
  initialMode?: LibraryMode;
  initialAdultSection?: AdultSection;
}

interface ChildLibraryProps {
  profileId: string;
  profileLabel: string;
  items: readonly SampleItem[];
  readError?: string | null;
}

function LocalVideoPlayer({ item, context }: { item: SampleItem; context: "adult" | "child" }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playbackStatus, dispatch] = useReducer(transitionPlayback, "ready");

  useEffect(() => {
    const video = videoRef.current;
    return () => video?.pause();
  }, []);

  return (
    <div className="local-player">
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
      {playbackStatus === "error" && (
        <p className="feedback" role="alert">
          {context === "adult"
            ? "No se pudo cargar esta vista previa local."
            : "No se pudo reproducir este video. La actividad no se marca como completada."}
        </p>
      )}
      {context === "child" && activityIsVisible(playbackStatus) && (
        <div className="activity-prompt" role="status" aria-live="polite">
          <PaintBrush size={22} weight="duotone" aria-hidden="true" className="activity-icon" />
          <p>
            <strong>Actividad sin pantalla:</strong> {item.activityPrompt}
          </p>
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
      <div className="child-hero">
        <span className="child-badge">
          <Baby size={18} weight="duotone" aria-hidden="true" />
          {profileLabel}
        </span>
        <h2 id="child-library-title" ref={libraryHeading} tabIndex={-1}>
          Biblioteca aprobada de {profileLabel}
        </h2>
      </div>
      {readError ? (
        <p className="feedback" role="alert">{readError}</p>
      ) : (
        <>
          {playableItems.length === 0 ? (
            <div className="empty-state-card">
              <p className="empty-state">No hay videos aprobados para este perfil.</p>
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
                    <VideoCover itemId={item.id} />
                    <span className="child-card-body">
                      <span className="child-card-title">{item.title}</span>
                      <span className="child-play-pill">
                        <PlayCircle size={22} weight="fill" aria-hidden="true" />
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
                  <ArrowLeft size={20} weight="bold" aria-hidden="true" />
                  Volver a los videos
                </button>
                <h3 ref={playerHeading} tabIndex={-1}>{activeItem.title}</h3>
              </div>
              <LocalVideoPlayer key={`${profileId}:${activeItem.id}`} item={activeItem} context="child" />
            </div>
          )}
        </>
      )}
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
  onApprove,
  onRemove,
}: {
  state: LibrarySnapshot;
  section: AdultSection;
  onChangeSection(section: AdultSection): void;
  onSelectProfile(profileId: string): void;
  onCreateProfile(displayName: string): boolean;
  onRenameProfile(profileId: string, displayName: string): boolean;
  onApprove(itemId: string): void;
  onRemove(itemId: string): void;
}) {
  const [preview, setPreview] = useState<{ profileId: string; itemId: string } | null>(null);
  const [newProfileName, setNewProfileName] = useState("");
  const [editingProfileId, setEditingProfileId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState("");
  const approvedIds = new Set(state.approvedItems.map((item) => item.id));
  const activePreview = preview?.profileId === state.selectedProfile.id
    ? state.catalog.find((item) => item.id === preview.itemId && item.videoUrl)
    : undefined;

  useEffect(() => {
    if (preview && preview.profileId !== state.selectedProfile.id) setPreview(null);
  }, [preview, state.selectedProfile.id]);

  return (
    <section className="adult-library" aria-labelledby="adult-library-title">
      <div className="adult-hero">
        <div>
          <h2 id="adult-library-title">
            {section === "videos" ? "Biblioteca familiar" : "Perfiles infantiles"}
          </h2>
          <p className="section-subtitle">
            {section === "videos"
              ? "Elige qué videos puede ver cada perfil y revisa su actividad sin pantalla antes de aprobar."
              : "Crea y renombra los perfiles de tus niños para organizar su biblioteca por separado."}
          </p>
        </div>
        <div className="section-tabs" role="tablist" aria-label="Secciones de espacio adulto">
          <button
            type="button"
            role="tab"
            aria-selected={section === "videos"}
            className={`section-tab${section === "videos" ? " section-tab--active" : ""}`}
            onClick={() => onChangeSection("videos")}
          >
            <FilmStrip size={18} weight="duotone" aria-hidden="true" />
            Videos
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={section === "profiles"}
            className={`section-tab${section === "profiles" ? " section-tab--active" : ""}`}
            onClick={() => onChangeSection("profiles")}
          >
            <UsersThree size={18} weight="duotone" aria-hidden="true" />
            Perfiles
          </button>
        </div>
      </div>

      {section === "videos" ? (
        <>
          <div className="profile-bar" role="region" aria-label="Perfiles infantiles">
            <div className="profile-tabs" role="group" aria-label="Seleccionar perfil">
              {state.profiles.map((profile) => {
                const active = profile.id === state.selectedProfile.id;
                return (
                  <button
                    key={profile.id}
                    type="button"
                    className={`profile-chip${active ? " profile-chip--active" : ""}`}
                    aria-pressed={active}
                    onClick={() => onSelectProfile(profile.id)}
                  >
                    <UserCircle size={22} weight="duotone" aria-hidden="true" />
                    {profile.label}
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

          <ul className="catalog-grid">
            {state.catalog.map((item) => {
              const approved = approvedIds.has(item.id);
              const previewOpen = activePreview?.id === item.id;
              const approvalLabel = approved ? "Quitar aprobación" : "Aprobar";
              const approvalAriaLabel = approved
                ? `Quitar aprobación de ${item.title} para ${state.selectedProfile.label}`
                : `Aprobar ${item.title} para ${state.selectedProfile.label}`;
              const previewAction = previewOpen ? "Cerrar vista previa" : "Ver vista previa";
              const previewId = `adult-preview-${item.id}`;
              return (
                <li className={`catalog-card${approved ? " catalog-card--approved" : ""}`} key={item.id}>
                  <div className="catalog-card-media">
                    <VideoCover itemId={item.id} />
                    <span
                      className={`approval-status${approved ? " approval-status--approved" : ""}`}
                      role="status"
                    >
                      {state.readError
                        ? "Estado de aprobación no disponible"
                        : `${approved ? "Aprobado" : "No aprobado"} para ${state.selectedProfile.label}`}
                    </span>
                  </div>
                  <div className="catalog-card-content">
                    <h3>{item.title}</h3>
                    <div className="card-actions">
                      <button
                        type="button"
                        className={approved ? "btn-secondary" : "btn-primary"}
                        disabled={state.readError !== null}
                        aria-label={approvalAriaLabel}
                        onClick={() => approved ? onRemove(item.id) : onApprove(item.id)}
                      >
                        {approved
                          ? <XCircle size={18} weight="duotone" aria-hidden="true" />
                          : <CheckCircle size={18} weight="duotone" aria-hidden="true" />}
                        {approvalLabel}
                      </button>
                      {item.videoUrl && (
                        <button
                          type="button"
                          className="preview-toggle"
                          aria-expanded={previewOpen}
                          aria-controls={previewId}
                          aria-label={`${previewAction} de ${item.title}`}
                          onClick={() => setPreview(
                            previewOpen ? null : { profileId: state.selectedProfile.id, itemId: item.id },
                          )}
                        >
                          {previewOpen
                            ? <EyeSlash size={18} weight="duotone" aria-hidden="true" />
                            : <Eye size={18} weight="duotone" aria-hidden="true" />}
                          {previewAction}
                        </button>
                      )}
                    </div>
                    {item.videoUrl && (
                      <div id={previewId} className="adult-preview" hidden={!previewOpen}>
                        {previewOpen && activePreview && (
                          <>
                            <LocalVideoPlayer key={`${state.selectedProfile.id}:${item.id}`} item={item} context="adult" />
                            <div className="activity-prompt">
                              <PaintBrush size={20} weight="duotone" aria-hidden="true" className="activity-icon" />
                              <p>
                                <strong>Actividad sin pantalla:</strong> {activePreview.activityPrompt}
                              </p>
                            </div>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </>
      ) : (
        <div className="profiles-workspace">
          <form
            className="profile-create-card"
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
                placeholder="Ej. Sofía o Mateo"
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
            {state.profiles.map((profile) => {
              const isSelected = profile.id === state.selectedProfile.id;
              const isEditing = editingProfileId === profile.id;
              return (
                <li
                  key={profile.id}
                  className={`profile-row${isSelected ? " profile-row--active" : ""}`}
                >
                  <div className="profile-row-info">
                    <span className="profile-avatar" aria-hidden="true">
                      <UserCircle size={28} weight="duotone" />
                    </span>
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
                        {isSelected && <span className="profile-active-tag">Perfil activo</span>}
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
                        onClick={() => {
                          onSelectProfile(profile.id);
                          onChangeSection("videos");
                        }}
                      >
                        <FilmStrip size={18} weight="duotone" aria-hidden="true" />
                        Ver videos
                      </button>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </section>
  );
}

export function App({
  repository,
  profileRepository,
  initialMode = "adult",
  initialAdultSection = "videos",
}: AppProps) {
  const [controller] = useState(() =>
    createLocalLibraryController(repository, initialMode, profileRepository),
  );
  const [adultSection, setAdultSection] = useState<AdultSection>(initialAdultSection);
  const [, setRevision] = useState(0);
  const state = controller.snapshot();
  const refresh = () => setRevision((revision) => revision + 1);

  return (
    <div className={`app-frame app-frame--${state.mode}`}>
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand">
            <span className="brand-mark" aria-hidden="true">M</span>
            <div>
              <h1 id="app-title" className="brand-name">Miralú</h1>
              <p className="brand-tagline">
                {state.mode === "adult" ? "Espacio adulto" : "Biblioteca infantil"}
              </p>
            </div>
          </div>
          <nav className="mode-switch" aria-label="Modo de vista previa local">
            <div className="mode-switch-group">
              <button
                type="button"
                aria-pressed={state.mode === "adult"}
                onClick={() => { controller.setMode("adult"); refresh(); }}
              >
                <ShieldCheck size={18} weight="duotone" aria-hidden="true" />
                Adulto
              </button>
              <button
                type="button"
                aria-pressed={state.mode === "child"}
                onClick={() => { controller.setMode("child"); refresh(); }}
              >
                <Baby size={18} weight="duotone" aria-hidden="true" />
                Niño
              </button>
            </div>
          </nav>
        </div>
      </header>

      <main className="app-content" aria-labelledby="app-title">
        {state.mode === "adult" && state.readError && (
          <p className="feedback" role="alert">{state.readError}</p>
        )}
        {state.feedback && (
          <p className="feedback" role={state.feedback.kind === "error" ? "alert" : "status"}>
            {state.feedback.message}
          </p>
        )}
        {state.mode === "adult" ? (
          <AdultLibrary
            state={state}
            section={adultSection}
            onChangeSection={setAdultSection}
            onSelectProfile={(profileId) => { controller.selectProfile(profileId); refresh(); }}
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
            onApprove={(itemId) => { controller.approve(itemId); refresh(); }}
            onRemove={(itemId) => { controller.remove(itemId); refresh(); }}
          />
        ) : (
          <ChildLibrary
            key={state.selectedProfile.id}
            profileId={state.selectedProfile.id}
            profileLabel={state.selectedProfile.label}
            items={state.approvedItems}
            readError={state.readError}
          />
        )}
      </main>

      <footer className="app-footer">
        <p>
          Vista previa local con perfiles y catálogo de prueba · Este selector solo cambia la vista local; no es autenticación ni autorización.
        </p>
      </footer>
    </div>
  );
}
