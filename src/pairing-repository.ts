import type { ApprovalStorage } from "./approval-repository";

const STORAGE_KEY = "miralu.pairing.v1";
const CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const INVALID_EDGE_OR_CONTROL = /(^\s|\s$|[\x00-\x1f\x7f])/;

export interface PairingCodeRecord {
  id: string;
  childProfileId: string;
  createdAt: number;
  expiresAt: number;
  consumedAt: number | null;
}

export interface LinkedDeviceRecord {
  id: string;
  childProfileId: string;
  label: string;
  linkedAt: number;
  revokedAt: number | null;
}

export interface PairingRepository {
  listPairingCodes(profileId: string): readonly PairingCodeRecord[];
  createPairingCode(
    profileId: string,
    ttlMinutes?: number,
    nowMs?: number,
  ): { record: PairingCodeRecord; rawCode: string };
  redeemPairingCode(
    rawCode: string,
    deviceLabel: string,
    nowMs?: number,
  ): LinkedDeviceRecord | null;
  listDevices(profileId: string): readonly LinkedDeviceRecord[];
  revokeDevice(deviceId: string, nowMs?: number): LinkedDeviceRecord;
}

export class PairingValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "PairingValidationError";
  }
}

interface StoredPairingCode extends PairingCodeRecord {
  codeHash: string;
}

interface StoredState {
  version: 1;
  codes: StoredPairingCode[];
  devices: LinkedDeviceRecord[];
}

/**
 * Mirrors B4 SQL constraint on `linked_devices.label`:
 * 1..40 characters, no leading/trailing whitespace, no control characters.
 */
export function validateDeviceLabel(label: string): string | null {
  if (typeof label !== "string" || label.length === 0) {
    return "Escribe un nombre corto para el dispositivo (1 a 40 caracteres).";
  }
  if (label.length > 40) {
    return "El nombre del dispositivo puede tener hasta 40 caracteres.";
  }
  if (INVALID_EDGE_OR_CONTROL.test(label)) {
    return "Evita espacios al inicio o al final y saltos de línea.";
  }
  return null;
}

function normalizeCode(raw: string): string | null {
  if (typeof raw !== "string") return null;
  const cleaned = raw.trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (cleaned.length !== 8) return null;
  return `${cleaned.slice(0, 4)}-${cleaned.slice(4)}`;
}

/**
 * Compact synchronous SHA-256 returning a 64-char lowercase hex digest.
 * Ensures raw pairing codes are never stored in browser storage, mirroring B4 SQL.
 */
function sha256Hex(input: string): string {
  const bytes = new TextEncoder().encode(input);
  const K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
  ];
  const H = [
    0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
    0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
  ];

  const bitLen = bytes.length * 8;
  const paddedLen = Math.ceil((bytes.length + 9) / 64) * 64;
  const padded = new Uint8Array(paddedLen);
  padded.set(bytes);
  padded[bytes.length] = 0x80;
  const view = new DataView(padded.buffer);
  view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
  view.setUint32(paddedLen - 4, bitLen >>> 0, false);

  const w = new Uint32Array(64);
  for (let offset = 0; offset < paddedLen; offset += 64) {
    for (let i = 0; i < 16; i++) w[i] = view.getUint32(offset + i * 4, false);
    for (let i = 16; i < 64; i++) {
      const s0 = ((w[i - 15] >>> 7) | (w[i - 15] << 25)) ^ ((w[i - 15] >>> 18) | (w[i - 15] << 14)) ^ (w[i - 15] >>> 3);
      const s1 = ((w[i - 2] >>> 17) | (w[i - 2] << 15)) ^ ((w[i - 2] >>> 19) | (w[i - 2] << 13)) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }
    let [a, b, c, d, e, f, g, h] = H;
    for (let i = 0; i < 64; i++) {
      const S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
      const ch = (e & f) ^ (~e & g);
      const t1 = (h + S1 + ch + K[i] + w[i]) >>> 0;
      const S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const t2 = (S0 + maj) >>> 0;
      h = g; g = f; f = e; e = (d + t1) >>> 0;
      d = c; c = b; b = a; a = (t1 + t2) >>> 0;
    }
    H[0] = (H[0] + a) >>> 0; H[1] = (H[1] + b) >>> 0;
    H[2] = (H[2] + c) >>> 0; H[3] = (H[3] + d) >>> 0;
    H[4] = (H[4] + e) >>> 0; H[5] = (H[5] + f) >>> 0;
    H[6] = (H[6] + g) >>> 0; H[7] = (H[7] + h) >>> 0;
  }
  return H.map((n) => n.toString(16).padStart(8, "0")).join("");
}

function generateRawCode(): string {
  const values = new Uint8Array(8);
  if (typeof globalThis.crypto?.getRandomValues === "function") {
    globalThis.crypto.getRandomValues(values);
  } else {
    for (let i = 0; i < 8; i++) values[i] = Math.floor(Math.random() * 256);
  }
  let chars = "";
  for (let i = 0; i < 8; i++) {
    chars += CODE_ALPHABET[values[i] % CODE_ALPHABET.length];
  }
  return `${chars.slice(0, 4)}-${chars.slice(4)}`;
}

function nextId(prefix: string): string {
  const uuid =
    typeof globalThis.crypto?.randomUUID === "function"
      ? globalThis.crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(16).slice(2, 10)}`;
  return `${prefix}-${uuid}`;
}

function emptyState(): StoredState {
  return { version: 1, codes: [], devices: [] };
}

function decode(raw: string | null): StoredState {
  if (raw === null) return emptyState();
  try {
    const parsed: unknown = JSON.parse(raw);
    if (
      typeof parsed !== "object" ||
      parsed === null ||
      (parsed as { version?: unknown }).version !== 1 ||
      !Array.isArray((parsed as { codes?: unknown }).codes) ||
      !Array.isArray((parsed as { devices?: unknown }).devices)
    ) {
      return emptyState();
    }
    const candidate = parsed as StoredState;
    return {
      version: 1,
      codes: candidate.codes.map((c) => ({ ...c })),
      devices: candidate.devices.map((d) => ({ ...d })),
    };
  } catch {
    return emptyState();
  }
}

function toPublicCode(stored: StoredPairingCode): PairingCodeRecord {
  return {
    id: stored.id,
    childProfileId: stored.childProfileId,
    createdAt: stored.createdAt,
    expiresAt: stored.expiresAt,
    consumedAt: stored.consumedAt,
  };
}

export function createLocalPairingRepository(
  storage: ApprovalStorage,
): PairingRepository {
  const read = () => decode(storage.getItem(STORAGE_KEY));
  const write = (state: StoredState) =>
    storage.setItem(STORAGE_KEY, JSON.stringify(state));

  return {
    listPairingCodes(profileId) {
      return read()
        .codes.filter((code) => code.childProfileId === profileId)
        .map(toPublicCode)
        .sort((a, b) => b.createdAt - a.createdAt);
    },

    createPairingCode(profileId, ttlMinutes = 10, nowMs = Date.now()) {
      if (!profileId || profileId.trim().length === 0) {
        throw new PairingValidationError("Selecciona un perfil válido.");
      }
      if (!Number.isInteger(ttlMinutes) || ttlMinutes < 1 || ttlMinutes > 15) {
        throw new PairingValidationError("La duración del código debe estar entre 1 y 15 minutos.");
      }
      const rawCode = generateRawCode();
      const stored: StoredPairingCode = {
        id: nextId("pair"),
        childProfileId: profileId,
        codeHash: sha256Hex(rawCode),
        createdAt: nowMs,
        expiresAt: nowMs + ttlMinutes * 60_000,
        consumedAt: null,
      };
      const state = read();
      state.codes.push(stored);
      write(state);
      return { record: toPublicCode(stored), rawCode };
    },

    redeemPairingCode(rawCode, deviceLabel, nowMs = Date.now()) {
      const labelError = validateDeviceLabel(deviceLabel);
      if (labelError) throw new PairingValidationError(labelError);

      const normalized = normalizeCode(rawCode);
      if (!normalized) return null;

      const hash = sha256Hex(normalized);
      const state = read();
      const match = state.codes.find(
        (code) =>
          code.codeHash === hash &&
          code.consumedAt === null &&
          code.expiresAt > nowMs,
      );
      if (!match) return null;

      match.consumedAt = nowMs;
      const device: LinkedDeviceRecord = {
        id: nextId("dev"),
        childProfileId: match.childProfileId,
        label: deviceLabel,
        linkedAt: nowMs,
        revokedAt: null,
      };
      state.devices.push(device);
      write(state);
      return { ...device };
    },

    listDevices(profileId) {
      return read()
        .devices.filter((device) => device.childProfileId === profileId)
        .map((device) => ({ ...device }))
        .sort((a, b) => b.linkedAt - a.linkedAt);
    },

    revokeDevice(deviceId, nowMs = Date.now()) {
      const state = read();
      const device = state.devices.find((item) => item.id === deviceId);
      if (!device) {
        throw new PairingValidationError("No se encontró el dispositivo seleccionado.");
      }
      if (device.revokedAt === null) {
        device.revokedAt = nowMs;
        write(state);
      }
      return { ...device };
    },
  };
}

export function createMemoryPairingRepository(): PairingRepository {
  let raw: string | null = null;
  return createLocalPairingRepository({
    getItem: () => raw,
    setItem: (_key, value) => {
      raw = value;
    },
  });
}
