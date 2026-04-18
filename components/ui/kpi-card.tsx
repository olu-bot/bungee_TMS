"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { CountUpDelta, CountUpDisplay } from "@/components/ui/count-up";

export type KpiAccent = "brand" | "blue" | "violet" | "red";

const ACCENT_BAR: Record<KpiAccent, string> = {
  brand: "from-brand via-orange-500 to-shine-red",
  blue: "from-shine-blue via-shine-sky to-cyan-400",
  violet: "from-shine-purple via-shine-violet to-fuchsia-500",
  red: "from-shine-rose via-shine-red to-orange-500",
};

type KpiCardProps = {
  title: string;
  value: string;
  delta?: string;
  positive?: boolean;
  /** Top gradient stripe — use different values in a row for a vivid dashboard. */
  accent?: KpiAccent;
};

export function KpiCard({ title, value, delta, positive, accent = "brand" }: KpiCardProps) {
  return (
    <motion.div
      whileHover={{
        y: -5,
        transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
      }}
      whileTap={{ scale: 0.995 }}
      className="group relative overflow-hidden rounded-2xl border-2 border-sky-900/45 bg-card-deep p-5 pt-6 text-slate-100 shadow-lg shadow-black/25 ring-1 ring-white/[0.06] transition-shadow duration-500 ease-out-soft hover:border-brand/50 hover:shadow-lift hover:ring-white/[0.1]"
    >
      <div
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 z-10 h-1.5 rounded-t-2xl bg-gradient-to-r",
          ACCENT_BAR[accent],
        )}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 dark:via-white/20"
        aria-hidden
      />
      <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-300">{title}</div>
      <div className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-[1.65rem]">
        <CountUpDisplay text={value} />
      </div>
      {delta ? (
        <div
          className={cn(
            "mt-2.5 text-xs font-bold",
            positive
              ? "text-emerald-300"
              : delta.startsWith("-")
                ? "text-rose-300"
                : "text-slate-100",
          )}
        >
          <CountUpDelta text={delta} />{" "}
          <span className="font-bold text-slate-400">vs prior period</span>
        </div>
      ) : null}
    </motion.div>
  );
}
