import type { LoadStatus } from "@/lib/tms-enums";
import { cn } from "@/lib/utils";

const STATUS_STYLES: Record<LoadStatus, string> = {
  NEW: "bg-gradient-to-r from-rose-100 to-orange-100 text-rose-950 ring-rose-300 dark:from-rose-900/80 dark:to-orange-900/60 dark:text-rose-50 dark:ring-rose-500",
  PLANNING: "bg-sky-300 text-sky-950 ring-sky-500 dark:bg-sky-500 dark:text-white dark:ring-sky-300",
  DISPATCHED: "bg-amber-300 text-amber-950 ring-amber-500 dark:bg-amber-500 dark:text-amber-950 dark:ring-amber-300",
  IN_TRANSIT: "bg-indigo-400 text-white ring-indigo-500 dark:bg-indigo-500 dark:text-white dark:ring-indigo-300",
  DELIVERED: "bg-emerald-400 text-emerald-950 ring-emerald-600 dark:bg-emerald-500 dark:text-emerald-950 dark:ring-emerald-300",
  INVOICED: "bg-violet-400 text-violet-950 ring-violet-600 dark:bg-violet-500 dark:text-white dark:ring-violet-300",
  CLOSED: "bg-neutral-200 text-neutral-900 ring-neutral-400 dark:bg-neutral-600 dark:text-white dark:ring-neutral-400",
};

function formatStatus(status: LoadStatus) {
  return status.replaceAll("_", " ");
}

export function StatusChip({ status, className }: { status: LoadStatus; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-lg px-2.5 py-0.5 text-xs font-semibold ring-2 ring-inset",
        STATUS_STYLES[status],
        className,
      )}
    >
      {formatStatus(status)}
    </span>
  );
}
