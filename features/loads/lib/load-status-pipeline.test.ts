import { describe, it, expect } from "vitest";
import { LoadStatuses } from "@/lib/tms-enums";
import { isValidStatusTransition, nextStatus } from "./load-status-pipeline";

describe("load-status-pipeline", () => {
  it("allows single-step forward transitions", () => {
    expect(isValidStatusTransition(LoadStatuses.NEW, LoadStatuses.PLANNING)).toBe(true);
    expect(isValidStatusTransition(LoadStatuses.PLANNING, LoadStatuses.DISPATCHED)).toBe(true);
  });

  it("rejects skips and backward moves", () => {
    expect(isValidStatusTransition(LoadStatuses.NEW, LoadStatuses.DISPATCHED)).toBe(false);
    expect(isValidStatusTransition(LoadStatuses.IN_TRANSIT, LoadStatuses.PLANNING)).toBe(false);
  });

  it("returns next status", () => {
    expect(nextStatus(LoadStatuses.NEW)).toBe(LoadStatuses.PLANNING);
    expect(nextStatus(LoadStatuses.CLOSED)).toBeNull();
  });
});
