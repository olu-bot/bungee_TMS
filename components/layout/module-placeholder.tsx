import type { ReactNode } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type ModulePlaceholderProps = {
  title: string;
  eyebrow?: string;
  description?: string;
  children?: ReactNode;
};

/**
 * Staged module shell — matches dashboard typography and card-deep surfaces.
 */
export function ModulePlaceholder({ title, eyebrow = "Workspace", description, children }: ModulePlaceholderProps) {
  return (
    <div className="space-y-6 sm:space-y-8">
      <header className="space-y-2 border-b border-neutral-200/80 pb-6 dark:border-white/10">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-600 dark:text-brand-400">{eyebrow}</p>
        <h1 className="text-balance text-2xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-3xl">{title}</h1>
        {description ? (
          <p className="max-w-2xl text-sm font-bold leading-relaxed text-neutral-600 dark:text-white/85">{description}</p>
        ) : null}
      </header>

      <Card className="overflow-hidden shadow-soft">
        <CardHeader className="border-b border-l-4 border-white/10 border-l-brand bg-gradient-to-br from-card-deep to-orange-950/30 pb-4 pt-5">
          <CardTitle className="text-lg">Coming next</CardTitle>
          <CardDescription className="text-slate-300">
            Navigation and RBAC are connected. This screen will host live data and actions in a follow-on iteration.
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-5">
          {children ?? (
            <p className="text-sm font-bold leading-relaxed text-slate-300">
              Use the rest of the workspace for operational flows today; this module will light up as APIs and tables land.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
