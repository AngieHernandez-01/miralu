import { useState } from "react";
import {
  CheckCircle,
  Copy,
  DeviceMobile,
  Key,
  LinkSimple,
  Prohibit,
  ShieldCheck,
} from "@phosphor-icons/react";
import type { LibrarySnapshot } from "../library-controller";
import type {
  LinkedDeviceRecord,
  PairingCodeRecord,
  PairingRepository,
} from "../pairing-repository";
import { PairingValidationError } from "../pairing-repository";
import { ProfileAvatar } from "../VideoCover";

const TTL_OPTIONS = [5, 10, 15] as const;

export interface DevicesManagerProps {
  state: LibrarySnapshot;
  pairingRepository: PairingRepository;
  onSelectProfile(profileId: string): void;
}

function formatClockTime(timestamp: number): string {
  try {
    return new Intl.DateTimeFormat("es", {
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(timestamp));
  } catch {
    return "";
  }
}

export function DevicesManager({
  state,
  pairingRepository,
  onSelectProfile,
}: DevicesManagerProps) {
  const [ttlMinutes, setTtlMinutes] = useState<number>(10);
  const [issuedCode, setIssuedCode] = useState<{
    profileId: string;
    rawCode: string;
    record: PairingCodeRecord;
  } | null>(null);
  const [copied, setCopied] = useState(false);
  const [redeemCode, setRedeemCode] = useState("");
  const [deviceLabel, setDeviceLabel] = useState("");
  const [feedback, setFeedback] = useState<{ kind: "status" | "error"; message: string } | null>(
    null,
  );
  const [, setRevision] = useState(0);

  const profile = state.selectedProfile;
  const devices: readonly LinkedDeviceRecord[] = pairingRepository.listDevices(profile.id);
  const visibleIssuedCode = issuedCode?.profileId === profile.id ? issuedCode : null;

  const refresh = () => setRevision((r) => r + 1);

  const handleGenerateCode = () => {
    try {
      const created = pairingRepository.createPairingCode(profile.id, ttlMinutes);
      setIssuedCode({ profileId: profile.id, ...created });
      setCopied(false);
      setFeedback({
        kind: "status",
        message: `Código temporal creado para ${profile.label}. Válido por ${ttlMinutes} minutos y un solo uso.`,
      });
      refresh();
    } catch (error) {
      setFeedback({
        kind: "error",
        message:
          error instanceof PairingValidationError
            ? error.message
            : "No se pudo generar el código de emparejamiento.",
      });
    }
  };

  const handleCopy = async (code: string) => {
    try {
      await navigator.clipboard?.writeText(code);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const handleRedeem = (event: React.FormEvent) => {
    event.preventDefault();
    try {
      const linked = pairingRepository.redeemPairingCode(redeemCode, deviceLabel.trim());
      if (!linked) {
        setFeedback({
          kind: "error",
          message: "El código no es válido, ya fue usado o caducó. Genera uno nuevo.",
        });
        return;
      }
      setRedeemCode("");
      setDeviceLabel("");
      setIssuedCode(null);
      setFeedback({
        kind: "status",
        message: `Dispositivo "${linked.label}" vinculado correctamente.`,
      });
      refresh();
    } catch (error) {
      setFeedback({
        kind: "error",
        message:
          error instanceof PairingValidationError
            ? error.message
            : "No se pudo vincular el dispositivo.",
      });
    }
  };

  const handleRevoke = (device: LinkedDeviceRecord) => {
    try {
      pairingRepository.revokeDevice(device.id);
      setFeedback({
        kind: "status",
        message: `Acceso revocado para "${device.label}". No podrá obtener nuevos permisos.`,
      });
      refresh();
    } catch (error) {
      setFeedback({
        kind: "error",
        message:
          error instanceof PairingValidationError
            ? error.message
            : "No se pudo revocar el dispositivo.",
      });
    }
  };

  return (
    <section className="adult-section" aria-labelledby="devices-title">
      <div className="section-header">
        <div>
          <h2 id="devices-title">Dispositivos</h2>
          <p className="section-subtitle">
            Vincula el teléfono o la tablet de cada niño con un código único y revoca el acceso cuando quieras.
          </p>
        </div>
      </div>

      <div className="profile-bar" role="region" aria-label="Elegir perfil infantil">
        <div className="profile-tabs" role="group" aria-label="Perfiles">
          {state.profiles.map((candidate, index) => {
            const active = candidate.id === profile.id;
            return (
              <button
                key={candidate.id}
                type="button"
                className={`profile-chip${active ? " profile-chip--active" : ""}`}
                aria-pressed={active}
                onClick={() => {
                  onSelectProfile(candidate.id);
                  setFeedback(null);
                }}
              >
                <ProfileAvatar
                  label={candidate.label}
                  index={index}
                  color={candidate.color}
                  size="sm"
                />
                {candidate.label}
              </button>
            );
          })}
        </div>
      </div>

      {feedback && (
        <p
          className={`feedback feedback--${feedback.kind}`}
          role={feedback.kind === "error" ? "alert" : "status"}
        >
          {feedback.message}
        </p>
      )}

      <div className="devices-grid">
        <div className="surface-card device-action-card">
          <div className="card-title-row">
            <Key size={22} weight="duotone" aria-hidden="true" />
            <h3>Generar código de emparejamiento</h3>
          </div>
          <p className="field-hint">
            El código queda ligado a <strong>{profile.label}</strong>, sirve una sola vez y nunca se guarda en texto plano.
          </p>

          <div className="ttl-selector" role="group" aria-label="Duración del código">
            {TTL_OPTIONS.map((minutes) => (
              <button
                key={minutes}
                type="button"
                className={`ttl-pill${ttlMinutes === minutes ? " ttl-pill--active" : ""}`}
                aria-pressed={ttlMinutes === minutes}
                onClick={() => setTtlMinutes(minutes)}
              >
                {minutes} min
              </button>
            ))}
          </div>

          <button
            type="button"
            className="btn-primary"
            onClick={handleGenerateCode}
          >
            <Key size={18} weight="duotone" aria-hidden="true" />
            Generar código
          </button>

          {visibleIssuedCode && (
            <div className="pairing-code-reveal" role="status" aria-live="polite">
              <p className="pairing-code-label">
                Código único (se muestra una sola vez · caduca a las{" "}
                {formatClockTime(visibleIssuedCode.record.expiresAt)})
              </p>
              <div className="pairing-code-row">
                <code className="pairing-code-value">{visibleIssuedCode.rawCode}</code>
                <button
                  type="button"
                  className="btn-secondary btn-sm"
                  onClick={() => void handleCopy(visibleIssuedCode.rawCode)}
                >
                  <Copy size={16} weight="duotone" aria-hidden="true" />
                  {copied ? "Copiado" : "Copiar"}
                </button>
              </div>
            </div>
          )}
        </div>

        <form className="surface-card device-action-card" onSubmit={handleRedeem}>
          <div className="card-title-row">
            <LinkSimple size={22} weight="duotone" aria-hidden="true" />
            <h3>Vincular dispositivo</h3>
          </div>
          <p className="field-hint">
            Simulación local del canje del código (espejo de la función atómica `B4` en PostgreSQL).
          </p>
          <div className="form-field">
            <label htmlFor="pairing-code-input">Código de emparejamiento</label>
            <input
              id="pairing-code-input"
              type="text"
              placeholder="Ej. ABCD-2345"
              value={redeemCode}
              onChange={(event) => setRedeemCode(event.currentTarget.value)}
            />
          </div>
          <div className="form-field">
            <label htmlFor="device-label-input">Nombre del dispositivo</label>
            <input
              id="device-label-input"
              type="text"
              maxLength={40}
              placeholder="Ej. Tablet de la sala"
              value={deviceLabel}
              onChange={(event) => setDeviceLabel(event.currentTarget.value)}
            />
          </div>
          <button type="submit" className="btn-secondary">
            <DeviceMobile size={18} weight="duotone" aria-hidden="true" />
            Vincular dispositivo
          </button>
        </form>
      </div>

      <div className="surface-card devices-list-card">
        <div className="card-title-row">
          <DeviceMobile size={22} weight="duotone" aria-hidden="true" />
          <h3>Dispositivos vinculados de {profile.label}</h3>
        </div>

        {devices.length === 0 ? (
          <p className="field-hint">
            Todavía no hay dispositivos vinculados para {profile.label}.
          </p>
        ) : (
          <ul className="devices-list">
            {devices.map((device) => {
              const revoked = device.revokedAt !== null;
              return (
                <li
                  key={device.id}
                  className={`device-row${revoked ? " device-row--revoked" : ""}`}
                >
                  <div className="device-row-info">
                    <span className="device-row-name">{device.label}</span>
                    <span
                      className={`device-status-pill${revoked ? " device-status-pill--revoked" : ""}`}
                    >
                      {revoked ? (
                        <>
                          <Prohibit size={14} weight="duotone" aria-hidden="true" />
                          Revocado ({formatClockTime(device.revokedAt!)})
                        </>
                      ) : (
                        <>
                          <CheckCircle size={14} weight="duotone" aria-hidden="true" />
                          Activo · vinculado {formatClockTime(device.linkedAt)}
                        </>
                      )}
                    </span>
                  </div>
                  {!revoked && (
                    <button
                      type="button"
                      className="btn-secondary btn-sm"
                      aria-label={`Revocar acceso de ${device.label}`}
                      onClick={() => handleRevoke(device)}
                    >
                      <Prohibit size={16} weight="duotone" aria-hidden="true" />
                      Revocar acceso
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        )}

        <p className="device-security-note">
          <ShieldCheck size={16} weight="duotone" aria-hidden="true" />
          Al conectar Supabase, revocar un dispositivo bloquea nuevas sesiones y nuevos permisos de reproducción; un enlace firmado ya emitido puede seguir activo hasta su expiración (2–5 min).
        </p>
      </div>
    </section>
  );
}
