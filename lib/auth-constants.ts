/**
 * Hardcoded fallback when `AUTH_SECRET` / `NEXTAUTH_SECRET` are unset.
 * Lets you run `next dev` or `next start` without a `.env` for local testing only.
 * Set a real `AUTH_SECRET` before any shared or production deployment.
 */
export const AUTH_FALLBACK_SECRET = "__bungee_connect_tms_local_test_secret__";
