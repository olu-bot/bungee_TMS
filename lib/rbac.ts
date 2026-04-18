import type { UserRole } from "@/lib/tms-enums";
import { USER_ROLE_VALUES, UserRoles } from "@/lib/tms-enums";

export type Permission =
  | "loads:read"
  | "loads:write"
  | "loads:assign"
  | "dispatch:board"
  | "billing:read"
  | "billing:write"
  | "payroll:read"
  | "payroll:write"
  | "customers:read"
  | "customers:write"
  | "carriers:read"
  | "carriers:write"
  | "drivers:read"
  | "drivers:write"
  | "assets:read"
  | "assets:write"
  | "settings:read"
  | "settings:write"
  | "audit:read";

const ROLE_MATRIX: Record<UserRole, Permission[]> = {
  [UserRoles.ADMIN]: [
    "loads:read",
    "loads:write",
    "loads:assign",
    "dispatch:board",
    "billing:read",
    "billing:write",
    "payroll:read",
    "payroll:write",
    "customers:read",
    "customers:write",
    "carriers:read",
    "carriers:write",
    "drivers:read",
    "drivers:write",
    "assets:read",
    "assets:write",
    "settings:read",
    "settings:write",
    "audit:read",
  ],
  [UserRoles.DISPATCHER]: [
    "loads:read",
    "loads:write",
    "loads:assign",
    "dispatch:board",
    "customers:read",
    "carriers:read",
    "drivers:read",
    "drivers:write",
    "assets:read",
    "assets:write",
    "audit:read",
  ],
  [UserRoles.BILLING]: [
    "loads:read",
    "billing:read",
    "billing:write",
    "payroll:read",
    "customers:read",
    "audit:read",
  ],
  [UserRoles.DRIVER_MANAGER]: [
    "loads:read",
    "dispatch:board",
    "drivers:read",
    "drivers:write",
    "assets:read",
    "assets:write",
    "audit:read",
  ],
  [UserRoles.READ_ONLY]: [
    "loads:read",
    "billing:read",
    "payroll:read",
    "customers:read",
    "carriers:read",
    "drivers:read",
    "assets:read",
    "settings:read",
    "audit:read",
  ],
};

function isUserRole(role: string): role is UserRole {
  return (USER_ROLE_VALUES as readonly string[]).includes(role);
}

export function roleHasPermission(role: UserRole | string | undefined, permission: Permission): boolean {
  if (!role || !isUserRole(role)) return false;
  return ROLE_MATRIX[role]?.includes(permission) ?? false;
}

export function assertPermission(role: UserRole | string | undefined, permission: Permission): void {
  if (!roleHasPermission(role, permission)) {
    const err = new Error("Forbidden");
    (err as Error & { status?: number }).status = 403;
    throw err;
  }
}
