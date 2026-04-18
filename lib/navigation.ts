import type { Permission } from "./rbac";

export type NavItem = {
  href: string;
  label: string;
  /** If set, item is hidden unless the role has this permission */
  permission?: Permission;
  /** Collapsed sidebar label (defaults to first two characters of `label`) */
  shortLabel?: string;
};

/**
 * Primary sidebar — aligned with operational / finance / network modules.
 * Permissions gate visibility; staged routes render a consistent placeholder shell.
 */
export const MAIN_NAV: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", shortLabel: "Db" },
  { href: "/orders", label: "Orders", permission: "loads:read", shortLabel: "Or" },
  { href: "/quotes", label: "Quotes", permission: "loads:read", shortLabel: "Qu" },
  { href: "/manifests", label: "Manifests", permission: "loads:read", shortLabel: "Ma" },
  { href: "/tasks", label: "Tasks", permission: "loads:read", shortLabel: "Ta" },
  { href: "/loads", label: "Loads", permission: "loads:read", shortLabel: "Lo" },
  { href: "/financial-line-items", label: "Financial line items", permission: "billing:read", shortLabel: "FI" },
  { href: "/receivables", label: "Receivables", permission: "billing:read", shortLabel: "Rc" },
  { href: "/billing", label: "Billing", permission: "billing:read", shortLabel: "Bi" },
  { href: "/payroll", label: "Payroll", permission: "payroll:read", shortLabel: "Py" },
  { href: "/customers", label: "Customers", permission: "customers:read", shortLabel: "Cu" },
  { href: "/analytics", label: "Analytics", permission: "loads:read", shortLabel: "An" },
  { href: "/partners", label: "Partners", permission: "carriers:read", shortLabel: "Pa" },
  { href: "/carriers", label: "Carriers", permission: "carriers:read", shortLabel: "Ca" },
  { href: "/assets", label: "Assets", permission: "assets:read", shortLabel: "As" },
  { href: "/rating", label: "Rating", permission: "drivers:read", shortLabel: "Ra" },
  { href: "/drivers", label: "Drivers", permission: "drivers:read", shortLabel: "Dr" },
  { href: "/dispatch", label: "Dispatch Board", permission: "dispatch:board", shortLabel: "Di" },
  { href: "/other-boards", label: "Other boards", permission: "dispatch:board", shortLabel: "OB" },
  { href: "/settings", label: "Settings", permission: "settings:read", shortLabel: "Se" },
  { href: "/shared", label: "Shared with me", permission: "loads:read", shortLabel: "SM" },
  { href: "/audit", label: "Audit & Activity", permission: "audit:read", shortLabel: "Au" },
];
