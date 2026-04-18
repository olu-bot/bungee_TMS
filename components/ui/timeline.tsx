"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export type TimelineItem = {
  id: string;
  title: string;
  time: string;
  meta?: string;
};

const listVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.06 },
  },
};

const rowVariants = {
  hidden: { opacity: 0, x: -10 },
  show: { opacity: 1, x: 0, transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] } },
};

export function Timeline({ items, className }: { items: TimelineItem[]; className?: string }) {
  return (
    <motion.ol
      variants={listVariants}
      initial="hidden"
      animate="show"
      className={cn("relative border-l-[3px] border-l-blue-500/90 pl-6 dark:border-l-violet-400/90", className)}
    >
      {items.map((item, idx) => {
        const dot = [
          "border-white bg-gradient-to-br from-blue-600 to-cyan-400 shadow-md ring-2 ring-blue-400/70 dark:border-neutral-900",
          "border-white bg-gradient-to-br from-violet-600 to-fuchsia-500 shadow-md ring-2 ring-violet-400/70 dark:border-neutral-900",
          "border-white bg-gradient-to-br from-rose-600 to-red-500 shadow-md ring-2 ring-rose-400/70 dark:border-neutral-900",
        ][idx % 3] as string;
        return (
        <motion.li key={item.id} variants={rowVariants} className={cn("mb-8 ml-1", idx === items.length - 1 && "mb-0")}>
          <motion.span layout className={cn("absolute -left-[6px] mt-1.5 h-3 w-3 rounded-full", dot)} />
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <p className="text-sm font-bold text-slate-100">{item.title}</p>
            <time className="text-xs tabular-nums text-slate-400">{item.time}</time>
          </div>
          {item.meta ? <p className="mt-1 text-xs font-bold leading-relaxed text-slate-400">{item.meta}</p> : null}
        </motion.li>
        );
      })}
    </motion.ol>
  );
}
