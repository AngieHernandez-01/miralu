import { useEffect, useReducer, useRef, useState } from "react";
import type { ApprovalRepository } from "./approval-repository";
import type { LibraryMode, LibrarySnapshot, SampleItem } from "./library-controller";
import { createLocalLibraryController } from "./library-controller";
import { activityIsVisible, transitionPlayback } from "./playback-state";

interface AppProps {
  repository: ApprovalRepository;
  initialMode?: LibraryMode;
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
        aria-label={`${context === "adult" ? "Adult preview" : "Child video"}: ${item.title}`}
        onPlay={() => dispatch("play")}
        onEnded={() => dispatch("ended")}
        onError={() => dispatch("error")}
      />
      {playbackStatus === "error" && (
        <p className="feedback" role="alert">
          {context === "adult" ? "This local preview could not be loaded." : "This video could not be played. The activity is not marked complete."}
        </p>
      )}
      {context === "child" && activityIsVisible(playbackStatus) && (
        <p className="activity-prompt" role="status" aria-live="polite">
          <strong>Offline activity:</strong> {item.activityPrompt}
        </p>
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
      <h2 id="child-library-title" ref={libraryHeading} tabIndex={-1}>
        {profileLabel}'s approved library
      </h2>
      <p>Only approved local videos for this fictional profile are shown here.</p>
      {readError ? (
        <p className="feedback" role="alert">{readError}</p>
      ) : (
        <>
          {playableItems.length === 0 ? (
            <p className="empty-state">No approved videos are available for this profile.</p>
          ) : (
            <ul className="catalog-grid child-card-list" hidden={Boolean(activeItem)}>
              {playableItems.map((item) => (
                <li className="catalog-card" key={item.id}>
                  <button
                    type="button"
                    className="child-video-card"
                    aria-label={`Open video: ${item.title}`}
                    onClick={(event) => {
                      opener.current = event.currentTarget;
                      setSelectedItemId(item.id);
                    }}
                  >
                    <span className="child-card-title">{item.title}</span>
                    <span>Open video</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
          {activeItem && (
            <div className="child-player-view">
              <button
                type="button"
                className="back-to-library"
                onClick={() => {
                  restoreFocus.current = true;
                  setSelectedItemId(null);
                }}
              >
                Back to videos
              </button>
              <h3 ref={playerHeading} tabIndex={-1}>{activeItem.title}</h3>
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
  onSelectProfile,
  onApprove,
  onRemove,
}: {
  state: LibrarySnapshot;
  onSelectProfile(profileId: string): void;
  onApprove(itemId: string): void;
  onRemove(itemId: string): void;
}) {
  const [preview, setPreview] = useState<{ profileId: string; itemId: string } | null>(null);
  const approvedIds = new Set(state.approvedItems.map((item) => item.id));
  const activePreview = preview?.profileId === state.selectedProfile.id
    ? state.catalog.find((item) => item.id === preview.itemId && item.videoUrl)
    : undefined;

  useEffect(() => {
    if (preview && preview.profileId !== state.selectedProfile.id) setPreview(null);
  }, [preview, state.selectedProfile.id]);

  return (
    <section className="adult-library" aria-labelledby="adult-library-title">
      <h2 id="adult-library-title">Adult approval</h2>
      <label htmlFor="profile-select">Profile for this local preview</label>
      <select
        id="profile-select"
        value={state.selectedProfile.id}
        onChange={(event) => onSelectProfile(event.currentTarget.value)}
      >
        {state.profiles.map((profile) => (
          <option key={profile.id} value={profile.id}>{profile.label}</option>
        ))}
      </select>
      <p className="active-profile" role="status" aria-live="polite">
        Active profile: {state.selectedProfile.label}
      </p>
      <p className="approval-summary" role="status" aria-live="polite">
        {state.readError
          ? "Approval count unavailable"
          : `${state.approvedItems.length} approved ${state.approvedItems.length === 1 ? "item" : "items"} for ${state.selectedProfile.label}`}
      </p>
      <ul className="catalog-grid">
        {state.catalog.map((item) => {
          const approved = approvedIds.has(item.id);
          const previewOpen = activePreview?.id === item.id;
          const previewAction = previewOpen ? "Close preview" : "Preview video";
          const previewId = `adult-preview-${item.id}`;
          return (
            <li className="catalog-card" key={item.id}>
              <h3>{item.title}</h3>
              <p className="approval-status" role="status">
                {state.readError
                  ? "Approval status unavailable"
                  : `${approved ? "Approved" : "Not approved"} for ${state.selectedProfile.label}`}
              </p>
              <button
                type="button"
                disabled={state.readError !== null}
                onClick={() => approved ? onRemove(item.id) : onApprove(item.id)}
              >
                {approved
                  ? `Remove approval for ${item.title} for ${state.selectedProfile.label}`
                  : `Approve ${item.title} for ${state.selectedProfile.label}`}
              </button>
              {item.videoUrl && (
                <>
                  <button
                    type="button"
                    className="preview-toggle"
                    aria-expanded={previewOpen}
                    aria-controls={previewId}
                    aria-label={`${previewAction} for ${item.title}`}
                    onClick={() => setPreview(
                      previewOpen ? null : { profileId: state.selectedProfile.id, itemId: item.id },
                    )}
                  >
                    {previewAction}
                  </button>
                  <div id={previewId} className="adult-preview" hidden={!previewOpen}>
                    {previewOpen && activePreview && (
                      <>
                        <LocalVideoPlayer key={`${state.selectedProfile.id}:${item.id}`} item={item} context="adult" />
                        <p className="activity-prompt">
                          <strong>Offline activity prompt:</strong> {activePreview.activityPrompt}
                        </p>
                      </>
                    )}
                  </div>
                </>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function App({ repository, initialMode = "adult" }: AppProps) {
  const [controller] = useState(() => createLocalLibraryController(repository, initialMode));
  const [, setRevision] = useState(0);
  const state = controller.snapshot();
  const refresh = () => setRevision((revision) => revision + 1);

  return (
    <main className="shell" aria-labelledby="app-title">
      <header className="page-header">
        <p className="eyebrow">Miralú · local preview</p>
        <h1 id="app-title">A small library, chosen by an adult</h1>
        <p className="notice">
          Fictional sample profiles and catalog only. No sign-in, accounts, or backend are configured.
        </p>
      </header>
      <nav className="mode-switch" aria-label="Local preview mode">
        <button
          type="button"
          aria-pressed={state.mode === "adult"}
          onClick={() => { controller.setMode("adult"); refresh(); }}
        >Adult approval</button>
        <button
          type="button"
          aria-pressed={state.mode === "child"}
          onClick={() => { controller.setMode("child"); refresh(); }}
        >Child library preview</button>
        <p className="helper-text">This switch changes the local view only; it is not authentication or authorization.</p>
      </nav>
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
          onSelectProfile={(profileId) => { controller.selectProfile(profileId); refresh(); }}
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
  );
}
