"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { useUiShellStore } from "@/lib/stores/ui-shell-store";

export function AppShell({ children }: { children: ReactNode }) {
  const collapsed = useUiShellStore((s) => s.sidebarCollapsed);

  return (
    <div className="min-h-screen bg-[rgb(var(--bg))] text-neutral-900 transition-colors duration-500 dark:text-white">
      <div
        className={cn(
          "grid min-h-screen transition-[grid-template-columns] duration-500 ease-out-expo",
          collapsed ? "grid-cols-[72px_1fr]" : "grid-cols-[260px_1fr]",
        )}
      >
        <Sidebar />
        <main className="dashboard-main-bold relative min-h-screen bg-[rgb(var(--bg))] text-neutral-900 transition-colors duration-500 dark:text-white">
          <Topbar />
          <div className="p-6 pb-10 sm:p-8">{children}</div>
        </main>
      </div>
    </div>
  );
}
