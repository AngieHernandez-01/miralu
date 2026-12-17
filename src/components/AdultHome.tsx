import { Baby, FilmStrip, LinkSimple, Sun } from "@phosphor-icons/react";
import type { LibrarySnapshot } from "../library-controller";
import seedAwakensCover from "../assets/covers/la-semilla-que-despierta.jpg";
import { ProfileAvatar, VideoCover } from "../VideoCover";

export type AdultSection = "home" | "videos" | "games" | "add" | "profiles" | "devices";

export interface AdultHomeProps {
  state: LibrarySnapshot;
  onSelectProfile(profileId: string): void;
  onOpenChildMode(profileId: string): void;
  onNavigate(section: AdultSection): void;
}

export function AdultHome({
  state,
  onSelectProfile,
  onOpenChildMode,
  onNavigate,
}: AdultHomeProps) {
  return (
    <section className="adult-section" aria-labelledby="adult-home-title">
      <div className="home-hero-card">
        <div className="home-hero-copy">
          <span className="eyebrow-pill">
            <Sun size={16} weight="duotone" aria-hidden="true" />
            Biblioteca familiar sin ruido
          </span>
          <h2 id="adult-home-title">Tú eliges los videos, ellos disfrutan en calma</h2>
          <p>
            Elige videos del catálogo o pega tus enlaces favoritos, apruébalos para cada niño y abre el modo infantil protegido con verificación para adultos.
          </p>
          <div className="home-hero-actions">
            <button type="button" className="btn-primary btn-lg" onClick={() => onNavigate("videos")}>
              <FilmStrip size={20} weight="duotone" aria-hidden="true" />
              Explorar catálogo
            </button>
            <button type="button" className="btn-secondary btn-lg" onClick={() => onNavigate("add")}>
              <LinkSimple size={20} weight="duotone" aria-hidden="true" />
              Agregar video
            </button>
          </div>
        </div>
        <div className="home-hero-art" aria-hidden="true">
          <VideoCover
            itemId="home-hero"
            theme="nature"
            coverImageUrl={seedAwakensCover}
          />
        </div>
      </div>

      <div className="home-block">
        <div className="home-block-header">
          <h3>Tus perfiles infantiles</h3>
          <button type="button" className="text-link-btn" onClick={() => onNavigate("profiles")}>
            Administrar perfiles
          </button>
        </div>
        <ul className="family-cards-grid">
          {state.profiles.map((profile, index) => {
            const count = state.approvedCountByProfile[profile.id] ?? 0;
            const isSelected = profile.id === state.selectedProfile.id;
            return (
              <li
                key={profile.id}
                className={`surface-card family-profile-card${isSelected ? " family-profile-card--active" : ""}`}
              >
                <div className="family-profile-top">
                  <ProfileAvatar
                    label={profile.label}
                    index={index}
                    color={profile.color}
                    size="lg"
                  />
                  <div>
                    <h4>{profile.label}</h4>
                    <p className="family-profile-count">
                      {count} {count === 1 ? "video aprobado" : "videos aprobados"}
                    </p>
                  </div>
                </div>
                <div className="family-profile-actions">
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
                    Abrir modo niño
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="how-it-works-strip" aria-label="Cómo funciona Miralú">
        <div className="how-step">
          <span className="step-badge">1</span>
          <div>
            <strong>Explora o pega un link</strong>
            <p>Usa el catálogo o agrega un video de YouTube en segundos.</p>
          </div>
        </div>
        <div className="how-step">
          <span className="step-badge">2</span>
          <div>
            <strong>Aprueba por niño</strong>
            <p>Cada perfil tiene su propia biblioteca y actividad sin pantalla.</p>
          </div>
        </div>
        <div className="how-step">
          <span className="step-badge">3</span>
          <div>
            <strong>Modo niño protegido</strong>
            <p>Salir del modo niño o abrir enlaces externos pide verificación matemática.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
