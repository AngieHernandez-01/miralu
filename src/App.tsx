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

export function ChildLibrary({ profileId, profileLabel, items, readError = null }: ChildLibraryProps) {
  return (
    <section className="child-library" aria-labelledby="child-library-title">
      <h2 id="child-library-title">{profileLabel}'s approved library</h2>
      <p>Only items approved for this fictional profile appear in this local preview.</p>
      {readError ? (
        <p className="feedback" role="alert">{readError}</p>
      ) : items.length === 0 ? (
        <p className="empty-state">No items are approved for this profile yet.</p>
      ) : (
        <ul className="catalog-grid">
          {items.map((item) => (
            <li className="catalog-card" key={item.id}>
              <h3>{item.title}</h3>
              {item.videoUrl ? (
                <LocalVideoPlayer key={`${profileId}:${item.id}`} item={item} context="child" />
              ) : (
                <p className="item-note">This sample does not have a local video attached.</p>
              )}
            </li>
          ))}
        </ul>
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
  const approvedIds = new Set(state.approvedItems.map((item) => item.id));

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
      <p className="helper-text">Approvals are stored separately for each fictional profile.</p>
      <ul className="catalog-grid">
        {state.catalog.map((item) => {
          const approved = approvedIds.has(item.id);
          return (
            <li className="catalog-card" key={item.id}>
              <h3>{item.title}</h3>
              {item.videoUrl ? (
                <div className="adult-preview">
                  <LocalVideoPlayer key={state.selectedProfile.id} item={item} context="adult" />
                  <p className="activity-prompt"><strong>Offline activity prompt:</strong> {item.activityPrompt}</p>
                </div>
              ) : (
                <p className="item-note">Fictional sample record; no local video is attached.</p>
              )}
              <button
                type="button"
                disabled={state.readError !== null}
                onClick={() => approved ? onRemove(item.id) : onApprove(item.id)}
              >
                {approved
                  ? `Remove approval for ${item.title} for ${state.selectedProfile.label}`
                  : `Approve ${item.title} for ${state.selectedProfile.label}`}
              </button>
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
          profileId={state.selectedProfile.id}
          profileLabel={state.selectedProfile.label}
          items={state.approvedItems}
          readError={state.readError}
        />
      )}
    </main>
  );
}
