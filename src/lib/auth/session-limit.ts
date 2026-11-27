export const SESSION_MAX_AGE_MS = 24 * 60 * 60 * 1000; // 24 hours

/**
 * Returns true if the user's last sign-in timestamp is older than 24 hours.
 */
export function isSessionExpired(
  lastSignInAt?: string | null,
  nowMs: number = Date.now()
): boolean {
  if (!lastSignInAt) return false;
  const signedInMs = Date.parse(lastSignInAt);
  if (Number.isNaN(signedInMs)) return false;
  return nowMs - signedInMs > SESSION_MAX_AGE_MS;
}
