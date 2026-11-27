import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  isSessionExpired,
  SESSION_MAX_AGE_MS,
} from "../../src/lib/auth/session-limit";

describe("isSessionExpired (24-hour session limit)", () => {
  const baseTime = Date.parse("2026-11-27T12:00:00.000Z");

  it("returns false when last_sign_in_at is within 24 hours", () => {
    const withinLimit = baseTime + SESSION_MAX_AGE_MS - 1000;
    assert.equal(
      isSessionExpired("2026-11-27T12:00:00.000Z", withinLimit),
      false
    );
  });

  it("returns false at exactly 24 hours", () => {
    const exactLimit = baseTime + SESSION_MAX_AGE_MS;
    assert.equal(
      isSessionExpired("2026-11-27T12:00:00.000Z", exactLimit),
      false
    );
  });

  it("returns true once more than 24 hours have elapsed", () => {
    const pastLimit = baseTime + SESSION_MAX_AGE_MS + 1;
    assert.equal(
      isSessionExpired("2026-11-27T12:00:00.000Z", pastLimit),
      true
    );
  });

  it("returns false for missing or invalid timestamps", () => {
    assert.equal(isSessionExpired(null, baseTime), false);
    assert.equal(isSessionExpired(undefined, baseTime), false);
    assert.equal(isSessionExpired("not-a-date", baseTime), false);
  });
});
