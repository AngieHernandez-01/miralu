import paperGardenVideo from "./assets/paper-garden.mp4?no-inline";
import colorShapesVideo from "./assets/color-shapes.mp4?no-inline";
import type { ApprovalRepository } from "./approval-repository";
import type { LocalProfile, ProfileRepository } from "./profile-repository";
import {
  createMemoryProfileRepository,
  DEFAULT_LOCAL_PROFILES,
  ProfileValidationError,
} from "./profile-repository";

export type { LocalProfile };

export interface SampleItem {
  id: string;
  title: string;
  activityPrompt: string;
  videoUrl?: string;
}

export type LibraryMode = "adult" | "child";
type Feedback = { kind: "status" | "error"; message: string };

export const LOCAL_PROFILES: readonly LocalProfile[] = DEFAULT_LOCAL_PROFILES;

export const SAMPLE_CATALOG: readonly SampleItem[] = [
  {
    id: "sample-item-1",
    title: "Jardín de papel",
    activityPrompt: "Dibuja una hoja y una flor.",
    videoUrl: paperGardenVideo,
  },
  {
    id: "sample-item-2",
    title: "Formas de colores",
    activityPrompt: "Ordena tres formas de colores.",
    videoUrl: colorShapesVideo,
  },
];

export interface LibrarySnapshot {
  mode: LibraryMode;
  selectedProfile: LocalProfile;
  profiles: readonly LocalProfile[];
  catalog: readonly SampleItem[];
  approvedItems: readonly SampleItem[];
  readError: string | null;
  feedback: Feedback | null;
}

export class LocalLibraryController {
  private mode: LibraryMode;
  private selectedProfileId: string;
  private feedback: Feedback | null = null;
  private readonly profileRepository: ProfileRepository;
  private readonly fallbackProfile: LocalProfile;

  constructor(
    private readonly repository: ApprovalRepository,
    profilesOrRepo: readonly LocalProfile[] | ProfileRepository = LOCAL_PROFILES,
    private readonly catalog: readonly SampleItem[] = SAMPLE_CATALOG,
    initialMode: LibraryMode = "adult",
  ) {
    if ("listProfiles" in profilesOrRepo) {
      this.profileRepository = profilesOrRepo;
      const initial = profilesOrRepo.listProfiles();
      if (initial.length === 0) {
        throw new TypeError("At least one local profile is required.");
      }
      this.fallbackProfile = initial[0];
    } else {
      if (profilesOrRepo.length === 0) {
        throw new TypeError("At least one local profile is required.");
      }
      this.profileRepository = createMemoryProfileRepository(profilesOrRepo);
      this.fallbackProfile = profilesOrRepo[0];
    }
    this.selectedProfileId = this.fallbackProfile.id;
    this.mode = initialMode;
  }

  snapshot(): LibrarySnapshot {
    let profiles: readonly LocalProfile[];
    try {
      profiles = this.profileRepository.listProfiles();
    } catch {
      return {
        mode: this.mode,
        selectedProfile: this.fallbackProfile,
        profiles: [this.fallbackProfile],
        catalog: this.catalog,
        approvedItems: [],
        readError: "No se pudieron leer los perfiles locales. No se muestran videos.",
        feedback: null,
      };
    }

    const selectedProfile =
      profiles.find((profile) => profile.id === this.selectedProfileId) ??
      profiles[0] ??
      this.fallbackProfile;
    this.selectedProfileId = selectedProfile.id;

    try {
      const approved = new Set(
        this.repository.listApprovedMediaIds(selectedProfile.id),
      );
      return {
        mode: this.mode,
        selectedProfile,
        profiles,
        catalog: this.catalog,
        approvedItems: this.catalog.filter((item) => approved.has(item.id)),
        readError: null,
        feedback: this.feedback,
      };
    } catch {
      return {
        mode: this.mode,
        selectedProfile,
        profiles,
        catalog: this.catalog,
        approvedItems: [],
        readError: "No se pudieron leer las aprobaciones locales. No se muestran videos.",
        feedback: null,
      };
    }
  }

  selectProfile(profileId: string): void {
    try {
      const profiles = this.profileRepository.listProfiles();
      if (profiles.some((profile) => profile.id === profileId)) {
        this.selectedProfileId = profileId;
        this.feedback = null;
      }
    } catch {
      this.feedback = {
        kind: "error",
        message: "No se pudieron leer los perfiles locales.",
      };
    }
  }

  createProfile(displayName: string): boolean {
    try {
      const created = this.profileRepository.createProfile(displayName);
      this.selectedProfileId = created.id;
      this.feedback = {
        kind: "status",
        message: `Perfil "${created.label}" creado en este dispositivo.`,
      };
      return true;
    } catch (error) {
      this.feedback = {
        kind: "error",
        message: error instanceof ProfileValidationError
          ? error.message
          : "No se pudo crear el perfil en este dispositivo.",
      };
      return false;
    }
  }

  renameProfile(profileId: string, displayName: string): boolean {
    try {
      const updated = this.profileRepository.renameProfile(profileId, displayName);
      this.feedback = {
        kind: "status",
        message: `Perfil renombrado a "${updated.label}".`,
      };
      return true;
    } catch (error) {
      this.feedback = {
        kind: "error",
        message: error instanceof ProfileValidationError
          ? error.message
          : "No se pudo guardar el nuevo nombre del perfil.",
      };
      return false;
    }
  }

  setMode(mode: LibraryMode): void {
    this.mode = mode;
    this.feedback = null;
  }

  approve(itemId: string): void {
    this.changeApproval(itemId, "approve");
  }

  remove(itemId: string): void {
    this.changeApproval(itemId, "remove");
  }

  private changeApproval(itemId: string, operation: "approve" | "remove"): void {
    const item = this.catalog.find((candidate) => candidate.id === itemId);
    if (!item) return;

    try {
      if (operation === "approve") {
        this.repository.approve(this.selectedProfileId, itemId);
      } else {
        this.repository.remove(this.selectedProfileId, itemId);
      }
      this.feedback = {
        kind: "status",
        message: operation === "approve"
          ? "Aprobación guardada en este dispositivo."
          : "Aprobación retirada en este dispositivo.",
      };
    } catch {
      this.feedback = {
        kind: "error",
        message: "No se pudo guardar el cambio local; las aprobaciones guardadas no cambiaron.",
      };
    }
  }
}

export function createLocalLibraryController(
  repository: ApprovalRepository,
  initialMode: LibraryMode = "adult",
  profileRepository?: ProfileRepository,
): LocalLibraryController {
  return new LocalLibraryController(
    repository,
    profileRepository ?? LOCAL_PROFILES,
    SAMPLE_CATALOG,
    initialMode,
  );
}
