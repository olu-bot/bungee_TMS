import { z } from "zod";

export const USER_ROLE_VALUES = ["ADMIN", "DISPATCHER", "BILLING", "DRIVER_MANAGER", "READ_ONLY"] as const;
export type UserRole = (typeof USER_ROLE_VALUES)[number];

export const UserRoles = {
  ADMIN: "ADMIN",
  DISPATCHER: "DISPATCHER",
  BILLING: "BILLING",
  DRIVER_MANAGER: "DRIVER_MANAGER",
  READ_ONLY: "READ_ONLY",
} as const satisfies Record<string, UserRole>;

export const LOAD_STATUS_VALUES = [
  "NEW",
  "PLANNING",
  "DISPATCHED",
  "IN_TRANSIT",
  "DELIVERED",
  "INVOICED",
  "CLOSED",
] as const;
export type LoadStatus = (typeof LOAD_STATUS_VALUES)[number];
export const loadStatusZod = z.enum(LOAD_STATUS_VALUES);

export const LoadStatuses = {
  NEW: "NEW",
  PLANNING: "PLANNING",
  DISPATCHED: "DISPATCHED",
  IN_TRANSIT: "IN_TRANSIT",
  DELIVERED: "DELIVERED",
  INVOICED: "INVOICED",
  CLOSED: "CLOSED",
} as const satisfies Record<string, LoadStatus>;

export const INVOICE_STATUS_VALUES = ["DRAFT", "SENT", "PARTIALLY_PAID", "PAID", "VOID"] as const;
export type InvoiceStatus = (typeof INVOICE_STATUS_VALUES)[number];
export const invoiceStatusZod = z.enum(INVOICE_STATUS_VALUES);

export const InvoiceStatuses = {
  DRAFT: "DRAFT",
  SENT: "SENT",
  PARTIALLY_PAID: "PARTIALLY_PAID",
  PAID: "PAID",
  VOID: "VOID",
} as const satisfies Record<string, InvoiceStatus>;

export const PAY_STUB_STATUS_VALUES = ["DRAFT", "APPROVED", "PAID"] as const;
export type PayStubStatus = (typeof PAY_STUB_STATUS_VALUES)[number];

export const PayStubStatuses = {
  DRAFT: "DRAFT",
  APPROVED: "APPROVED",
  PAID: "PAID",
} as const satisfies Record<string, PayStubStatus>;

export const AUDIT_ACTION_VALUES = ["CREATE", "UPDATE", "DELETE", "LOGIN", "ASSIGN", "STATUS_CHANGE"] as const;
export type AuditAction = (typeof AUDIT_ACTION_VALUES)[number];

export const AuditActions = {
  CREATE: "CREATE",
  UPDATE: "UPDATE",
  DELETE: "DELETE",
  LOGIN: "LOGIN",
  ASSIGN: "ASSIGN",
  STATUS_CHANGE: "STATUS_CHANGE",
} as const satisfies Record<string, AuditAction>;
