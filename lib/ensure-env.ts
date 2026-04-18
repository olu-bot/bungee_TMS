/**
 * Ensures Prisma-required env vars exist before `@prisma/client` initializes.
 * Default: SQLite file in project root (same as prisma/dev.env). No Docker required.
 */
const DEFAULT_DATABASE_URL = "file:./dev.db";

let databaseUrlWarned = false;

function warnDatabaseFallback() {
  if (databaseUrlWarned) return;
  databaseUrlWarned = true;
  console.warn(
    "[db] DATABASE_URL is not set — using SQLite at ./dev.db. Run `npm run db:push` then `npm run db:seed`, or set DATABASE_URL in `.env` for Postgres.",
  );
}

if (!process.env.DATABASE_URL) {
  if (process.env.VERCEL === "1") {
    throw new Error("DATABASE_URL must be set when deploying on Vercel.");
  }
  process.env.DATABASE_URL = DEFAULT_DATABASE_URL;
  warnDatabaseFallback();
}
