import type { LocalProfile } from "../profile-repository";
import { ProfileAvatar } from "../VideoCover";

export interface ProfileSwitcherBarProps {
  profiles: readonly LocalProfile[];
  selectedProfileId: string;
  title?: string;
  subtitle?: string;
  summary?: string;
  onSelectProfile(profileId: string): void;
}

/**
 * Clear, reusable "Seleccionar perfil" card for Adult Mode screens
 * so parents immediately see which child profile they are configuring.
 */
export function ProfileSwitcherBar({
  profiles,
  selectedProfileId,
  title = "Seleccionar perfil",
  subtitle = "Elige el niño o niña para el que quieres activar o ajustar esta sección.",
  summary,
  onSelectProfile,
}: ProfileSwitcherBarProps) {
  return (
    <section className="profile-switcher-card" aria-label={title}>
      <div className="profile-switcher-head">
        <div>
          <span className="profile-switcher-kicker">{title}</span>
          <p className="profile-switcher-sub">{subtitle}</p>
        </div>
        {summary && <span className="profile-switcher-summary">{summary}</span>}
      </div>

      <div className="profile-switcher-buttons" role="group" aria-label={title}>
        {profiles.map((profile, idx) => {
          const active = profile.id === selectedProfileId;
          return (
            <button
              key={profile.id}
              type="button"
              className={`profile-switch-btn${active ? " profile-switch-btn--active" : ""}`}
              aria-pressed={active}
              onClick={() => onSelectProfile(profile.id)}
            >
              <ProfileAvatar
                label={profile.label}
                index={idx}
                color={profile.color}
                size="sm"
              />
              <span className="profile-switch-name">{profile.label}</span>
              {active && <span className="profile-switch-tag">Activo</span>}
            </button>
          );
        })}
      </div>
    </section>
  );
}
