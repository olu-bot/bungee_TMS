import { describe, it, expect } from "vitest";
import { UserRoles } from "@/lib/tms-enums";
import { roleHasPermission } from "./rbac";

describe("rbac", () => {
  it("grants admin full billing write", () => {
    expect(roleHasPermission(UserRoles.ADMIN, "billing:write")).toBe(true);
  });

  it("denies read-only load assignment", () => {
    expect(roleHasPermission(UserRoles.READ_ONLY, "loads:assign")).toBe(false);
  });

  it("allows dispatcher on dispatch board", () => {
    expect(roleHasPermission(UserRoles.DISPATCHER, "dispatch:board")).toBe(true);
  });
});
