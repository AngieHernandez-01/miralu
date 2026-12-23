import {
  Baby,
  CloudCheck,
  Compass,
  Devices,
  House,
  Moon,
  PlusCircle,
  PuzzlePiece,
  ShieldCheck,
  SignOut,
  Sun,
  UsersThree,
} from "@phosphor-icons/react";
import type { ThemeMode } from "../theme-repository";
import type { AdultSection } from "./AdultHome";
import { MiraluLogo } from "./MiraluLogo";

const NAV_ITEMS: readonly {
  id: AdultSection;
  label: string;
  shortLabel: string;
  icon: typeof House;
}[] = [
  { id: "home", label: "Inicio", shortLabel: "Inicio", icon: House },
  { id: "videos", label: "Catálogo", shortLabel: "Catálogo", icon: Compass },
  { id: "games", label: "Juegos", shortLabel: "Juegos", icon: PuzzlePiece },
  { id: "add", label: "Agregar video", shortLabel: "Agregar", icon: PlusCircle },
  { id: "profiles", label: "Perfiles", shortLabel: "Perfiles", icon: UsersThree },
  { id: "devices", label: "Dispositivos", shortLabel: "Equipos", icon: Devices },
];

export interface AdultNavigationProps {
  section: AdultSection;
  adultTheme: ThemeMode;
  onChangeSection(section: AdultSection): void;
  onToggleAdultTheme(): void;
  onLaunchChildMode(): void;
  onSignOut?: () => void;
}

export function AdultSidebar({
  section,
  adultTheme,
  onChangeSection,
  onToggleAdultTheme,
  onLaunchChildMode,
  onSignOut,
}: AdultNavigationProps) {
  return (
    <aside className="adult-sidebar" aria-label="Navegación principal">
      <div className="sidebar-brand">
        <MiraluLogo size={42} />
        <div>
          <h1 id="app-title" className="brand-name">Miralú</h1>
          <p className="brand-tagline">Espacio adulto</p>
        </div>
      </div>

      <nav className="sidebar-nav" aria-label="Secciones de espacio adulto">
        {NAV_ITEMS.map((nav) => {
          const Icon = nav.icon;
          const active = section === nav.id;
          return (
            <button
              key={nav.id}
              type="button"
              className={`sidebar-link${active ? " sidebar-link--active" : ""}`}
              aria-current={active ? "page" : undefined}
              onClick={() => onChangeSection(nav.id)}
            >
              <Icon size={20} weight="duotone" aria-hidden="true" />
              <span>{nav.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <button
          type="button"
          className="sidebar-theme-toggle"
          aria-label={
            adultTheme === "dark" ? "Cambiar espacio adulto a modo claro" : "Cambiar espacio adulto a modo oscuro"
          }
          onClick={onToggleAdultTheme}
        >
          {adultTheme === "dark" ? (
            <>
              <Sun size={18} weight="duotone" aria-hidden="true" />
              <span>Tema claro</span>
            </>
          ) : (
            <>
              <Moon size={18} weight="duotone" aria-hidden="true" />
              <span>Tema oscuro</span>
            </>
          )}
        </button>

        <button
          type="button"
          className="sidebar-child-launch"
          onClick={onLaunchChildMode}
        >
          <Baby size={20} weight="duotone" aria-hidden="true" />
          <span>Abrir modo niño</span>
        </button>

        {onSignOut && (
          <button
            type="button"
            className="sidebar-theme-toggle"
            onClick={onSignOut}
          >
            <SignOut size={18} weight="duotone" aria-hidden="true" />
            <span>Cerrar sesión</span>
          </button>
        )}

        <p className="sidebar-local-note">
          {onSignOut ? (
            <>
              <CloudCheck size={15} weight="duotone" aria-hidden="true" />
              Sincronizado en la nube
            </>
          ) : (
            <>
              <ShieldCheck size={15} weight="duotone" aria-hidden="true" />
              Guardado en este dispositivo
            </>
          )}
        </p>
      </div>
    </aside>
  );
}

export function MobileTopbar({
  adultTheme,
  onToggleAdultTheme,
  onLaunchChildMode,
  onSignOut,
}: Pick<
  AdultNavigationProps,
  "adultTheme" | "onToggleAdultTheme" | "onLaunchChildMode" | "onSignOut"
>) {
  return (
    <header className="mobile-topbar">
      <div className="sidebar-brand">
        <MiraluLogo size={34} />
        <span className="brand-name">Miralú</span>
      </div>
      <div className="mobile-topbar-actions">
        <button
          type="button"
          className="icon-theme-btn"
          aria-label={
            adultTheme === "dark" ? "Cambiar espacio adulto a modo claro" : "Cambiar espacio adulto a modo oscuro"
          }
          onClick={onToggleAdultTheme}
        >
          {adultTheme === "dark" ? (
            <Sun size={19} weight="duotone" aria-hidden="true" />
          ) : (
            <Moon size={19} weight="duotone" aria-hidden="true" />
          )}
        </button>
        {onSignOut && (
          <button
            type="button"
            className="icon-theme-btn"
            aria-label="Cerrar sesión"
            title="Cerrar sesión"
            onClick={onSignOut}
          >
            <SignOut size={19} weight="duotone" aria-hidden="true" />
          </button>
        )}
        <button type="button" className="btn-warm btn-sm" onClick={onLaunchChildMode}>
          <Baby size={18} weight="duotone" aria-hidden="true" />
          Modo niño
        </button>
      </div>
    </header>
  );
}

const MOBILE_NAV_ITEMS = NAV_ITEMS.filter((item) => item.id !== "add");

export function MobileBottomNav({
  section,
  onChangeSection,
}: Pick<AdultNavigationProps, "section" | "onChangeSection">) {
  return (
    <nav className="mobile-bottom-nav" aria-label="Navegación móvil">
      {MOBILE_NAV_ITEMS.map((nav) => {
        const Icon = nav.icon;
        const active = section === nav.id || (nav.id === "videos" && section === "add");
        return (
          <button
            key={nav.id}
            type="button"
            className={`mobile-nav-btn${active ? " mobile-nav-btn--active" : ""}`}
            aria-current={active ? "page" : undefined}
            onClick={() => onChangeSection(nav.id)}
          >
            <Icon size={21} weight="duotone" aria-hidden="true" />
            <span>{nav.shortLabel}</span>
          </button>
        );
      })}
    </nav>
  );
}
