import { useState } from "react";
import type { ApprovalRepository } from "./approval-repository";
import type { LibraryMode, LibrarySnapshot, SampleItem } from "./library-controller";
import { createLocalLibraryController } from "./library-controller";

interface AppProps {
  repository: ApprovalRepository;
  initialMode?: LibraryMode;
}

interface ChildLibraryProps {
  profileLabel: string;
  items: readonly SampleItem[];
  readError?: string | null;
}

export function ChildLibrary({ profileLabel, items, readError = null }: ChildLibraryProps) {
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
              <p>{item.activityPrompt}</p>
              <p className="item-note">No media is attached; playback is unavailable.</p>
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
              <p>{item.activityPrompt}</p>
              <p className="item-note">Fictional sample record; no media is attached.</p>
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
          Fictional sample profiles and catalog only. No sign-in, real media, or playback is configured.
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
          profileLabel={state.selectedProfile.label}
          items={state.approvedItems}
          readError={state.readError}
        />
      )}
    </main>
  );
}
