"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import clsx from "clsx";
import { motion } from "framer-motion";
import { MAIN_NAV } from "@/lib/navigation";
import { roleHasPermission } from "@/lib/rbac";
import type { UserRole } from "@/lib/tms-enums";
import { useUiShellStore } from "@/lib/stores/ui-shell-store";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function Sidebar() {
  const pathname = usePathname();
  const { data } = useSession();
  const role = data?.user?.role as UserRole | undefined;
  const collapsed = useUiShellStore((s) => s.sidebarCollapsed);
  const toggle = useUiShellStore((s) => s.toggleSidebar);

  const items = MAIN_NAV.filter((item) => {
    if (!item.permission) return true;
    if (!role) return false;
    return roleHasPermission(role, item.permission);
  });

  return (
    <aside className="relative flex h-screen flex-col border-r-2 border-neutral-200 bg-white text-neutral-900 shadow-sidebar transition-colors duration-500 dark:border-white/10 dark:bg-neutral-950 dark:text-white dark:shadow-black/40">
      <div className={clsx("border-b border-neutral-100/90 pb-4 pt-5 dark:border-white/10", collapsed ? "px-2" : "px-4")}>
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className={clsx("px-2", collapsed && "flex justify-center")}
        >
          <Link
            href="/dashboard"
            className={clsx(
              "block rounded-lg outline-none ring-brand/0 transition-[box-shadow,opacity] duration-300 hover:opacity-95 focus-visible:ring-2 focus-visible:ring-brand/35",
              collapsed && "mx-auto",
            )}
          >
            <Image
              src="/logo.png"
              alt="Bungee Supply Chain"
              width={280}
              height={73}
              priority
              className={clsx(
                "h-11 w-auto max-w-[min(100%,220px)] object-contain object-left",
                collapsed && "h-9 max-w-[108px] object-contain object-center",
              )}
            />
          </Link>
        </motion.div>
      </div>

      <nav className="flex-1 space-y-0.5 overflow-y-auto overflow-x-hidden p-3">
        {items.map((item) => {
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <motion.div key={item.href} whileHover={{ x: collapsed ? 0 : 2 }} transition={{ type: "spring", stiffness: 420, damping: 32 }}>
              <Link
                href={item.href}
                title={collapsed ? item.label : undefined}
                className={clsx(
                    "relative block overflow-hidden rounded-xl py-2.5 text-sm font-semibold transition-colors duration-300 ease-out-soft",
                  collapsed ? "px-2 text-center" : "px-3",
                  !active &&
                    "text-neutral-800 hover:bg-neutral-100 hover:text-neutral-950 dark:text-white dark:hover:bg-white/10 dark:hover:text-white",
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="sidebar-active-pill"
                    className="absolute inset-0 z-0 rounded-xl bg-gradient-to-br from-blue-600 via-violet-600 to-brand shadow-lg shadow-[0_10px_28px_rgba(124,58,237,0.45)]"
                    transition={{ type: "spring", stiffness: 460, damping: 34 }}
                  />
                ) : null}
                <span className={clsx("relative z-10 block", active && "text-white")}>
                  {collapsed ? (item.shortLabel ?? item.label.slice(0, 2)) : item.label}
                </span>
              </Link>
            </motion.div>
          );
        })}
      </nav>

      <div className="border-t border-neutral-100/90 p-3 dark:border-white/10">
        <Button
          type="button"
          variant="secondary"
          size="sm"
          className="w-full justify-center gap-2 transition-transform duration-300 ease-out-soft active:scale-[0.98]"
          onClick={toggle}
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          {!collapsed ? "Collapse" : null}
        </Button>
      </div>
    </aside>
  );
}
