const STORAGE_KEY = "miralu.approvals.v1";

type ProfileApprovals = Record<string, string[]>;

export interface ApprovalRepository {
  listApprovedMediaIds(profileId: string): readonly string[];
  approve(profileId: string, mediaId: string): void;
  remove(profileId: string, mediaId: string): void;
}

export type ApprovalStorage = Pick<Storage, "getItem" | "setItem">;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function emptyApprovals(): ProfileApprovals {
  return Object.create(null) as ProfileApprovals;
}

function isValidId(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function decode(raw: string | null): ProfileApprovals {
  if (raw === null) return emptyApprovals();

  try {
    const value: unknown = JSON.parse(raw);
    if (!isRecord(value) || value.version !== 1 || !isRecord(value.profiles)) {
      return emptyApprovals();
    }

    const profiles = emptyApprovals();
    for (const [profileId, mediaIds] of Object.entries(value.profiles)) {
      if (
        !isValidId(profileId) ||
        !Array.isArray(mediaIds) ||
        !mediaIds.every(isValidId)
      ) {
        return emptyApprovals();
      }
      profiles[profileId] = [...new Set(mediaIds)];
    }
    return profiles;
  } catch {
    return emptyApprovals();
  }
}

function assertId(value: string, label: string): void {
  if (!isValidId(value)) throw new TypeError(`${label} must be non-empty.`);
}

/**
 * Synchronous local port. A future async provider adapter belongs in an application controller,
 * not in presentation-only views.
 */
export function createLocalApprovalRepository(
  storage: ApprovalStorage,
): ApprovalRepository {
  const read = () => decode(storage.getItem(STORAGE_KEY));
  const write = (profiles: ProfileApprovals) =>
    storage.setItem(STORAGE_KEY, JSON.stringify({ version: 1, profiles }));

  return {
    listApprovedMediaIds(profileId) {
      assertId(profileId, "Profile ID");
      return [...(read()[profileId] ?? [])];
    },
    approve(profileId, mediaId) {
      assertId(profileId, "Profile ID");
      assertId(mediaId, "Media ID");
      const profiles = read();
      const current = profiles[profileId] ?? [];
      if (current.includes(mediaId)) return;
      profiles[profileId] = [...current, mediaId];
      write(profiles);
    },
    remove(profileId, mediaId) {
      assertId(profileId, "Profile ID");
      assertId(mediaId, "Media ID");
      const profiles = read();
      const current = profiles[profileId] ?? [];
      const remaining = current.filter((approvedId) => approvedId !== mediaId);
      if (remaining.length === current.length) return;
      profiles[profileId] = remaining;
      write(profiles);
    },
  };
}
