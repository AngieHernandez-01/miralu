import { useState } from "react";
import {
  Baby,
  Clock,
  DeviceTablet,
  FilmStrip,
  Moon,
  PencilSimple,
  PlusCircle,
  Sun,
} from "@phosphor-icons/react";
import type { LibrarySnapshot } from "../library-controller";
import {
  PROFILE_COLOR_OPTIONS,
  type AgeStage,
  type ProfileColor,
} from "../profile-repository";
import {
  ROUTINE_PRESETS,
  type RoutinePresetId,
} from "../session-routine";
import type { ThemeMode, ThemePreferences } from "../theme-repository";
import { ProfileAvatar } from "../VideoCover";
import type { AdultSection } from "./AdultHome";

export interface ProfilesManagerProps {
  state: LibrarySnapshot;
  theme: ThemePreferences;
  routinePreset: RoutinePresetId;
  customMinutes: number;
  onChangeRoutinePreset(preset: RoutinePresetId): void;
  onChangeCustomMinutes(minutes: number): void;
  onChangeAdultTheme(mode: ThemeMode): void;
  onChangeChildTheme(mode: ThemeMode): void;
  onSelectProfile(profileId: string): void;
  onCreateProfile(displayName: string, color?: ProfileColor): boolean;
  onRenameProfile(profileId: string, displayName: string): boolean;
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
  theme,
  routinePreset,
  customMinutes,
  onChangeRoutinePreset,
  onChangeCustomMinutes,
  onChangeAdultTheme,
  onChangeChildTheme,
  onSelectProfile,
  onCreateProfile,
  onRenameProfile,
  onChangeProfileColor,
  onUpdateProfileSettings,
  onOpenChildMode,
  onNavigate,
}: ProfilesManagerProps) {
  const [newProfileName, setNewProfileName] = useState("");
  const [newProfileColor, setNewProfileColor] = useState<ProfileColor>("sage");
  const [editingProfileId, setEditingProfileId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState("");

  return (
    <section className="adult-section" aria-labelledby="adult-profiles-title">
      <div className="section-header">
        <div>
          <p className="section-kicker">Familia y apariencia</p>
          <h2 id="adult-profiles-title">Perfiles infantiles</h2>
          <p className="section-subtitle">
            Personaliza el nombre, el color de cada niño y el tema visual del espacio adulto e infantil.
          </p>
        </div>
      </div>

      <div className="profiles-workspace">
        <form
          className="surface-card profile-create-card"
          onSubmit={(event) => {
            event.preventDefault();
            if (onCreateProfile(newProfileName.trim(), newProfileColor)) {
              setNewProfileName("");
            }
          }}
        >
          <h3>Nuevo perfil infantil</h3>
          <p className="field-hint">
            Usa un apodo o nombre corto (1 a 40 caracteres) y elige su color favorito.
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
                  <ProfileAvatar
                    label={profile.label}
                    index={index}
                    color={profile.color}
                    size="md"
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
                    <div className="profile-row-details">
                      <p className="profile-row-name">{profile.label}</p>
                      <div className="profile-row-meta">
                        <span>
                          {count} {count === 1 ? "video aprobado" : "videos aprobados"}
                        </span>
                        {isSelected && <span className="profile-active-tag">Perfil activo</span>}
                      </div>
                      <div
                        className="color-swatches color-swatches--compact"
                        role="group"
                        aria-label={`Color de ${profile.label}`}
                      >
                        {PROFILE_COLOR_OPTIONS.map((option) => {
                          const currentColor =
                            profile.color ??
                            PROFILE_COLOR_OPTIONS[index % PROFILE_COLOR_OPTIONS.length].id;
                          return (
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
                          );
                        })}
                      </div>
                      <div className="profile-parent-controls">
                        <label className="mini-toggle">
                          <input
                            type="checkbox"
                            checked={profile.montessoriEnabled !== false}
                            disabled={state.readError !== null}
                            onChange={(event) =>
                              onUpdateProfileSettings(profile.id, {
                                montessoriEnabled: event.currentTarget.checked,
                              })
                            }
                          />
                          <span>Rincón Montessori activo (desactívalo para modo solo videos)</span>
                        </label>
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
                        onNavigate("videos");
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

        <div className="surface-card theme-preferences-card">
          <div className="routine-card-head">
            <Clock size={22} weight="duotone" aria-hidden="true" />
            <div>
              <h3>Rutina de calma (límite suave de pantalla)</h3>
              <p className="field-hint">
                Elige cuántos videos o minutos durará la sesión del modo niño. Al terminar, la biblioteca se despide con calma sin alarmas bruscas.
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
              Personalizado
            </button>
          </div>
          {routinePreset === "custom-minutes" && (
            <div className="custom-timer-row">
              <label htmlFor="custom-routine-minutes">Minutos en el reloj:</label>
              <input
                id="custom-routine-minutes"
                type="number"
                min={1}
                max={120}
                value={customMinutes}
                onChange={(event) => {
                  const parsed = Number.parseInt(event.currentTarget.value, 10);
                  if (Number.isFinite(parsed)) onChangeCustomMinutes(parsed);
                }}
              />
              <span className="field-hint">Entre 1 y 120 minutos</span>
            </div>
          )}
        </div>

        <div className="surface-card theme-preferences-card">
          <h3>Apariencia y modo nocturno cálido</h3>
          <p className="field-hint">
            Puedes elegir tema claro o modo oscuro suave de forma independiente para el espacio adulto y el modo niño.
          </p>
          <div className="theme-settings-grid">
            <div className="theme-setting-row">
              <div>
                <strong>Espacio adulto</strong>
                <p className="field-hint">Panel de curaduría y perfiles</p>
              </div>
              <div className="theme-segmented" role="group" aria-label="Tema del espacio adulto">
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

            <div className="theme-setting-row">
              <div>
                <strong>Modo niño</strong>
                <p className="field-hint">Ideal en modo oscuro cálido antes de dormir</p>
              </div>
              <div className="theme-segmented" role="group" aria-label="Tema del modo niño">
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
