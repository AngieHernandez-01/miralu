import type { SupabaseClient } from "@supabase/supabase-js";

export const SYNCED_STORAGE_KEYS = [
  "miralu.profiles.v1",
  "miralu.approvals.v1",
  "miralu.catalog.v1",
  "miralu.categories.v1",
  "miralu.games.family.v1",
  "miralu.games.disabled-builtin.v1",
  "miralu.diary.v1",
  "miralu.routine.v1",
  "miralu.theme.v1",
] as const;

export type SyncedStorageKey = (typeof SYNCED_STORAGE_KEYS)[number];

export interface FamilyWorkspacePayload {
  version: 1;
  updatedAt: string;
  entries: Partial<Record<SyncedStorageKey, string>>;
}

export type SyncStorage = Pick<Storage, "getItem" | "setItem">;

export function exportLocalWorkspace(
  storage: SyncStorage,
  nowIso: string = new Date().toISOString(),
): FamilyWorkspacePayload {
  const entries: Partial<Record<SyncedStorageKey, string>> = {};
  for (const key of SYNCED_STORAGE_KEYS) {
    try {
      const value = storage.getItem(key);
      if (typeof value === "string" && value.length > 0) {
        entries[key] = value;
      }
    } catch {
      // Ignore individual key read error
    }
  }
  return {
    version: 1,
    updatedAt: nowIso,
    entries,
  };
}

export function isValidWorkspacePayload(value: unknown): value is FamilyWorkspacePayload {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const record = value as Record<string, unknown>;
  if (record.version !== 1 || typeof record.updatedAt !== "string") return false;
  if (!record.entries || typeof record.entries !== "object" || Array.isArray(record.entries)) {
    return false;
  }
  return true;
}

export function applyWorkspaceToLocalStorage(
  storage: SyncStorage,
  payload: FamilyWorkspacePayload,
): number {
  let appliedCount = 0;
  for (const key of SYNCED_STORAGE_KEYS) {
    const raw = payload.entries[key];
    if (typeof raw === "string") {
      try {
        storage.setItem(key, raw);
        appliedCount += 1;
      } catch {
        // Ignore quota errors
      }
    }
  }
  return appliedCount;
}

export async function pullCloudWorkspace(
  client: SupabaseClient,
  ownerId: string,
): Promise<FamilyWorkspacePayload | null> {
  const { data, error } = await client
    .from("family_workspaces")
    .select("payload")
    .eq("owner_id", ownerId)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }
  if (!data || !isValidWorkspacePayload(data.payload)) {
    return null;
  }
  return data.payload;
}

export async function pushCloudWorkspace(
  client: SupabaseClient,
  ownerId: string,
  payload: FamilyWorkspacePayload,
): Promise<void> {
  const { error } = await client.from("family_workspaces").upsert(
    {
      owner_id: ownerId,
      payload,
      updated_at: payload.updatedAt,
    },
    { onConflict: "owner_id" },
  );
  if (error) {
    throw new Error(error.message);
  }
}
