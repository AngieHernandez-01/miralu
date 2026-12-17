import { describe, expect, it } from "vitest";
import {
  createLocalPairingRepository,
  validateDeviceLabel,
} from "./pairing-repository";

function memoryStorage() {
  let raw: string | null = null;
  return {
    getItem: () => raw,
    setItem: (_key: string, value: string) => {
      raw = value;
    },
    peek: () => raw,
  };
}

describe("local pairing repository (B4 mirror)", () => {
  it("issues a short-lived code without storing the raw code in storage", () => {
    const storage = memoryStorage();
    const repo = createLocalPairingRepository(storage);
    const now = 1_700_000_000_000;

    const { record, rawCode } = repo.createPairingCode("profile-1", 10, now);
    expect(rawCode).toMatch(/^[A-Z2-9]{4}-[A-Z2-9]{4}$/);
    expect(record.childProfileId).toBe("profile-1");
    expect(record.expiresAt).toBe(now + 10 * 60_000);
    expect(record.consumedAt).toBeNull();

    // Raw code must never be persisted in storage (only its hash).
    const serialized = storage.peek() ?? "";
    expect(serialized).not.toContain(rawCode);
    expect(serialized).not.toContain(rawCode.replace("-", ""));
  });

  it("enforces short TTL bounds (1..15 minutes)", () => {
    const repo = createLocalPairingRepository(memoryStorage());
    expect(() => repo.createPairingCode("profile-1", 0)).toThrow();
    expect(() => repo.createPairingCode("profile-1", 16)).toThrow();
  });

  it("redeems a valid code once and denies replay, expiration, and malformed codes", () => {
    const storage = memoryStorage();
    const repo = createLocalPairingRepository(storage);
    const now = 1_700_000_000_000;

    const { rawCode } = repo.createPairingCode("profile-1", 5, now);

    // Valid redemption succeeds once.
    const linked = repo.redeemPairingCode(rawCode, "Tablet sala", now + 60_000);
    expect(linked).not.toBeNull();
    expect(linked?.childProfileId).toBe("profile-1");
    expect(linked?.label).toBe("Tablet sala");
    expect(linked?.revokedAt).toBeNull();

    // Replaying the same code is denied.
    expect(repo.redeemPairingCode(rawCode, "Otra tablet", now + 65_000)).toBeNull();

    // Expired code is denied.
    const expired = repo.createPairingCode("profile-1", 5, now);
    expect(
      repo.redeemPairingCode(expired.rawCode, "Tablet tarde", now + 6 * 60_000),
    ).toBeNull();

    // Malformed / unknown code is denied.
    expect(repo.redeemPairingCode("INVALID", "Tablet", now)).toBeNull();
  });

  it("scopes listed devices per profile and enforces one-way revocation", () => {
    const repo = createLocalPairingRepository(memoryStorage());
    const now = 1_700_000_000_000;

    const code1 = repo.createPairingCode("profile-1", 10, now);
    const code2 = repo.createPairingCode("profile-2", 10, now);

    const dev1 = repo.redeemPairingCode(code1.rawCode, "Tablet 1", now + 1_000)!;
    repo.redeemPairingCode(code2.rawCode, "Tablet 2", now + 1_000);

    expect(repo.listDevices("profile-1")).toHaveLength(1);
    expect(repo.listDevices("profile-2")).toHaveLength(1);

    const revoked = repo.revokeDevice(dev1.id, now + 10_000);
    expect(revoked.revokedAt).toBe(now + 10_000);

    // Re-revoking keeps the original revocation timestamp (one-way).
    const again = repo.revokeDevice(dev1.id, now + 20_000);
    expect(again.revokedAt).toBe(now + 10_000);
  });

  it("validates device labels matching B4 constraints (1-40 chars, no edge whitespace)", () => {
    expect(validateDeviceLabel("Tablet sala")).toBeNull();
    expect(validateDeviceLabel("")).not.toBeNull();
    expect(validateDeviceLabel(" Tablet")).not.toBeNull();
    expect(validateDeviceLabel("x".repeat(41))).not.toBeNull();
    expect(validateDeviceLabel("Tab\nlet")).not.toBeNull();
  });
});
