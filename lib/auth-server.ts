import { redirect, notFound } from "next/navigation";
import { auth } from "@/auth";
import type { Permission } from "@/lib/rbac";
import { roleHasPermission } from "@/lib/rbac";

export async function requireSession() {
  const session = await auth();
  if (!session?.user?.organizationId) redirect("/sign-in");
  return session;
}

export async function requirePermission(permission: Permission) {
  const session = await requireSession();
  if (!roleHasPermission(session.user.role, permission)) notFound();
  return session;
}
