import { AUTH_FALLBACK_SECRET } from "@/lib/auth-constants";

function warnFallbackOnce() {
  const g = globalThis as typeof globalThis & { __bungeeAuthFallbackWarned?: boolean };
  if (g.__bungeeAuthFallbackWarned) return;
  g.__bungeeAuthFallbackWarned = true;
  console.warn(
    "[auth] AUTH_SECRET is not set — using built-in local test secret for middleware JWT. Set AUTH_SECRET in `.env` for anything beyond local demos.",
  );
}

/**
 * Secret for `getToken` in **Edge** middleware — must match the value used by NextAuth on the server.
 */
export function getAuthSecretForEdge(): string {
  const secret = process.env.AUTH_SECRET ?? process.env.NEXTAUTH_SECRET;
  if (secret) return secret;
  warnFallbackOnce();
  return AUTH_FALLBACK_SECRET;
}
