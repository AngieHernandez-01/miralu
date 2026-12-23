import { useState } from "react";
import {
  ArrowsClockwise,
  CloudCheck,
  CloudSlash,
  EnvelopeSimple,
  GoogleLogo,
  SignOut,
} from "@phosphor-icons/react";
import { getSupabaseClient, isSupabaseConfigured } from "../supabase-client";

export interface AuthUserSummary {
  id: string;
  email: string;
  name?: string;
}

export type CloudSyncStatus = "idle" | "syncing" | "synced" | "error";

export interface FamilyAccountCardProps {
  user: AuthUserSummary | null;
  syncStatus: CloudSyncStatus;
  syncError: string | null;
  onSyncNow(): void;
  onSignedOut(): void;
  compact?: boolean;
  initialEmailMode?: "signin" | "signup";
  expandEmailByDefault?: boolean;
}

export function FamilyAccountCard({
  user,
  syncStatus,
  syncError,
  onSyncNow,
  onSignedOut,
  compact = false,
  initialEmailMode = "signin",
  expandEmailByDefault = false,
}: FamilyAccountCardProps) {
  const configured = isSupabaseConfigured();
  const [showEmailForm, setShowEmailForm] = useState(expandEmailByDefault);
  const [emailMode, setEmailMode] = useState<"signin" | "signup">(initialEmailMode);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [authMessage, setAuthMessage] = useState<{ kind: "status" | "error"; text: string } | null>(
    null,
  );

  const handleGoogleSignIn = async () => {
    const client = getSupabaseClient();
    if (!client) return;
    setBusy(true);
    setAuthMessage(null);
    const { error } = await client.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: typeof window !== "undefined" ? window.location.origin : undefined,
      },
    });
    if (error) {
      setAuthMessage({ kind: "error", text: "No se pudo abrir el inicio de sesión con Google." });
      setBusy(false);
    }
  };

  const handleEmailSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const client = getSupabaseClient();
    if (!client) return;
    if (!email.trim() || password.length < 6) {
      setAuthMessage({
        kind: "error",
        text: "Escribe tu correo y una contraseña de al menos 6 caracteres.",
      });
      return;
    }
    setBusy(true);
    setAuthMessage(null);
    if (emailMode === "signup") {
      const { error } = await client.auth.signUp({
        email: email.trim(),
        password,
        options: {
          emailRedirectTo: typeof window !== "undefined" ? window.location.origin : undefined,
        },
      });
      if (error) {
        setAuthMessage({ kind: "error", text: error.message });
      } else {
        setAuthMessage({
          kind: "status",
          text: "Cuenta creada. Revisa tu correo si Supabase solicita confirmación.",
        });
      }
    } else {
      const { error } = await client.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (error) {
        setAuthMessage({
          kind: "error",
          text: "Correo o contraseña incorrectos. Intenta nuevamente.",
        });
      }
    }
    setBusy(false);
  };

  const handleSignOut = async () => {
    const client = getSupabaseClient();
    if (!client) return;
    setBusy(true);
    await client.auth.signOut();
    setBusy(false);
    onSignedOut();
  };

  if (!configured) {
    if (compact) return null;
    return (
      <div className="surface-card settings-panel account-card">
        <div className="account-card-head">
          <span className="settings-icon-badge" aria-hidden="true">
            <CloudSlash size={22} weight="duotone" />
          </span>
          <div>
            <h3>Cuenta familiar y sincronización</h3>
            <p className="field-hint">
              Actualmente estás en modo local (guardado solo en este dispositivo). Cuando configures las variables de Supabase, aquí podrás iniciar sesión con Google o correo.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (user) {
    return (
      <div className={`surface-card settings-panel account-card${compact ? " account-card--compact" : ""}`}>
        <div className="account-card-head">
          <span className="settings-icon-badge" aria-hidden="true">
            <CloudCheck size={22} weight="duotone" />
          </span>
          <div className="account-card-info">
            <h3>{compact ? "Sincronización familiar activa" : "Cuenta familiar conectada"}</h3>
            <p className="field-hint">
              {user.name ? `${user.name} · ` : ""}
              {user.email}
              {" · "}
              {syncStatus === "syncing"
                ? "Sincronizando..."
                : syncStatus === "error"
                  ? "Error al sincronizar"
                  : "Sincronizado en la nube"}
            </p>
            {syncError && (
              <p className="feedback feedback--error" role="alert">
                {syncError}
              </p>
            )}
          </div>
          <div className="account-card-actions">
            <button
              type="button"
              className="btn-secondary btn-sm"
              disabled={busy || syncStatus === "syncing"}
              onClick={onSyncNow}
            >
              <ArrowsClockwise size={16} weight="duotone" aria-hidden="true" />
              Sincronizar
            </button>
            <button
              type="button"
              className="btn-ghost btn-sm"
              disabled={busy}
              onClick={handleSignOut}
            >
              <SignOut size={16} weight="duotone" aria-hidden="true" />
              Cerrar sesión
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`surface-card settings-panel account-card${compact ? " account-card--compact" : ""}`}>
      <div className="account-card-head">
        <span className="settings-icon-badge" aria-hidden="true">
          <CloudCheck size={22} weight="duotone" />
        </span>
        <div className="account-card-info">
          <h3>Sincroniza tu familia en la nube</h3>
          <p className="field-hint">
            Inicia sesión para guardar tus perfiles, videos aprobados, categorías y juegos y usarlos en tu celular, tablet y computadora.
          </p>
        </div>
      </div>

      <div className="account-auth-actions">
        <button
          type="button"
          className="btn-primary"
          disabled={busy}
          onClick={handleGoogleSignIn}
        >
          <GoogleLogo size={18} weight="bold" aria-hidden="true" />
          Continuar con Google
        </button>
        <button
          type="button"
          className="btn-secondary"
          disabled={busy}
          onClick={() => {
            setShowEmailForm((prev) => !prev);
            setAuthMessage(null);
          }}
        >
          <EnvelopeSimple size={18} weight="duotone" aria-hidden="true" />
          {showEmailForm ? "Ocultar correo" : "Usar correo y contraseña"}
        </button>
      </div>

      {showEmailForm && (
        <form className="account-email-form" onSubmit={handleEmailSubmit}>
          <div className="field-row">
            <div className="field-group">
              <label htmlFor="family-auth-email">Correo electrónico</label>
              <input
                id="family-auth-email"
                type="email"
                autoComplete="email"
                placeholder="mama@ejemplo.com"
                value={email}
                onChange={(event) => setEmail(event.currentTarget.value)}
                disabled={busy}
              />
            </div>
            <div className="field-group">
              <label htmlFor="family-auth-password">Contraseña</label>
              <input
                id="family-auth-password"
                type="password"
                autoComplete={emailMode === "signup" ? "new-password" : "current-password"}
                placeholder="Mínimo 6 caracteres"
                value={password}
                onChange={(event) => setPassword(event.currentTarget.value)}
                disabled={busy}
              />
            </div>
          </div>
          <div className="account-email-footer">
            <button type="submit" className="btn-primary btn-sm" disabled={busy}>
              {emailMode === "signup" ? "Crear cuenta familiar" : "Iniciar sesión"}
            </button>
            <button
              type="button"
              className="inline-link-btn"
              onClick={() => {
                setEmailMode((prev) => (prev === "signin" ? "signup" : "signin"));
                setAuthMessage(null);
              }}
            >
              {emailMode === "signin"
                ? "¿Primera vez? Crear cuenta"
                : "¿Ya tienes cuenta? Iniciar sesión"}
            </button>
          </div>
        </form>
      )}

      {authMessage && (
        <p
          className={`feedback feedback--${authMessage.kind}`}
          role={authMessage.kind === "error" ? "alert" : "status"}
        >
          {authMessage.text}
        </p>
      )}
    </div>
  );
}
