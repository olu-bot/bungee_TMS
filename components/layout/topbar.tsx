"use client";

import { signOut, useSession } from "next-auth/react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export function Topbar() {
  const { data } = useSession();

  return (
    <motion.header
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      className="relative sticky top-0 z-20 flex min-h-[3.25rem] flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b-2 border-neutral-200 bg-white px-4 py-2 shadow-sm transition-colors duration-500 dark:border-white/15 dark:bg-neutral-950 sm:min-h-[3.25rem] sm:flex-nowrap sm:px-8 sm:py-0"
    >
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[3px] bg-gradient-to-r from-blue-600 via-violet-600 to-rose-600 dark:from-blue-400 dark:via-fuchsia-400 dark:to-rose-400"
        aria-hidden
      />
      <div className="relative z-[2] flex min-w-0 flex-1 flex-col gap-0.5 sm:flex-row sm:items-center sm:gap-2.5">
        <span className="text-[11px] font-semibold uppercase tracking-wide text-neutral-700 dark:text-white/90 sm:text-sm sm:font-medium sm:normal-case sm:tracking-normal">
          Signed in as
        </span>
        <span className="truncate text-sm font-semibold text-neutral-900 dark:text-white sm:text-base">{data?.user?.email ?? "…"}</span>
      </div>
      <div className="relative z-[2] flex w-full shrink-0 items-center justify-end gap-3 sm:w-auto">
        <span className="inline-flex max-w-[min(100%,220px)] truncate rounded-full border-2 border-brand-600 bg-brand px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white shadow-lg shadow-[0_6px_20px_rgba(226,86,26,0.5)] dark:border-brand dark:bg-brand dark:text-white">
          {data?.user?.role?.replaceAll("_", " ") ?? "—"}
        </span>
        <div className="flex items-center gap-2">
          <Separator orientation="vertical" className="hidden h-7 sm:block" />
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="shrink-0 font-semibold text-neutral-800 transition-colors duration-300 ease-out-soft hover:bg-neutral-100 hover:text-neutral-950 dark:text-white dark:hover:bg-white/10 dark:hover:text-white"
            onClick={() => signOut({ callbackUrl: "/sign-in" })}
          >
            Sign out
          </Button>
        </div>
      </div>
    </motion.header>
  );
}
