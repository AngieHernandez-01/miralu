import {
  BookOpenText,
  CheckCircle,
  CloudCheck,
  ClockAfternoon,
  FilmStrip,
  Heart,
  LockSimple,
  PlayCircle,
  Shapes,
  ShieldCheck,
  SlidersHorizontal,
  UserPlus,
  SignIn,
} from "@phosphor-icons/react";
import { MiraluLogo } from "./MiraluLogo";
import luloCover from "../assets/covers/lulo-el-caracol.jpg";
import seedCover from "../assets/covers/la-semilla-que-despierta.jpg";
import cloudsCover from "../assets/covers/respira-como-las-nubes.jpg";

export type LandingAuthMode = "signin" | "signup";

export interface LandingPageProps {
  theme?: "light" | "dark";
  onOpenAuth(mode: LandingAuthMode): void;
  onTryDemo(): void;
}

const VALUE_PILLARS = [
  {
    icon: FilmStrip,
    tone: "sage" as const,
    title: "Curaduría 100% familiar",
    description:
      "Aprueba videos por cada perfil, organiza categorías propias, agrega enlaces de YouTube o archivos locales y disfruta cuentos originales narrados.",
  },
  {
    icon: Shapes,
    tone: "honey" as const,
    title: "Actividades Montessori + taller propio",
    description:
      "Incluye Lección en 3 pasos, Torre Rosa, Trazos de lija, Campanas, Ciclos de la naturaleza y un creador para diseñar juegos hechos en casa.",
  },
  {
    icon: ClockAfternoon,
    tone: "sky" as const,
    title: "Transiciones suaves sin llantos",
    description:
      "Define rutinas por tiempo o cantidad de videos, muestra un tablero visual con los pasos físicos al terminar y protege la salida con puerta matemática.",
  },
  {
    icon: BookOpenText,
    tone: "terracotta" as const,
    title: "Diario tranquilo y cero adicción",
    description:
      "Sin anuncios, sin puntajes, sin rachas ni reproducción automática. Incluye preguntas guía para conversar en familia después de cada historia.",
  },
];

export function LandingPage({
  theme = "light",
  onOpenAuth,
  onTryDemo,
}: LandingPageProps) {
  return (
    <div className="landing-page" data-theme={theme}>
      <header className="landing-header">
        <div className="landing-container landing-header-inner">
          <div className="landing-brand">
            <MiraluLogo size={40} />
            <div>
              <span className="landing-brand-name">Miralú</span>
              <span className="landing-brand-tag">Biblioteca Montessori familiar</span>
            </div>
          </div>

          <nav className="landing-header-actions" aria-label="Acceso a la cuenta">
            <button
              type="button"
              className="btn-secondary btn-sm"
              onClick={() => onOpenAuth("signin")}
            >
              <SignIn size={16} weight="duotone" aria-hidden="true" />
              Iniciar sesión
            </button>
            <button
              type="button"
              className="btn-primary btn-sm"
              onClick={() => onOpenAuth("signup")}
            >
              <UserPlus size={16} weight="duotone" aria-hidden="true" />
              Registrarse
            </button>
          </nav>
        </div>
      </header>

      <main className="landing-main">
        <section className="landing-hero" aria-labelledby="landing-hero-title">
          <div className="landing-container landing-hero-grid">
            <div className="landing-hero-copy">
              <p className="landing-kicker">Para infancias de 0 a 6 años · Enfoque Montessori</p>
              <h1 id="landing-hero-title">
                Videos tranquilos y aprendizaje Montessori, elegidos 100% por mamá y papá.
              </h1>
              <p className="landing-lead">
                Miralú es una biblioteca familiar sin anuncios, sin algoritmos ni sobreestimulación.
                Tú decides qué ve y qué juega cada niño, mientras ellos exploran un espacio cálido
                pensado para quienes aún no leen.
              </p>

              <div className="landing-hero-ctas">
                <button
                  type="button"
                  className="btn-primary btn-lg"
                  onClick={() => onOpenAuth("signup")}
                >
                  <UserPlus size={19} weight="duotone" aria-hidden="true" />
                  Crear cuenta gratis
                </button>
                <button
                  type="button"
                  className="btn-secondary btn-lg"
                  onClick={onTryDemo}
                >
                  <PlayCircle size={19} weight="duotone" aria-hidden="true" />
                  Probar demo sin cuenta
                </button>
              </div>

              <ul className="landing-trust-list" aria-label="Principios de Miralú">
                <li>
                  <ShieldCheck size={18} weight="duotone" aria-hidden="true" />
                  <span>Sin anuncios ni rastreo</span>
                </li>
                <li>
                  <CloudCheck size={18} weight="duotone" aria-hidden="true" />
                  <span>Sincronización con Google o correo</span>
                </li>
                <li>
                  <LockSimple size={18} weight="duotone" aria-hidden="true" />
                  <span>Modo niño aislado con puerta parental</span>
                </li>
              </ul>
            </div>

            <div className="landing-showcase" aria-hidden="true">
              <figure className="landing-showcase-main surface-card">
                <img
                  src={luloCover}
                  alt=""
                  className="landing-showcase-img"
                />
                <figcaption className="landing-showcase-caption">
                  <span className="landing-pill-tag">Cuento original narrado</span>
                  <strong>Lulo, el caracol que escuchó la lluvia</strong>
                  <span>Ilustración en acuarela · ritmo sereno para pre-lectores</span>
                </figcaption>
              </figure>

              <div className="landing-showcase-pair">
                <figure className="landing-showcase-mini surface-card">
                  <img src={seedCover} alt="" className="landing-showcase-mini-img" />
                  <figcaption>
                    <strong>La semilla que despierta</strong>
                    <span>Naturaleza · 1 min</span>
                  </figcaption>
                </figure>
                <figure className="landing-showcase-mini surface-card">
                  <img src={cloudsCover} alt="" className="landing-showcase-mini-img" />
                  <figcaption>
                    <strong>Respira como las nubes</strong>
                    <span>Calma · 1 min</span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        <section className="landing-section" aria-labelledby="landing-pillars-title">
          <div className="landing-container">
            <div className="landing-section-head">
              <p className="landing-kicker">Qué incluye Miralú</p>
              <h2 id="landing-pillars-title">
                Un entorno digital diseñado con respeto por el ritmo infantil
              </h2>
            </div>

            <div className="landing-pillars-grid">
              {VALUE_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <article key={pillar.title} className="surface-card landing-pillar-card">
                    <span
                      className={`landing-pillar-icon landing-pillar-icon--${pillar.tone}`}
                      aria-hidden="true"
                    >
                      <Icon size={24} weight="duotone" />
                    </span>
                    <h3>{pillar.title}</h3>
                    <p>{pillar.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="landing-section landing-spaces-section" aria-labelledby="landing-spaces-title">
          <div className="landing-container">
            <div className="landing-section-head">
              <p className="landing-kicker">Arquitectura segura</p>
              <h2 id="landing-spaces-title">Dos espacios completamente separados</h2>
            </div>

            <div className="landing-spaces-grid">
              <article className="surface-card landing-space-card">
                <div className="landing-space-head">
                  <span className="landing-pillar-icon landing-pillar-icon--sage" aria-hidden="true">
                    <SlidersHorizontal size={22} weight="duotone" />
                  </span>
                  <div>
                    <p className="landing-kicker">Para mamá y papá</p>
                    <h3>Espacio Adulto</h3>
                  </div>
                </div>
                <ul className="landing-check-list">
                  <li>
                    <CheckCircle size={18} weight="duotone" aria-hidden="true" />
                    <span>Crea perfiles independientes por hijo con etapa y biblioteca propia.</span>
                  </li>
                  <li>
                    <CheckCircle size={18} weight="duotone" aria-hidden="true" />
                    <span>Aprueba videos o series completas y añade tus propios enlaces en segundos.</span>
                  </li>
                  <li>
                    <CheckCircle size={18} weight="duotone" aria-hidden="true" />
                    <span>Sincroniza todo entre celular, tablet y computadora con tu cuenta familiar.</span>
                  </li>
                </ul>
              </article>

              <article className="surface-card landing-space-card landing-space-card--child">
                <div className="landing-space-head">
                  <span className="landing-pillar-icon landing-pillar-icon--honey" aria-hidden="true">
                    <Heart size={22} weight="duotone" />
                  </span>
                  <div>
                    <p className="landing-kicker">Para niños de 0 a 6 años</p>
                    <h3>Modo Niño</h3>
                  </div>
                </div>
                <ul className="landing-check-list">
                  <li>
                    <CheckCircle size={18} weight="duotone" aria-hidden="true" />
                    <span>Tarjetas visuales grandes estilo álbum ilustrado, sin necesidad de leer.</span>
                  </li>
                  <li>
                    <CheckCircle size={18} weight="duotone" aria-hidden="true" />
                    <span>Cero buscadores, cero videos sugeridos y cero enlaces externos sin permiso.</span>
                  </li>
                  <li>
                    <CheckCircle size={18} weight="duotone" aria-hidden="true" />
                    <span>Al acabar la rutina, aparece un cierre sereno con su tablero visual del hogar.</span>
                  </li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section className="landing-section" aria-labelledby="landing-cta-title">
          <div className="landing-container">
            <div className="surface-card landing-cta-banner">
              <div>
                <p className="landing-kicker">Listo para explorar</p>
                <h2 id="landing-cta-title">Empieza hoy con tu biblioteca tranquila</h2>
                <p className="landing-cta-copy">
                  Puedes crear tu cuenta familiar para sincronizar en la nube o probar la experiencia
                  completa de inmediato en modo local.
                </p>
              </div>
              <div className="landing-hero-ctas">
                <button
                  type="button"
                  className="btn-primary btn-lg"
                  onClick={() => onOpenAuth("signup")}
                >
                  <UserPlus size={19} weight="duotone" aria-hidden="true" />
                  Crear cuenta gratis
                </button>
                <button
                  type="button"
                  className="btn-secondary btn-lg"
                  onClick={onTryDemo}
                >
                  <PlayCircle size={19} weight="duotone" aria-hidden="true" />
                  Probar demo sin cuenta
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="landing-footer">
        <div className="landing-container landing-footer-inner">
          <div className="landing-footer-brand">
            <MiraluLogo size={28} />
            <span>Miralú · Biblioteca Montessori curada por la familia</span>
          </div>
          <p className="landing-footer-credit">
            © 2026{" "}
            <a
              href="https://angiehernandez.dev/"
              target="_blank"
              rel="noopener noreferrer"
              className="landing-footer-link"
            >
              Angie Hernández
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
