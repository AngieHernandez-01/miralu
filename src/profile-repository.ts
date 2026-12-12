import type { ApprovalStorage } from "./approval-repository";

const STORAGE_KEY = "miralu.profiles.v1";

export interface LocalProfile {
  id: string;
  label: string;
}

export interface ProfileRepository {
  listProfiles(): readonly LocalProfile[];
  createProfile(displayName: string): LocalProfile;
  renameProfile(profileId: string, displayName: string): LocalProfile;
}

export class ProfileValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ProfileValidationError";
  }
}

export const DEFAULT_LOCAL_PROFILES: readonly LocalProfile[] = [
  { id: "sample-profile-1", label: "Perfil de prueba 1" },
  { id: "sample-profile-2", label: "Perfil de prueba 2" },
];

const INVALID_EDGE_OR_CONTROL = /(^\s|\s$|[\x00-\x1f\x7f])/;

/**
 * Mirrors B2 SQL constraint `child_profiles_display_name_valid`:
 * 1..40 characters, no leading/trailing whitespace, no control characters.
 */
export function validateProfileName(displayName: string): string | null {
  if (typeof displayName !== "string" || displayName.length === 0) {
    return "Escribe un nombre o apodo de entre 1 y 40 caracteres.";
  }
  if (displayName.length > 40) {
    return "El nombre puede tener hasta 40 caracteres.";
  }
  if (INVALID_EDGE_OR_CONTROL.test(displayName)) {
    return "Evita espacios al inicio o al final y saltos de línea.";
  }
  return null;
}

function assertValidProfileName(displayName: string): void {
  const error = validateProfileName(displayName);
  if (error) throw new ProfileValidationError(error);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isStoredProfile(value: unknown): value is LocalProfile {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    value.id.trim().length > 0 &&
    typeof value.label === "string" &&
    validateProfileName(value.label) === null
  );
}

function decode(
  raw: string | null,
  fallback: readonly LocalProfile[],
): LocalProfile[] {
  if (raw === null) return fallback.map((profile) => ({ ...profile }));

  try {
    const parsed: unknown = JSON.parse(raw);
    if (
      !isRecord(parsed) ||
      parsed.version !== 1 ||
      !Array.isArray(parsed.profiles) ||
      parsed.profiles.length === 0 ||
      !parsed.profiles.every(isStoredProfile)
    ) {
      return fallback.map((profile) => ({ ...profile }));
    }
    return parsed.profiles.map((profile) => ({ id: profile.id, label: profile.label }));
  } catch {
    return fallback.map((profile) => ({ ...profile }));
  }
}

function nextProfileId(existing: readonly LocalProfile[]): string {
  const uuid =
    typeof globalThis.crypto?.randomUUID === "function"
      ? globalThis.crypto.randomUUID()
      : `${Date.now()}-${existing.length + 1}`;
  return `local-profile-${uuid}`;
}

export function createLocalProfileRepository(
  storage: ApprovalStorage,
  seedProfiles: readonly LocalProfile[] = DEFAULT_LOCAL_PROFILES,
): ProfileRepository {
  const read = () => decode(storage.getItem(STORAGE_KEY), seedProfiles);
  const write = (profiles: readonly LocalProfile[]) =>
    storage.setItem(STORAGE_KEY, JSON.stringify({ version: 1, profiles }));

  return {
    listProfiles() {
      return read();
    },
    createProfile(displayName) {
      assertValidProfileName(displayName);
      const profiles = read();
      const created: LocalProfile = {
        id: nextProfileId(profiles),
        label: displayName,
      };
      write([...profiles, created]);
      return created;
    },
    renameProfile(profileId, displayName) {
      assertValidProfileName(displayName);
      const profiles = read();
      const index = profiles.findIndex((profile) => profile.id === profileId);
      if (index === -1) {
        throw new ProfileValidationError("No se encontró el perfil seleccionado.");
      }
      const updated: LocalProfile = { id: profileId, label: displayName };
      const next = profiles.map((profile, idx) => (idx === index ? updated : profile));
      write(next);
      return updated;
    },
  };
}

export function createMemoryProfileRepository(
  seedProfiles: readonly LocalProfile[] = DEFAULT_LOCAL_PROFILES,
): ProfileRepository {
  let raw: string | null = null;
  return createLocalProfileRepository(
    {
      getItem: () => raw,
      setItem: (_key, value) => {
        raw = value;
      },
    },
    seedProfiles,
  );
}
