import { useEffect, useState } from "react";
import { Clock, FilmStrip, MoonStars, Shapes, SignOut } from "@phosphor-icons/react";
import type { ApprovalRepository } from "./approval-repository";
import type { CatalogRepository } from "./catalog-repository";
import type { LibraryMode } from "./library-controller";
import { createLocalLibraryController } from "./library-controller";
import type { ProfileRepository } from "./profile-repository";
import {
  createMemoryPairingRepository,
  type PairingRepository,
} from "./pairing-repository";
import {
  createRoutineSession,
  isRoutineEnded,
  recordVideoCompleted,
  routineRemainingLabel,
  type RoutinePresetId,
  type RoutineSession,
} from "./session-routine";
import {
  createMemoryThemeRepository,
  type ThemeRepository,
} from "./theme-repository";
import { ProfileAvatar } from "./VideoCover";
import { AddVideoForm } from "./components/AddVideoForm";
import { AdultCatalog } from "./components/AdultCatalog";
import { AdultHome, type AdultSection } from "./components/AdultHome";
import {
  AdultSidebar,
  MobileBottomNav,
  MobileTopbar,
} from "./components/AdultNavigation";
import { ChildLibrary } from "./components/ChildLibrary";
import { DevicesManager } from "./components/DevicesManager";
import { MiraluLogo } from "./components/MiraluLogo";
import { MontessoriHub } from "./components/MontessoriHub";
import { ParentalMathModal } from "./components/ParentalMathModal";
import { ProfilesManager } from "./components/ProfilesManager";

export { ChildLibrary };
export type { AdultSection };

interface AppProps {
  repository: ApprovalRepository;
  profileRepository?: ProfileRepository;
  catalogRepository?: CatalogRepository;
  themeRepository?: ThemeRepository;
  pairingRepository?: PairingRepository;
  initialMode?: LibraryMode;
  initialAdultSection?: AdultSection;
}

export function App({
  repository,
  profileRepository,
  catalogRepository,
  themeRepository,
  pairingRepository,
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
  const [themeRepo] = useState(
    () => themeRepository ?? createMemoryThemeRepository(),
  );
  const [pairingRepo] = useState(
    () => pairingRepository ?? createMemoryPairingRepository(),
  );
  const [theme, setTheme] = useState(() => themeRepo.getPreferences());
  const [adultSection, setAdultSection] = useState<AdultSection>(initialAdultSection);
  const [childTab, setChildTab] = useState<"videos" | "activities">("videos");
  const [routinePreset, setRoutinePreset] = useState<RoutinePresetId>("unlimited");
  const [customMinutes, setCustomMinutes] = useState<number>(15);
  const [routineSession, setRoutineSession] = useState<RoutineSession>(() =>
    createRoutineSession("unlimited"),
  );
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [gateAction, setGateAction] = useState<
    | { kind: "exit-child" }
    | { kind: "external-url"; url: string }
    | null
  >(null);
  const [, setRevision] = useState(0);
  const state = controller.snapshot();
  const refresh = () => setRevision((revision) => revision + 1);

  useEffect(() => {
    if (state.mode !== "child" || routineSession.maxMinutes === undefined) return;
    const interval = window.setInterval(() => setNowMs(Date.now()), 15_000);
    return () => window.clearInterval(interval);
  }, [state.mode, routineSession.maxMinutes]);

  const selectedProfileIndex = Math.max(
    0,
    state.profiles.findIndex((p) => p.id === state.selectedProfile.id),
  );

  if (state.mode === "child") {
    const routineEnded = isRoutineEnded(routineSession, nowMs);
    const remainingLabel = routineRemainingLabel(routineSession, nowMs);
    const montessoriAllowed = state.selectedProfile.montessoriEnabled !== false;
    const effectiveChildTab = montessoriAllowed ? childTab : "videos";

    return (
      <div className="child-stage" data-theme={theme.childTheme}>
        <header className="child-topbar">
          <div className="child-greeting">
            <MiraluLogo size={38} />
            <ProfileAvatar
              label={state.selectedProfile.label}
              index={selectedProfileIndex}
              color={state.selectedProfile.color}
              size="md"
            />
            <div>
              <p className="child-brand-pill">Miralú</p>
              <h1 id="app-title" className="child-hello">
                Hola, {state.selectedProfile.label}
              </h1>
            </div>
          </div>
          <div className="child-topbar-right">
            {remainingLabel && !routineEnded && (
              <span className="routine-remaining-pill" role="status">
                <Clock size={16} weight="duotone" aria-hidden="true" />
                {remainingLabel}
              </span>
            )}
            <button
              type="button"
              className="child-exit-btn"
              aria-label="Salir del modo niño"
              onClick={() => setGateAction({ kind: "exit-child" })}
            >
              <SignOut size={18} weight="duotone" aria-hidden="true" />
              Salir
            </button>
          </div>
        </header>

        {routineEnded ? (
          <main className="child-main" aria-labelledby="bedtime-title">
            <section className="bedtime-card" role="status" aria-live="polite">
              <div className="bedtime-moon-badge" aria-hidden="true">
                <MoonStars size={48} weight="duotone" />
              </div>
              <h2 id="bedtime-title">¡Hasta mañana, {state.selectedProfile.label}!</h2>
              <p className="bedtime-copy">
                La biblioteca se fue a descansar por hoy. Ahora es un lindo momento para dibujar, jugar o conversar en familia.
              </p>
              <button
                type="button"
                className="btn-secondary btn-lg"
                onClick={() => setGateAction({ kind: "exit-child" })}
              >
                Volver al panel familiar (adultos)
              </button>
            </section>
          </main>
        ) : (
          <>
            {montessoriAllowed && (
              <nav className="child-nav-pills" aria-label="Espacio del niño">
                <button
                  type="button"
                  className={`child-nav-pill${effectiveChildTab === "videos" ? " child-nav-pill--active" : ""}`}
                  aria-pressed={effectiveChildTab === "videos"}
                  onClick={() => setChildTab("videos")}
                >
                  <FilmStrip size={22} weight="duotone" aria-hidden="true" />
                  Mis videos
                </button>
                <button
                  type="button"
                  className={`child-nav-pill${effectiveChildTab === "activities" ? " child-nav-pill--active" : ""}`}
                  aria-pressed={effectiveChildTab === "activities"}
                  onClick={() => setChildTab("activities")}
                >
                  <Shapes size={22} weight="duotone" aria-hidden="true" />
                  Actividades
                </button>
              </nav>
            )}

            <main className="child-main" aria-labelledby="app-title">
              {effectiveChildTab === "videos" ? (
                <ChildLibrary
                  key={state.selectedProfile.id}
                  profileId={state.selectedProfile.id}
                  profileLabel={state.selectedProfile.label}
                  items={state.approvedItems}
                  readError={state.readError}
                  onRequestExternalUrl={(url) => setGateAction({ kind: "external-url", url })}
                  onVideoCompleted={() =>
                    setRoutineSession((current) => recordVideoCompleted(current))
                  }
                />
              ) : (
                <MontessoriHub
                  key={`montessori:${state.selectedProfile.id}`}
                  profileLabel={state.selectedProfile.label}
                />
              )}
            </main>
          </>
        )}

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

  const toggleAdultTheme = () => {
    const next = theme.adultTheme === "dark" ? "light" : "dark";
    setTheme(themeRepo.setAdultTheme(next));
  };

  const launchChildMode = (profileId?: string) => {
    if (profileId) controller.selectProfile(profileId);
    const now = Date.now();
    setNowMs(now);
    setRoutineSession(createRoutineSession(routinePreset, now, customMinutes));
    setChildTab("videos");
    controller.setMode("child");
    refresh();
  };

  return (
    <div className="adult-shell" data-theme={theme.adultTheme}>
      <AdultSidebar
        section={adultSection}
        adultTheme={theme.adultTheme}
        onChangeSection={setAdultSection}
        onToggleAdultTheme={toggleAdultTheme}
        onLaunchChildMode={() => launchChildMode()}
      />

      <div className="adult-workspace">
        <MobileTopbar
          adultTheme={theme.adultTheme}
          onToggleAdultTheme={toggleAdultTheme}
          onLaunchChildMode={() => launchChildMode()}
        />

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

          {adultSection === "home" && (
            <AdultHome
              state={state}
              onSelectProfile={(profileId) => {
                controller.selectProfile(profileId);
                refresh();
              }}
              onOpenChildMode={launchChildMode}
              onNavigate={setAdultSection}
            />
          )}

          {adultSection === "videos" && (
            <AdultCatalog
              state={state}
              onSelectProfile={(profileId) => {
                controller.selectProfile(profileId);
                refresh();
              }}
              onApprove={(itemId) => {
                controller.approve(itemId);
                refresh();
              }}
              onRemove={(itemId) => {
                controller.remove(itemId);
                refresh();
              }}
              onOpenChildMode={launchChildMode}
              onNavigate={setAdultSection}
            />
          )}

          {adultSection === "add" && (
            <AddVideoForm
              activeProfileLabel={state.selectedProfile.label}
              disabled={state.readError !== null}
              onAddVideo={(input, approveNow) => {
                const ok = controller.addVideo(input, approveNow);
                refresh();
                if (ok) setAdultSection("videos");
                return ok;
              }}
            />
          )}

          {adultSection === "profiles" && (
            <ProfilesManager
              state={state}
              theme={theme}
              routinePreset={routinePreset}
              customMinutes={customMinutes}
              onChangeRoutinePreset={setRoutinePreset}
              onChangeCustomMinutes={setCustomMinutes}
              onChangeAdultTheme={(mode) => setTheme(themeRepo.setAdultTheme(mode))}
              onChangeChildTheme={(mode) => setTheme(themeRepo.setChildTheme(mode))}
              onSelectProfile={(profileId) => {
                controller.selectProfile(profileId);
                refresh();
              }}
              onCreateProfile={(displayName, color) => {
                const ok = controller.createProfile(displayName, color);
                refresh();
                return ok;
              }}
              onRenameProfile={(profileId, displayName) => {
                const ok = controller.renameProfile(profileId, displayName);
                refresh();
                return ok;
              }}
              onChangeProfileColor={(profileId, color) => {
                const ok = controller.setProfileColor(profileId, color);
                refresh();
                return ok;
              }}
              onUpdateProfileSettings={(profileId, settings) => {
                const ok = controller.updateProfileSettings(profileId, settings);
                refresh();
                return ok;
              }}
              onOpenChildMode={launchChildMode}
              onNavigate={setAdultSection}
            />
          )}

          {adultSection === "devices" && (
            <DevicesManager
              state={state}
              pairingRepository={pairingRepo}
              onSelectProfile={(profileId) => {
                controller.selectProfile(profileId);
                refresh();
              }}
            />
          )}
        </main>
      </div>

      <MobileBottomNav section={adultSection} onChangeSection={setAdultSection} />
    </div>
  );
}
