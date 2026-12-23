import { useState } from "react";
import {
  Baby,
  Clock,
  FilmStrip,
  Moon,
  PencilSimple,
  PlusCircle,
  ShieldCheck,
  Sun,
  Trash,
} from "@phosphor-icons/react";
import type { LibrarySnapshot, LocalProfile } from "../library-controller";
import {
  PROFILE_COLOR_OPTIONS,
  type AgeStage,
  type ProfileColor,
} from "../profile-repository";
import {
  getVisualRoutinePlan,
  hoursAndMinutesToTotal,
  ROUTINE_PRESETS,
  VISUAL_ROUTINE_PLANS,
  type RoutinePresetId,
  type VisualRoutinePlanId,
} from "../session-routine";
import type { ThemeMode, ThemePreferences } from "../theme-repository";
import { ProfileAvatar } from "../VideoCover";
import type { AdultSection } from "./AdultHome";
import { CalmModal } from "./CalmModal";
import {
  FamilyAccountCard,
  type AuthUserSummary,
  type CloudSyncStatus,
} from "./FamilyAccountCard";
import { HorizontalShelf } from "./HorizontalShelf";
import { VisualRoutineBoard } from "./VisualRoutineBoard";

export interface ProfilesManagerProps {
  state: LibrarySnapshot;
  authUser?: AuthUserSummary | null;
  syncStatus?: CloudSyncStatus;
  syncError?: string | null;
  onSyncNow?(): void;
  onSignedOut?(): void;
  theme: ThemePreferences;
  routinePreset: RoutinePresetId;
  customMinutes: number;
  visualPlanId: VisualRoutinePlanId;
  onChangeRoutinePreset(preset: RoutinePresetId): void;
  onChangeCustomMinutes(minutes: number): void;
  onChangeVisualPlanId(planId: VisualRoutinePlanId): void;
  onChangeAdultTheme(mode: ThemeMode): void;
  onChangeChildTheme(mode: ThemeMode): void;
  onSelectProfile(profileId: string): void;
  onCreateProfile(displayName: string, color?: ProfileColor): boolean;
  onRenameProfile(profileId: string, displayName: string): boolean;
  onDeleteProfile(profileId: string): boolean;
  onChangeProfileColor(profileId: string, color: ProfileColor): boolean;
  onUpdateProfileSettings(
    profileId: string,
    settings: { montessoriEnabled?: boolean; ageStage?: AgeStage },
  ): boolean;
  onOpenChildMode(profileId: string): void;
  onNavigate(section: AdultSection): void;
}

export function ProfilesManager({
  state,
  authUser = null,
  syncStatus = "idle",
  syncError = null,
  onSyncNow,
  onSignedOut,
  theme,
  routinePreset,
  customMinutes,
  visualPlanId,
  onChangeRoutinePreset,
  onChangeCustomMinutes,
  onChangeVisualPlanId,
  onChangeAdultTheme,
  onChangeChildTheme,
  onSelectProfile,
  onCreateProfile,
  onRenameProfile,
  onDeleteProfile,
  onChangeProfileColor,
  onUpdateProfileSettings,
  onOpenChildMode,
  onNavigate,
}: ProfilesManagerProps) {
  const [newProfileName, setNewProfileName] = useState("");
  const [newProfileColor, setNewProfileColor] = useState<ProfileColor>("sage");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingProfileId, setEditingProfileId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState("");
  const [profileToDelete, setProfileToDelete] = useState<LocalProfile | null>(null);

  const customHours = Math.floor(customMinutes / 60);
  const customMins = customMinutes % 60;

  return (
    <section className="adult-section" aria-labelledby="adult-profiles-title">
      <div className="section-header">
        <div>
          <p className="section-kicker">Familia y ajustes</p>
          <h2 id="adult-profiles-title">Perfiles infantiles</h2>
          <p className="section-subtitle">
            Organiza cada perfil, su color, el límite de tiempo de pantalla y la apariencia visual.
          </p>
        </div>
        <div className="section-header-actions section-header-actions--single">
          <button
            type="button"
            className="btn-primary btn-sm"
            disabled={state.readError !== null}
            onClick={() => setShowCreateModal(true)}
          >
            <PlusCircle size={18} weight="duotone" aria-hidden="true" />
            Crear perfil
          </button>
        </div>
      </div>

      <div className="profiles-workspace">
        {/* 0. Cloud Family Account (Google / Email sync) */}
        <FamilyAccountCard
          user={authUser}
          syncStatus={syncStatus}
          syncError={syncError}
          onSyncNow={() => onSyncNow?.()}
          onSignedOut={() => onSignedOut?.()}
        />

        {/* 1. Child Profile Cards */}
        <HorizontalShelf ariaLabel="Perfiles infantiles">
          <ul className="profile-cards-grid shelf-list">
          {state.profiles.map((profile, index) => {
            const isSelected = profile.id === state.selectedProfile.id;
            const isEditing = editingProfileId === profile.id;
            const count = state.approvedCountByProfile[profile.id] ?? 0;
            const montessoriOn = profile.montessoriEnabled !== false;
            const currentColor =
              profile.color ??
              PROFILE_COLOR_OPTIONS[index % PROFILE_COLOR_OPTIONS.length].id;

            return (
              <li
                key={profile.id}
                className={`surface-card profile-card${isSelected ? " profile-card--active" : ""}`}
              >
                <div className="profile-card-header">
                  <ProfileAvatar
                    label={profile.label}
                    index={index}
                    color={profile.color}
                    size="lg"
                  />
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
                      <div className="profile-rename-btns">
                        <button type="submit" className="btn-primary btn-sm">Guardar</button>
                        <button
                          type="button"
                          className="btn-secondary btn-sm"
                          onClick={() => {
                            setEditingProfileId(null);
                            setEditingName("");
                          }}
                        >
                          Cancelar
                        </button>
                      </div>
                    </form>
                  ) : (
                    <div className="profile-card-identity">
                      <div className="profile-card-name-row">
                        <h3 className="profile-card-name">{profile.label}</h3>
                        {isSelected && <span className="profile-active-tag">Activo</span>}
                      </div>
                      <p className="profile-card-count">
                        {count} {count === 1 ? "video aprobado" : "videos aprobados"}
                      </p>
                    </div>
                  )}
                  {!isEditing && (
                    <div className="profile-header-actions">
                      <button
                        type="button"
                        className="profile-edit-btn"
                        disabled={state.readError !== null}
                        aria-label={`Renombrar ${profile.label}`}
                        onClick={() => {
                          setEditingProfileId(profile.id);
                          setEditingName(profile.label);
                        }}
                      >
                        <PencilSimple size={17} weight="duotone" aria-hidden="true" />
                        <span>Renombrar</span>
                      </button>
                      {state.profiles.length > 1 && (
                        <button
                          type="button"
                          className="icon-action-btn icon-action-btn--danger"
                          disabled={state.readError !== null}
                          aria-label={`Eliminar perfil ${profile.label}`}
                          title={`Eliminar perfil ${profile.label}`}
                          onClick={() => setProfileToDelete(profile)}
                        >
                          <Trash size={16} weight="duotone" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  )}
                </div>

                <div className="profile-card-setting">
                  <span className="profile-setting-label">Color del perfil</span>
                  <div
                    className="color-swatches color-swatches--compact"
                    role="group"
                    aria-label={`Color de ${profile.label}`}
                  >
                    {PROFILE_COLOR_OPTIONS.map((option) => (
                      <button
                        key={option.id}
                        type="button"
                        className={`color-swatch color-swatch--sm${currentColor === option.id ? " color-swatch--active" : ""}`}
                        style={{ backgroundColor: option.bg, borderColor: option.accent }}
                        aria-label={`Cambiar color de ${profile.label} a ${option.label}`}
                        aria-pressed={currentColor === option.id}
                        disabled={state.readError !== null}
                        onClick={() => onChangeProfileColor(profile.id, option.id)}
                      >
                        <span
                          className="color-swatch-dot"
                          style={{ backgroundColor: option.fg }}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="profile-card-setting profile-card-setting--switch">
                  <div>
                    <span className="profile-setting-label">Rincón Montessori</span>
                    <p className="profile-setting-hint">
                      Apágalo si prefieres solo videos (ej. antes de dormir)
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={montessoriOn}
                    aria-label={`Rincón Montessori para ${profile.label}`}
                    className={`calm-switch${montessoriOn ? " calm-switch--on" : ""}`}
                    disabled={state.readError !== null}
                    onClick={() =>
                      onUpdateProfileSettings(profile.id, {
                        montessoriEnabled: !montessoriOn,
                      })
                    }
                  >
                    <span className="calm-switch-thumb" aria-hidden="true" />
                  </button>
                </div>

                <div className="profile-card-footer">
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
                    Modo niño
                  </button>
                </div>
              </li>
            );
          })}
          </ul>
        </HorizontalShelf>

        {/* 2. Calm Screen-Time Routine (Hours & Minutes) */}
        <div className="surface-card settings-panel">
          <div className="routine-card-head">
            <span className="settings-icon-badge" aria-hidden="true">
              <Clock size={22} weight="duotone" />
            </span>
            <div>
              <h3>Rutina de calma (tiempo de pantalla)</h3>
              <p className="field-hint">
                Elige cuántos videos, minutos u horas durará la sesión del modo niño antes de la despedida tranquila.
              </p>
            </div>
          </div>

          <div className="level-pills" role="group" aria-label="Elegir rutina de calma">
            {ROUTINE_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                className={`level-pill${routinePreset === preset.id ? " level-pill--active" : ""}`}
                aria-pressed={routinePreset === preset.id}
                onClick={() => onChangeRoutinePreset(preset.id)}
              >
                {preset.label}
              </button>
            ))}
            <button
              type="button"
              className={`level-pill${routinePreset === "custom-minutes" ? " level-pill--active" : ""}`}
              aria-pressed={routinePreset === "custom-minutes"}
              onClick={() => onChangeRoutinePreset("custom-minutes")}
            >
              Elegir reloj (h / min)
            </button>
          </div>

          {routinePreset === "custom-minutes" && (
            <div className="clock-picker-box">
              <div className="clock-field">
                <label htmlFor="custom-routine-hours">Horas</label>
                <select
                  id="custom-routine-hours"
                  value={customHours}
                  onChange={(event) => {
                    const nextH = Number.parseInt(event.currentTarget.value, 10);
                    onChangeCustomMinutes(hoursAndMinutesToTotal(nextH, customMins));
                  }}
                >
                  {[0, 1, 2, 3, 4].map((h) => (
                    <option key={h} value={h}>
                      {h} {h === 1 ? "hora" : "horas"}
                    </option>
                  ))}
                </select>
              </div>
              <div className="clock-field">
                <label htmlFor="custom-routine-minutes">Minutos</label>
                <select
                  id="custom-routine-minutes"
                  value={customMins}
                  onChange={(event) => {
                    const nextM = Number.parseInt(event.currentTarget.value, 10);
                    onChangeCustomMinutes(hoursAndMinutesToTotal(customHours, nextM));
                  }}
                >
                  {[0, 5, 10, 15, 20, 25, 30, 40, 45, 50, 55].map((m) => (
                    <option key={m} value={m}>
                      {m} min
                    </option>
                  ))}
                </select>
              </div>
              <p className="clock-summary">
                Sesión configurada:{" "}
                <strong>
                  {customHours > 0 ? `${customHours} h ` : ""}
                  {customMins > 0 || customHours === 0 ? `${customMins} min` : ""}
                </strong>
              </p>
            </div>
          )}

          <div className="visual-routine-config">
            <div>
              <span className="profile-setting-label">
                Tablero visual al terminar (transición Montessori sin llantos)
              </span>
              <p className="field-hint">
                Cuando termine la sesión, el modo niño mostrará visualmente qué actividad real sigue en casa.
              </p>
            </div>
            <div className="level-pills" role="group" aria-label="Elegir plan visual de transición">
              {VISUAL_ROUTINE_PLANS.map((plan) => (
                <button
                  key={plan.id}
                  type="button"
                  className={`level-pill${visualPlanId === plan.id ? " level-pill--active" : ""}`}
                  aria-pressed={visualPlanId === plan.id}
                  onClick={() => onChangeVisualPlanId(plan.id)}
                >
                  {plan.label}
                </button>
              ))}
            </div>
            <VisualRoutineBoard plan={getVisualRoutinePlan(visualPlanId)} compact />
          </div>
        </div>

        {/* 4. Appearance & Night Mode (Symmetrical & Aligned) */}
        <div className="surface-card settings-panel">
          <h3>Apariencia y modo nocturno</h3>
          <p className="field-hint">
            Configura el tema claro u oscuro cálido por separado para adultos y niños.
          </p>
          <div className="theme-settings-grid">
            <div className="theme-setting-card">
              <div className="theme-setting-head">
                <ShieldCheck size={20} weight="duotone" aria-hidden="true" />
                <div>
                  <strong>Espacio adulto</strong>
                  <p className="field-hint">Panel familiar y catálogo</p>
                </div>
              </div>
              <div className="theme-segmented-equal" role="group" aria-label="Tema del espacio adulto">
                <button
                  type="button"
                  className={`theme-seg-btn${theme.adultTheme === "light" ? " theme-seg-btn--active" : ""}`}
                  aria-pressed={theme.adultTheme === "light"}
                  onClick={() => onChangeAdultTheme("light")}
                >
                  <Sun size={16} weight="duotone" aria-hidden="true" />
                  Claro
                </button>
                <button
                  type="button"
                  className={`theme-seg-btn${theme.adultTheme === "dark" ? " theme-seg-btn--active" : ""}`}
                  aria-pressed={theme.adultTheme === "dark"}
                  onClick={() => onChangeAdultTheme("dark")}
                >
                  <Moon size={16} weight="duotone" aria-hidden="true" />
                  Oscuro
                </button>
              </div>
            </div>

            <div className="theme-setting-card">
              <div className="theme-setting-head">
                <Baby size={20} weight="duotone" aria-hidden="true" />
                <div>
                  <strong>Modo niño</strong>
                  <p className="field-hint">Suave para la tarde o la noche</p>
                </div>
              </div>
              <div className="theme-segmented-equal" role="group" aria-label="Tema del modo niño">
                <button
                  type="button"
                  className={`theme-seg-btn${theme.childTheme === "light" ? " theme-seg-btn--active" : ""}`}
                  aria-pressed={theme.childTheme === "light"}
                  onClick={() => onChangeChildTheme("light")}
                >
                  <Sun size={16} weight="duotone" aria-hidden="true" />
                  Claro
                </button>
                <button
                  type="button"
                  className={`theme-seg-btn${theme.childTheme === "dark" ? " theme-seg-btn--active" : ""}`}
                  aria-pressed={theme.childTheme === "dark"}
                  onClick={() => onChangeChildTheme("dark")}
                >
                  <Moon size={16} weight="duotone" aria-hidden="true" />
                  Oscuro
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showCreateModal && (
        <CalmModal
          kicker="Nuevo perfil infantil"
          title="Agregar perfil"
          titleId="create-profile-modal-title"
          onClose={() => setShowCreateModal(false)}
        >
          <form
            className="edit-video-modal-form"
            onSubmit={(event) => {
              event.preventDefault();
              if (onCreateProfile(newProfileName.trim(), newProfileColor)) {
                setNewProfileName("");
                setShowCreateModal(false);
              }
            }}
          >
            <div className="field-group">
              <label htmlFor="new-profile-name">Nombre corto o apodo</label>
              <input
                id="new-profile-name"
                type="text"
                maxLength={40}
                placeholder="Ej. Sofía o Lucas"
                value={newProfileName}
                onChange={(event) => setNewProfileName(event.currentTarget.value)}
                disabled={state.readError !== null}
              />
            </div>

            <div className="field-group">
              <span className="field-label">Color del perfil</span>
              <div className="color-swatches" role="group" aria-label="Color para el nuevo perfil">
                {PROFILE_COLOR_OPTIONS.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    className={`color-swatch${newProfileColor === option.id ? " color-swatch--active" : ""}`}
                    style={{ backgroundColor: option.bg, borderColor: option.accent }}
                    aria-label={`Color ${option.label}`}
                    aria-pressed={newProfileColor === option.id}
                    onClick={() => setNewProfileColor(option.id)}
                  >
                    <span className="color-swatch-dot" style={{ backgroundColor: option.fg }} />
                  </button>
                ))}
              </div>
            </div>

            <div className="delete-modal-actions">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setShowCreateModal(false)}
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="btn-primary"
                disabled={state.readError !== null}
              >
                <PlusCircle size={18} weight="duotone" aria-hidden="true" />
                Crear perfil
              </button>
            </div>
          </form>
        </CalmModal>
      )}

      {profileToDelete && (
        <CalmModal
          kicker="Eliminar perfil infantil"
          title={profileToDelete.label}
          titleId="delete-profile-modal-title"
          onClose={() => setProfileToDelete(null)}
        >
          <div className="delete-modal-body">
            <p className="section-subtitle">
              Se eliminará este perfil y su lista de videos aprobados en este dispositivo. Los videos del catálogo familiar seguirán intactos.
            </p>
            <div className="delete-modal-actions">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setProfileToDelete(null)}
              >
                Cancelar
              </button>
              <button
                type="button"
                className="btn-danger-solid"
                onClick={() => {
                  if (onDeleteProfile(profileToDelete.id)) {
                    setProfileToDelete(null);
                  }
                }}
              >
                <Trash size={17} weight="duotone" aria-hidden="true" />
                Sí, eliminar perfil
              </button>
            </div>
          </div>
        </CalmModal>
      )}
    </section>
  );
}
