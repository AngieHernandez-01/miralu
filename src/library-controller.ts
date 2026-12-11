import paperGardenVideo from "./assets/paper-garden.mp4?no-inline";
import colorShapesVideo from "./assets/color-shapes.mp4?no-inline";
import type { ApprovalRepository } from "./approval-repository";

export interface LocalProfile {
  id: string;
  label: string;
}

export interface SampleItem {
  id: string;
  title: string;
  activityPrompt: string;
  videoUrl?: string;
}

export type LibraryMode = "adult" | "child";
type Feedback = { kind: "status" | "error"; message: string };

export const LOCAL_PROFILES: readonly LocalProfile[] = [
  { id: "sample-profile-1", label: "Perfil de prueba 1" },
  { id: "sample-profile-2", label: "Perfil de prueba 2" },
];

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

  constructor(
    private readonly repository: ApprovalRepository,
    private readonly profiles: readonly LocalProfile[] = LOCAL_PROFILES,
    private readonly catalog: readonly SampleItem[] = SAMPLE_CATALOG,
    initialMode: LibraryMode = "adult",
  ) {
    if (profiles.length === 0) throw new TypeError("At least one local profile is required.");
    this.selectedProfileId = profiles[0].id;
    this.mode = initialMode;
  }

  snapshot(): LibrarySnapshot {
    const selectedProfile = this.profiles.find(
      (profile) => profile.id === this.selectedProfileId,
    )!;
    try {
      const approved = new Set(
        this.repository.listApprovedMediaIds(this.selectedProfileId),
      );
      return {
        mode: this.mode,
        selectedProfile,
        profiles: this.profiles,
        catalog: this.catalog,
        approvedItems: this.catalog.filter((item) => approved.has(item.id)),
        readError: null,
        feedback: this.feedback,
      };
    } catch {
      return {
        mode: this.mode,
        selectedProfile,
        profiles: this.profiles,
        catalog: this.catalog,
        approvedItems: [],
        readError: "No se pudieron leer las aprobaciones locales. No se muestran videos.",
        feedback: null,
      };
    }
  }

  selectProfile(profileId: string): void {
    if (this.profiles.some((profile) => profile.id === profileId)) {
      this.selectedProfileId = profileId;
      this.feedback = null;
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
): LocalLibraryController {
  return new LocalLibraryController(repository, LOCAL_PROFILES, SAMPLE_CATALOG, initialMode);
}
