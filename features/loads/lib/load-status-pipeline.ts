import type { LoadStatus } from "@/lib/tms-enums";
import { LoadStatuses } from "@/lib/tms-enums";

const ORDER: LoadStatus[] = [
  LoadStatuses.NEW,
  LoadStatuses.PLANNING,
  LoadStatuses.DISPATCHED,
  LoadStatuses.IN_TRANSIT,
  LoadStatuses.DELIVERED,
  LoadStatuses.INVOICED,
  LoadStatuses.CLOSED,
];

const INDEX = new Map<LoadStatus, number>(ORDER.map((s, i) => [s, i]));

/**
 * Returns true if transitioning from → to follows the forward pipeline
 * (skips not allowed). Backward moves are rejected for operational integrity.
 */
export function isValidStatusTransition(from: LoadStatus, to: LoadStatus): boolean {
  if (from === to) return true;
  const i = INDEX.get(from);
  const j = INDEX.get(to);
  if (i === undefined || j === undefined) return false;
  return j === i + 1;
}

export function nextStatus(current: LoadStatus): LoadStatus | null {
  const i = INDEX.get(current);
  if (i === undefined || i >= ORDER.length - 1) return null;
  return ORDER[i + 1]!;
}
