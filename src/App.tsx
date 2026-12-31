import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { Clock, FilmStrip, MoonStars, PuzzlePiece, Shapes, SignOut } from "@phosphor-icons/react";
import type { ApprovalRepository } from "./approval-repository";
import type { CatalogRepository } from "./catalog-repository";
import {
  applyWorkspaceToLocalStorage,
  exportLocalWorkspace,
  pullCloudWorkspace,
  pushCloudWorkspace,
} from "./cloud-sync";
import {
  createMemoryDiaryRepository,
  type DiaryRepository,
} from "./diary-repository";
import {
  createMemoryGamesRepository,
  MONTESSORI_GAME_CATALOG,
  type BuiltinGameId,
  type FamilyGame,
  type GamesRepository,
} from "./games-repository";
import type { LibraryMode } from "./library-controller";
import { createLocalLibraryController } from "./library-controller";
import type { ProfileRepository } from "./profile-repository";
import {
  createMemoryPairingRepository,
  type PairingRepository,
} from "./pairing-repository";
import {
  createRoutineSession,
  getVisualRoutinePlan,
  isRoutineEnded,
  loadRoutinePreferences,
  recordVideoCompleted,
  routineRemainingLabel,
  saveRoutinePreferences,
  type RoutinePresetId,
  type RoutineSession,
  type VisualRoutinePlanId,
} from "./session-routine";
import {
  createMemoryThemeRepository,
  type ThemeRepository,
} from "./theme-repository";
import { getSupabaseClient, isSupabaseConfigured } from "./supabase-client";
import { ProfileAvatar } from "./VideoCover";
import type { AuthUserSummary, CloudSyncStatus } from "./components/FamilyAccountCard";
import { FamilyAccountCard } from "./components/FamilyAccountCard";
import { AddVideoFab } from "./components/AddVideoFab";
import { AddVideoForm } from "./components/AddVideoForm";
import { AdultCatalog } from "./components/AdultCatalog";
import { AdultHome, type AdultSection } from "./components/AdultHome";
import {
  AdultSidebar,
  MobileBottomNav,
  MobileTopbar,
} from "./components/AdultNavigation";
import { CalmModal } from "./components/CalmModal";
import { ChildLibrary } from "./components/ChildLibrary";
import { DevicesManager } from "./components/DevicesManager";
import { LandingPage, type LandingAuthMode } from "./components/LandingPage";
import { MiraluLogo } from "./components/MiraluLogo";
import { BuiltinMontessoriActivity, MontessoriHub } from "./components/MontessoriHub";
import { ParentalMathModal } from "./components/ParentalMathModal";
import { ProfilesManager } from "./components/ProfilesManager";
import { VisualRoutineBoard } from "./components/VisualRoutineBoard";

const AdultGamesCatalog = lazy(() =>
  import("./components/AdultGamesCatalog").then((m) => ({ default: m.AdultGamesCatalog })),
);
const FamilyGamePlayer = lazy(() =>
  import("./components/montessori/FamilyGamePlayer").then((m) => ({
    default: m.FamilyGamePlayer,
  })),
);

export { ChildLibrary };
export type { AdultSection };
export type CatalogTab = "videos" | "activities" | "games";

interface AppProps {
  repository: ApprovalRepository;
  profileRepository?: ProfileRepository;
  catalogRepository?: CatalogRepository;
  themeRepository?: ThemeRepository;
  gamesRepository?: GamesRepository;
  pairingRepository?: PairingRepository;
  diaryRepository?: DiaryRepository;
  initialMode?: LibraryMode;
  initialAdultSection?: AdultSection;
  initialCatalogTab?: CatalogTab;
  initialView?: "landing" | "app";
}

export function App({
  repository,
  profileRepository,
  catalogRepository,
  themeRepository,
  gamesRepository,
  pairingRepository,
  diaryRepository,
  initialMode = "adult",
  initialAdultSection = "videos",
  initialCatalogTab = "videos",
  initialView = "app",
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
  const [gamesRepo] = useState(
    () =>
      gamesRepository ??
      createMemoryGamesRepository(controller.snapshot().profiles.map((p) => p.id)),
  );
  const [pairingRepo] = useState(
    () => pairingRepository ?? createMemoryPairingRepository(),
  );
  const [diaryRepo] = useState(
    () => diaryRepository ?? createMemoryDiaryRepository(),
  );
  const [previewGame, setPreviewGame] = useState<
    { kind: "family"; game: FamilyGame } | { kind: "builtin"; gameId: BuiltinGameId } | null
  >(null);
  const [childRelatedGame, setChildRelatedGame] = useState<FamilyGame | null>(null);
  const [theme, setTheme] = useState(() => themeRepo.getPreferences());
  const [adultSection, setAdultSection] = useState<AdultSection>(initialAdultSection);
  const [catalogTab, setCatalogTab] = useState<CatalogTab>(initialCatalogTab);
  const [childTab, setChildTab] = useState<"videos" | "activities">("videos");
  const [initialRoutine] = useState(() =>
    loadRoutinePreferences(typeof window !== "undefined" ? window.localStorage : null),
  );
  const [routinePreset, setRoutinePreset] = useState<RoutinePresetId>(initialRoutine.presetId);
  const [customMinutes, setCustomMinutes] = useState<number>(initialRoutine.customMinutes);
  const [visualPlanId, setVisualPlanId] = useState<VisualRoutinePlanId>(initialRoutine.visualPlanId);
  const [routineSession, setRoutineSession] = useState<RoutineSession>(() =>
    createRoutineSession(initialRoutine.presetId, Date.now(), initialRoutine.customMinutes),
  );

  const updateRoutinePreset = (presetId: RoutinePresetId) => {
    setRoutinePreset(presetId);
    saveRoutinePreferences(typeof window !== "undefined" ? window.localStorage : null, {
      presetId,
      customMinutes,
      visualPlanId,
    });
  };

  const updateCustomMinutes = (minutes: number) => {
    setCustomMinutes(minutes);
    saveRoutinePreferences(typeof window !== "undefined" ? window.localStorage : null, {
      presetId: routinePreset,
      customMinutes: minutes,
      visualPlanId,
    });
  };

  const updateVisualPlanId = (nextPlanId: VisualRoutinePlanId) => {
    setVisualPlanId(nextPlanId);
    saveRoutinePreferences(typeof window !== "undefined" ? window.localStorage : null, {
      presetId: routinePreset,
      customMinutes,
      visualPlanId: nextPlanId,
    });
  };
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [gateAction, setGateAction] = useState<
    | { kind: "exit-child" }
    | { kind: "external-url"; url: string }
    | null
  >(null);
  const [revision, setRevision] = useState(0);
  const [view, setView] = useState<"landing" | "app">(initialView);
  const [landingAuthModal, setLandingAuthModal] = useState<LandingAuthMode | null>(null);
  const [authUser, setAuthUser] = useState<AuthUserSummary | null>(null);
  const [syncStatus, setSyncStatus] = useState<CloudSyncStatus>("idle");
  const [syncError, setSyncError] = useState<string | null>(null);
  const hasHydratedCloud = useRef(false);
  const state = controller.snapshot();
  const refresh = () => setRevision((rev) => rev + 1);

  const syncWithCloud = useCallback(
    async (userId: string, mode: "hydrate" | "push") => {
      const client = getSupabaseClient();
      if (!client || typeof window === "undefined") return;
      setSyncStatus("syncing");
      setSyncError(null);
      try {
        if (mode === "hydrate") {
          const remote = await pullCloudWorkspace(client, userId);
          if (remote && Object.keys(remote.entries).length > 0) {
            applyWorkspaceToLocalStorage(window.localStorage, remote);
            const nextRoutine = loadRoutinePreferences(window.localStorage);
            setRoutinePreset(nextRoutine.presetId);
            setCustomMinutes(nextRoutine.customMinutes);
            setVisualPlanId(nextRoutine.visualPlanId);
            setTheme(themeRepo.getPreferences());
            setRevision((rev) => rev + 1);
          } else {
            const localPayload = exportLocalWorkspace(window.localStorage);
            await pushCloudWorkspace(client, userId, localPayload);
          }
          hasHydratedCloud.current = true;
        } else {
          const localPayload = exportLocalWorkspace(window.localStorage);
          await pushCloudWorkspace(client, userId, localPayload);
        }
        setSyncStatus("synced");
      } catch {
        setSyncStatus("error");
        setSyncError("No se pudo sincronizar con Supabase. Tus cambios siguen guardados en este dispositivo.");
      }
    },
    [themeRepo],
  );

  useEffect(() => {
    const client = getSupabaseClient();
    if (!client) return;

    const toSummary = (u: { id: string; email?: string; user_metadata?: Record<string, unknown> }): AuthUserSummary => ({
      id: u.id,
      email: u.email ?? "",
      name:
        typeof u.user_metadata?.full_name === "string"
          ? u.user_metadata.full_name
          : typeof u.user_metadata?.name === "string"
            ? u.user_metadata.name
            : undefined,
    });

    client.auth.getSession().then(({ data }) => {
      if (data.session?.user) {
        const summary = toSummary(data.session.user);
        setAuthUser(summary);
        setView("app");
        setLandingAuthModal(null);
        void syncWithCloud(summary.id, "hydrate");
      }
    });

    const { data: sub } = client.auth.onAuthStateChange((event, session) => {
      if (session?.user) {
        const summary = toSummary(session.user);
        setAuthUser(summary);
        setView("app");
        setLandingAuthModal(null);
        if (!hasHydratedCloud.current) {
          void syncWithCloud(summary.id, "hydrate");
        }
      } else {
        hasHydratedCloud.current = false;
        setAuthUser(null);
        setSyncStatus("idle");
        setSyncError(null);
        if (event === "SIGNED_OUT" && initialView === "landing") {
          setView("landing");
        }
      }
    });

    return () => {
      sub.subscription.unsubscribe();
    };
  }, [initialView, syncWithCloud]);

  const handleSignedOut = useCallback(() => {
    hasHydratedCloud.current = false;
    setAuthUser(null);
    setSyncStatus("idle");
    setSyncError(null);
    if (initialView === "landing") {
      setView("landing");
    }
  }, [initialView]);

  const handleRequestSignOut = useCallback(async () => {
    const client = getSupabaseClient();
    if (client) {
      await client.auth.signOut();
    }
    handleSignedOut();
  }, [handleSignedOut]);

  // Debounced auto-push whenever local state changes while signed in
  useEffect(() => {
    if (!authUser || !hasHydratedCloud.current || revision === 0) return;
    const timer = window.setTimeout(() => {
      void syncWithCloud(authUser.id, "push");
    }, 800);
    return () => window.clearTimeout(timer);
  }, [authUser, revision, routinePreset, customMinutes, visualPlanId, theme, syncWithCloud]);

  useEffect(() => {
    if (state.mode !== "child" || routineSession.maxMinutes === undefined) return;
    const interval = window.setInterval(() => setNowMs(Date.now()), 15_000);
    return () => window.clearInterval(interval);
  }, [state.mode, routineSession.maxMinutes]);

  const selectedProfileIndex = Math.max(
    0,
    state.profiles.findIndex((p) => p.id === state.selectedProfile.id),
  );

  if (view === "landing" && state.mode !== "child") {
    const cloudReady = isSupabaseConfigured();
    return (
      <>
        <LandingPage
          theme={theme.adultTheme}
          onOpenAuth={(mode) => setLandingAuthModal(mode)}
        />

        {landingAuthModal && (
          <CalmModal
            kicker="Cuenta familiar"
            title={
              landingAuthModal === "signup"
                ? "Crea tu cuenta en Miralú"
                : "Inicia sesión en Miralú"
            }
            titleId="landing-auth-modal-title"
            onClose={() => setLandingAuthModal(null)}
          >
            <div className="landing-auth-modal-stack">
              <FamilyAccountCard
                key={landingAuthModal}
                user={authUser}
                syncStatus={syncStatus}
                syncError={syncError}
                initialEmailMode={landingAuthModal}
                onSyncNow={() => {
                  if (authUser) void syncWithCloud(authUser.id, "push");
                }}
                onSignedOut={() => {
                  setAuthUser(null);
                  setSyncStatus("idle");
                  setSyncError(null);
                }}
              />
              {!cloudReady && (
                <div className="landing-auth-modal-note">
                  <span>Entorno local sin variables de Supabase configuradas.</span>
                  <button
                    type="button"
                    className="text-link-btn"
                    onClick={() => {
                      setLandingAuthModal(null);
                      setView("app");
                    }}
                  >
                    Abrir panel local
                  </button>
                </div>
              )}
            </div>
          </CalmModal>
        )}
      </>
    );
  }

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
                La biblioteca se fue a descansar por hoy. Ahora es un lindo momento para pasar a tu siguiente actividad en casa.
              </p>
              <VisualRoutineBoard plan={getVisualRoutinePlan(visualPlanId)} />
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
                  categories={state.categories}
                  approvedFamilyGames={
                    montessoriAllowed
                      ? gamesRepo.listApprovedFamilyGames(state.selectedProfile.id)
                      : []
                  }
                  readError={state.readError}
                  onRequestExternalUrl={(url) => setGateAction({ kind: "external-url", url })}
                  onVideoCompleted={(watchedItem) => {
                    setRoutineSession((current) => recordVideoCompleted(current));
                    diaryRepo.recordVideoWatched(state.selectedProfile.id, {
                      id: watchedItem.id,
                      title: watchedItem.title,
                      conversationTip: watchedItem.parentGuide?.[0] ?? watchedItem.activityPrompt,
                    });
                  }}
                  onOpenRelatedGame={(game) => {
                    setChildRelatedGame(game);
                    diaryRepo.recordGamePlayed(state.selectedProfile.id, {
                      id: game.id,
                      title: game.title,
                    });
                  }}
                />
              ) : (
                <MontessoriHub
                  key={`montessori:${state.selectedProfile.id}`}
                  profileLabel={state.selectedProfile.label}
                  enabledBuiltinIds={gamesRepo.listEnabledBuiltinIds(state.selectedProfile.id)}
                  familyGames={gamesRepo.listApprovedFamilyGames(state.selectedProfile.id)}
                  onGameOpened={(game) => {
                    diaryRepo.recordGamePlayed(state.selectedProfile.id, game);
                  }}
                />
              )}
            </main>
          </>
        )}

        {childRelatedGame && (
          <CalmModal
            wide
            kicker="Juego sobre este video"
            title={childRelatedGame.title}
            titleId="child-related-game-title"
            onClose={() => setChildRelatedGame(null)}
          >
            <Suspense fallback={<p className="empty-state">Cargando juego...</p>}>
              <FamilyGamePlayer game={childRelatedGame} />
            </Suspense>
          </CalmModal>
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
        onSignOut={authUser ? () => void handleRequestSignOut() : undefined}
      />

      <div className="adult-workspace">
        <MobileTopbar
          adultTheme={theme.adultTheme}
          onToggleAdultTheme={toggleAdultTheme}
          onLaunchChildMode={() => launchChildMode()}
          onSignOut={authUser ? () => void handleRequestSignOut() : undefined}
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
              authUser={authUser}
              syncStatus={syncStatus}
              syncError={syncError}
              onSyncNow={() => {
                if (authUser) void syncWithCloud(authUser.id, "push");
              }}
              onSignedOut={handleSignedOut}
              recentDiaryEntries={diaryRepo.listRecentEntries(state.selectedProfile.id)}
              onClearDiary={(profileId) => {
                diaryRepo.clearProfileEntries(profileId);
                refresh();
              }}
              onSelectProfile={(profileId) => {
                controller.selectProfile(profileId);
                refresh();
              }}
              onOpenChildMode={launchChildMode}
              onNavigate={setAdultSection}
            />
          )}

          {adultSection === "videos" && (
            <div className="catalog-unified-shell">
              <div
                className="catalog-division-bar"
                role="tablist"
                aria-label="Divisiones del catálogo"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={catalogTab === "videos"}
                  className={`catalog-division-tab${catalogTab === "videos" ? " catalog-division-tab--active" : ""}`}
                  onClick={() => setCatalogTab("videos")}
                >
                  <FilmStrip size={18} weight="duotone" aria-hidden="true" />
                  <span>Videos</span>
                  <span className="catalog-division-count">{state.catalog.length}</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={catalogTab === "activities"}
                  className={`catalog-division-tab${catalogTab === "activities" ? " catalog-division-tab--active" : ""}`}
                  onClick={() => setCatalogTab("activities")}
                >
                  <Shapes size={18} weight="duotone" aria-hidden="true" />
                  <span>Actividades</span>
                  <span className="catalog-division-count">{MONTESSORI_GAME_CATALOG.length}</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={catalogTab === "games"}
                  className={`catalog-division-tab${catalogTab === "games" ? " catalog-division-tab--active" : ""}`}
                  onClick={() => setCatalogTab("games")}
                >
                  <PuzzlePiece size={18} weight="duotone" aria-hidden="true" />
                  <span>Juegos</span>
                  <span className="catalog-division-count">{gamesRepo.listFamilyGames().length}</span>
                </button>
              </div>

              {catalogTab === "videos" && (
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
                  onSetSeriesApproval={(seriesTitle, approved) => {
                    const ok = controller.setSeriesApproval(seriesTitle, approved);
                    refresh();
                    return ok;
                  }}
                  onUpdateVideo={(itemId, input) => {
                    const ok = controller.updateVideo(itemId, input);
                    refresh();
                    return ok;
                  }}
                  onDeleteVideo={(itemId) => {
                    const ok = controller.deleteVideo(itemId);
                    refresh();
                    return ok;
                  }}
                  onAddCategory={(label) => {
                    const created = controller.addCategory(label);
                    refresh();
                    return created;
                  }}
                  onRenameCategory={(categoryId, newLabel) => {
                    const ok = controller.renameCategory(categoryId, newLabel);
                    refresh();
                    return ok;
                  }}
                  onDeleteCategory={(categoryId) => {
                    const ok = controller.deleteCategory(categoryId);
                    refresh();
                    return ok;
                  }}
                  onOpenChildMode={launchChildMode}
                  onNavigate={setAdultSection}
                />
              )}

              {(catalogTab === "activities" || catalogTab === "games") && (
                <Suspense
                  fallback={
                    <p className="empty-state">
                      {catalogTab === "activities"
                        ? "Cargando actividades Montessori..."
                        : "Cargando juegos familiares..."}
                    </p>
                  }
                >
                  <AdultGamesCatalog
                    view={catalogTab}
                    profiles={state.profiles}
                    selectedProfile={state.selectedProfile}
                    videos={state.catalog}
                    familyGames={gamesRepo.listFamilyGames()}
                    enabledBuiltinIds={gamesRepo.listEnabledBuiltinIds(state.selectedProfile.id)}
                    onSelectProfile={(profileId) => {
                      controller.selectProfile(profileId);
                      refresh();
                    }}
                    onToggleBuiltinGame={(gameId, enabled) => {
                      gamesRepo.setBuiltinEnabled(state.selectedProfile.id, gameId, enabled);
                      refresh();
                    }}
                    onToggleFamilyGameApproval={(gameId, approved) => {
                      gamesRepo.setFamilyGameApproved(state.selectedProfile.id, gameId, approved);
                      refresh();
                    }}
                    onSaveFamilyGame={(input) => {
                      gamesRepo.saveFamilyGame(input);
                      refresh();
                    }}
                    onDeleteFamilyGame={(gameId) => {
                      gamesRepo.deleteFamilyGame(gameId);
                      refresh();
                    }}
                    onPreviewFamilyGame={(game) => setPreviewGame({ kind: "family", game })}
                    onPreviewBuiltinGame={(gameId) => setPreviewGame({ kind: "builtin", gameId })}
                  />
                </Suspense>
              )}
            </div>
          )}

          {adultSection === "add" && (
            <AddVideoForm
              activeProfileLabel={state.selectedProfile.label}
              categories={state.categories}
              disabled={state.readError !== null}
              onAddVideo={(input, approveNow) => {
                const ok = controller.addVideo(input, approveNow);
                refresh();
                if (ok) setAdultSection("videos");
                return ok;
              }}
              onAddCategory={(label) => {
                const created = controller.addCategory(label);
                refresh();
                return created;
              }}
            />
          )}

          {adultSection === "profiles" && (
            <ProfilesManager
              state={state}
              authUser={authUser}
              syncStatus={syncStatus}
              syncError={syncError}
              onSyncNow={() => {
                if (authUser) void syncWithCloud(authUser.id, "push");
              }}
              onSignedOut={handleSignedOut}
              theme={theme}
              routinePreset={routinePreset}
              customMinutes={customMinutes}
              visualPlanId={visualPlanId}
              onChangeRoutinePreset={updateRoutinePreset}
              onChangeCustomMinutes={updateCustomMinutes}
              onChangeVisualPlanId={updateVisualPlanId}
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
              onDeleteProfile={(profileId) => {
                const ok = controller.deleteProfile(profileId);
                if (ok) diaryRepo.clearProfileEntries(profileId);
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

      {(adultSection === "home" || adultSection === "videos") && (
        <AddVideoFab onClick={() => setAdultSection("add")} />
      )}

      <MobileBottomNav section={adultSection} onChangeSection={setAdultSection} />

      {previewGame && (
        <CalmModal
          wide
          kicker="Vista previa para adultos"
          titleId="game-preview-modal-title"
          title={
            previewGame.kind === "family"
              ? previewGame.game.title
              : (MONTESSORI_GAME_CATALOG.find((g) => g.id === previewGame.gameId)
                  ?.title ?? "Actividad Montessori")
          }
          onClose={() => setPreviewGame(null)}
        >
          {previewGame.kind === "family" ? (
            <Suspense fallback={<p className="empty-state">Cargando juego...</p>}>
              <FamilyGamePlayer game={previewGame.game} />
            </Suspense>
          ) : (
            <BuiltinMontessoriActivity gameId={previewGame.gameId} />
          )}
        </CalmModal>
      )}
    </div>
  );
}
