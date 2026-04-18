"use client";

import { motion } from "framer-motion";
import { KpiCard } from "@/components/ui/kpi-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Timeline } from "@/components/ui/timeline";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.07, delayChildren: 0.04 },
  },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export function DashboardOverview() {
  return (
    <div className="space-y-8">
      <motion.header
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-1"
      >
        <p className="bg-gradient-to-r from-shine-blue via-shine-purple to-shine-red bg-clip-text text-xs font-bold uppercase tracking-[0.2em] text-transparent dark:from-blue-400 dark:via-violet-300 dark:to-rose-400">
          Operations
        </p>
        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-3xl">Operations dashboard</h1>
        <p className="max-w-2xl text-sm font-bold leading-relaxed text-neutral-600 dark:text-white/85">
          Real-time visibility across dispatch, billing, and execution — tuned for high-density B2B review.
        </p>
      </motion.header>

      <motion.section variants={container} initial="hidden" animate="show" className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <motion.div variants={item}>
          <KpiCard accent="brand" title="Active loads" value="142" delta="+8.2%" positive />
        </motion.div>
        <motion.div variants={item}>
          <KpiCard accent="blue" title="On-time delivery" value="97.1%" delta="+1.4%" positive />
        </motion.div>
        <motion.div variants={item}>
          <KpiCard accent="violet" title="Unbilled revenue" value="$184,230" delta="-2.1%" />
        </motion.div>
        <motion.div variants={item}>
          <KpiCard accent="red" title="Exceptions" value="11" delta="-26%" />
        </motion.div>
      </motion.section>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
        className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]"
      >
        <Card className="overflow-hidden">
          <CardHeader className="border-b border-l-4 border-white/10 border-l-blue-500 bg-gradient-to-br from-card-deep to-blue-950/45 pb-4">
            <CardTitle className="text-base">Today&apos;s priorities</CardTitle>
          </CardHeader>
          <CardContent className="pt-5">
            <ul className="space-y-3 text-sm text-slate-200">
              {[
                "Review delayed loads requiring reassignment.",
                "Approve 12 invoice-ready loads for billing.",
                "Resolve 3 POD-missing manifests before 6 PM.",
              ].map((text, i) => {
                const priorityDots = [
                  "mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gradient-to-br from-blue-600 to-cyan-400 ring-2 ring-blue-400/60",
                  "mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gradient-to-br from-violet-600 to-fuchsia-500 ring-2 ring-violet-400/60",
                  "mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gradient-to-br from-rose-600 to-red-500 ring-2 ring-rose-400/60",
                ] as const;
                return (
                <motion.li
                  key={text}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.06, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="flex gap-3 rounded-lg border border-transparent px-2 py-1.5 transition-colors duration-300 ease-out-soft hover:border-blue-500/40 hover:bg-sky-950/40"
                >
                  <span className={priorityDots[i % 3]} aria-hidden />
                  <span className="leading-relaxed">{text}</span>
                </motion.li>
                );
              })}
            </ul>
          </CardContent>
        </Card>

        <Card className="overflow-hidden">
          <CardHeader className="border-b border-l-4 border-white/10 border-l-violet-500 bg-gradient-to-br from-card-deep to-violet-950/40 pb-4">
            <CardTitle className="text-base">Ops timeline</CardTitle>
          </CardHeader>
          <CardContent className="pt-5">
            <Timeline
              items={[
                { id: "1", title: "Dispatch released morning plan", time: "08:10 CT", meta: "Auto-generated from TMS rules" },
                { id: "2", title: "Billing batch queued (12 loads)", time: "09:40 CT", meta: "Awaiting dispatcher confirmation" },
                { id: "3", title: "Driver check-in: BC-1042", time: "10:05 CT", meta: "Chicago yard" },
              ]}
            />
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
