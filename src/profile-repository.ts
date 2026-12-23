import type { ApprovalStorage } from "./approval-repository";

const STORAGE_KEY = "miralu.profiles.v1";

export type ProfileColor = "sage" | "terracotta" | "honey" | "sky" | "plum";
export type AgeStage = "2-3" | "4-5";

export interface ProfileColorOption {
  id: ProfileColor;
  label: string;
  bg: string;
  fg: string;
  accent: string;
}

export const PROFILE_COLOR_OPTIONS: readonly ProfileColorOption[] = [
  { id: "sage", label: "Bosque", bg: "#E3EFE8", fg: "#244F44", accent: "#88B49D" },
  { id: "terracotta", label: "Terracota", bg: "#FCECE4", fg: "#A94D32", accent: "#E49579" },
  { id: "honey", label: "Miel", bg: "#FBF1D6", fg: "#8B5E16", accent: "#EBC066" },
  { id: "sky", label: "Cielo", bg: "#E4EFF5", fg: "#2D5B73", accent: "#89B0C6" },
  { id: "plum", label: "Lavanda", bg: "#F1E9F4", fg: "#624075", accent: "#B99AC9" },
];

export interface LocalProfile {
  id: string;
  label: string;
  color?: ProfileColor;
  montessoriEnabled?: boolean;
  ageStage?: AgeStage;
}

export interface ProfileRepository {
  listProfiles(): readonly LocalProfile[];
  createProfile(displayName: string, color?: ProfileColor): LocalProfile;
  renameProfile(profileId: string, displayName: string): LocalProfile;
  deleteProfile(profileId: string): boolean;
  setProfileColor(profileId: string, color: ProfileColor): LocalProfile;
  updateProfileSettings(
    profileId: string,
    settings: { montessoriEnabled?: boolean; ageStage?: AgeStage },
  ): LocalProfile;
}

export class ProfileValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ProfileValidationError";
  }
}

export const DEFAULT_LOCAL_PROFILES: readonly LocalProfile[] = [
  { id: "sample-profile-1", label: "Luna" },
  { id: "sample-profile-2", label: "Mateo" },
];

const INVALID_EDGE_OR_CONTROL = /(^\s|\s$|[\x00-\x1f\x7f])/;

function isValidProfileColor(value: unknown): value is ProfileColor {
  return (
    value === "sage" ||
    value === "terracotta" ||
    value === "honey" ||
    value === "sky" ||
    value === "plum"
  );
}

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
    return parsed.profiles.map((profile) => {
      const normalized: LocalProfile = { id: profile.id, label: profile.label };
      if (isValidProfileColor(profile.color)) normalized.color = profile.color;
      if (typeof profile.montessoriEnabled === "boolean") {
        normalized.montessoriEnabled = profile.montessoriEnabled;
      }
      if (profile.ageStage === "2-3" || profile.ageStage === "4-5") {
        normalized.ageStage = profile.ageStage;
      }
      return normalized;
    });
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
    createProfile(displayName, color) {
      assertValidProfileName(displayName);
      const profiles = read();
      const created: LocalProfile = {
        id: nextProfileId(profiles),
        label: displayName,
      };
      if (color && isValidProfileColor(color)) created.color = color;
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
      const existing = profiles[index];
      const updated: LocalProfile = { ...existing, id: profileId, label: displayName };
      const next = profiles.map((profile, idx) => (idx === index ? updated : profile));
      write(next);
      return updated;
    },
    deleteProfile(profileId) {
      const profiles = read();
      if (profiles.length <= 1) {
        throw new ProfileValidationError("Debe quedar al menos un perfil infantil en Miralú.");
      }
      const next = profiles.filter((profile) => profile.id !== profileId);
      if (next.length === profiles.length) return false;
      write(next);
      return true;
    },
    setProfileColor(profileId, color) {
      if (!isValidProfileColor(color)) {
        throw new ProfileValidationError("Selecciona un color válido para el perfil.");
      }
      const profiles = read();
      const index = profiles.findIndex((profile) => profile.id === profileId);
      if (index === -1) {
        throw new ProfileValidationError("No se encontró el perfil seleccionado.");
      }
      const updated: LocalProfile = { ...profiles[index], color };
      const next = profiles.map((profile, idx) => (idx === index ? updated : profile));
      write(next);
      return updated;
    },
    updateProfileSettings(profileId, settings) {
      const profiles = read();
      const index = profiles.findIndex((profile) => profile.id === profileId);
      if (index === -1) {
        throw new ProfileValidationError("No se encontró el perfil seleccionado.");
      }
      const updated: LocalProfile = { ...profiles[index] };
      if (typeof settings.montessoriEnabled === "boolean") {
        updated.montessoriEnabled = settings.montessoriEnabled;
      }
      if (settings.ageStage === "2-3" || settings.ageStage === "4-5") {
        updated.ageStage = settings.ageStage;
      }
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
