import { CheckCircle } from "@phosphor-icons/react";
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
 * Clean, reusable "Seleccionar perfil" bar for Adult Mode screens.
 * Uses a compact active check icon instead of a wide badge so it never overflows on mobile.
 */
export function ProfileSwitcherBar({
  profiles,
  selectedProfileId,
  title = "Seleccionar perfil",
  subtitle,
  summary,
  onSelectProfile,
}: ProfileSwitcherBarProps) {
  return (
    <section className="profile-switcher-card" aria-label={title}>
      <div className="profile-switcher-head">
        <div>
          <span className="profile-switcher-kicker">{title}</span>
          {subtitle && <p className="profile-switcher-sub">{subtitle}</p>}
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
              {active && (
                <CheckCircle
                  size={17}
                  weight="fill"
                  className="profile-switch-check"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}
