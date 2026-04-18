import "server-only";

import { AUTH_FALLBACK_SECRET } from "@/lib/auth-constants";

let fallbackWarned = false;

/**
 * Secret for NextAuth in the **Node** runtime. Uses `AUTH_SECRET` or `NEXTAUTH_SECRET` when set;
 * otherwise a fixed local-test fallback (no `.env` required for trying the app).
 */
export function getAuthSecret(): string {
  const secret = process.env.AUTH_SECRET ?? process.env.NEXTAUTH_SECRET;
  if (secret) return secret;

  if (!fallbackWarned) {
    fallbackWarned = true;
    console.warn(
      "[auth] AUTH_SECRET is not set — using built-in local test secret. Set AUTH_SECRET in `.env` for anything beyond local demos.",
    );
  }
  return AUTH_FALLBACK_SECRET;
}
