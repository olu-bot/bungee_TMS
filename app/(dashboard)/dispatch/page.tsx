import type { LoadStatus } from "@/lib/tms-enums";
import { LoadStatuses } from "@/lib/tms-enums";
import { requirePermission } from "@/lib/auth-server";
import { prisma } from "@/lib/db";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusChip } from "@/components/ui/status-chip";
import { Separator } from "@/components/ui/separator";

export default async function DispatchPage() {
  const session = await requirePermission("dispatch:board");

  const [loads, drivers, assets] = await Promise.all([
    prisma.load.findMany({
      where: {
        organizationId: session.user.organizationId,
        status: { in: [LoadStatuses.PLANNING, LoadStatuses.DISPATCHED, LoadStatuses.IN_TRANSIT] },
      },
      orderBy: { pickupDate: "asc" },
      take: 12,
      include: { customer: true, driver: true, asset: true },
    }),
    prisma.driver.findMany({ where: { organizationId: session.user.organizationId }, take: 8 }),
    prisma.asset.findMany({ where: { organizationId: session.user.organizationId }, take: 8 }),
  ]);

  return (
    <div className="space-y-6 sm:space-y-8">
      <header className="space-y-2 border-b border-neutral-200/80 pb-6 dark:border-neutral-700/60">
        <p className="bg-gradient-to-r from-shine-blue via-shine-purple to-shine-red bg-clip-text text-[11px] font-bold uppercase tracking-[0.2em] text-transparent dark:from-blue-400 dark:via-violet-300 dark:to-rose-400">
          Operations
        </p>
        <h1 className="text-balance text-2xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-3xl">
          Dispatch board
        </h1>
        <p className="max-w-2xl text-sm font-bold leading-relaxed text-neutral-600 dark:text-white/85 sm:text-base">
          Assign drivers and assets to planned and active loads.
        </p>
      </header>

      <div className="grid gap-5 lg:gap-6 xl:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
        <Card className="overflow-hidden shadow-soft">
          <CardHeader className="border-b border-l-4 border-white/10 border-l-rose-500 bg-gradient-to-br from-card-deep to-rose-950/35 pb-4 pt-5">
            <CardTitle className="text-lg">Loads needing attention</CardTitle>
            <CardDescription className="text-slate-300">Segmented panel layout for high-density dispatch review.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 p-4 sm:p-6">
            {loads.length === 0 ? (
              <p className="rounded-xl border border-dashed border-sky-700/50 bg-sky-950/30 px-4 py-8 text-center text-sm text-slate-300">
                No active board rows. Seed the database to see sample loads.
              </p>
            ) : (
              loads.map((load) => (
                <article
                  key={load.id}
                  className="rounded-2xl border border-sky-800/50 bg-card-deep p-4 shadow-inner ring-1 ring-white/[0.04] transition-colors sm:p-5"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-start sm:justify-between">
                    <div className="min-w-0 space-y-1">
                      <div className="font-mono text-sm font-bold tracking-tight text-white sm:text-base">
                        {load.referenceNo}
                      </div>
                      <p className="text-xs font-bold leading-relaxed text-slate-300 sm:text-sm">
                        <span className="text-slate-100">{load.pickupCity}</span>
                        <span className="text-slate-500"> → </span>
                        <span className="text-slate-100">{load.deliveryCity}</span>
                        <span className="text-slate-500"> · </span>
                        <span className="text-slate-200">{load.customer.name}</span>
                      </p>
                    </div>
                    <div className="shrink-0">
                      <StatusChip status={load.status as LoadStatus} />
                    </div>
                  </div>
                  <Separator className="my-4 bg-white/10" />
                  <dl className="grid gap-3 text-sm sm:grid-cols-2 sm:gap-4">
                    <div className="rounded-lg border border-white/5 bg-sky-950/40 px-3 py-2.5">
                      <dt className="text-[11px] font-bold uppercase tracking-wide text-slate-400">Driver</dt>
                      <dd className="mt-1 font-bold text-slate-100">
                        {load.driver?.name ?? (
                          <span className="text-amber-300">Unassigned</span>
                        )}
                      </dd>
                    </div>
                    <div className="rounded-lg border border-white/5 bg-sky-950/40 px-3 py-2.5">
                      <dt className="text-[11px] font-bold uppercase tracking-wide text-slate-400">Asset</dt>
                      <dd className="mt-1 font-bold text-slate-100">
                        {load.asset?.unitNumber ?? (
                          <span className="text-amber-300">Unassigned</span>
                        )}
                      </dd>
                    </div>
                  </dl>
                </article>
              ))
            )}
          </CardContent>
        </Card>

        <aside className="space-y-4 lg:space-y-5">
          <Card className="overflow-hidden shadow-soft">
            <CardHeader className="border-b border-l-4 border-white/10 border-l-blue-500 bg-gradient-to-br from-card-deep to-blue-950/40 pb-4 pt-5">
              <CardTitle className="text-lg">Drivers</CardTitle>
              <CardDescription className="text-slate-300">Driver manager workflow hooks land here next.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2 p-4 sm:p-5">
              {drivers.length === 0 ? (
                <p className="text-sm text-slate-300">No drivers on file.</p>
              ) : (
                drivers.map((d) => (
                  <div
                    key={d.id}
                    className="rounded-xl border border-sky-800/50 bg-sky-950/35 px-3.5 py-3 text-slate-100 shadow-inner sm:px-4"
                  >
                    <div className="font-bold leading-snug">{d.name}</div>
                    <div className="mt-1 text-xs text-slate-400 sm:text-sm">{d.phone ?? "No phone on file"}</div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>

          <Card className="overflow-hidden shadow-soft">
            <CardHeader className="border-b border-l-4 border-white/10 border-l-violet-500 bg-gradient-to-br from-card-deep to-violet-950/40 pb-4 pt-5">
              <CardTitle className="text-lg">Assets</CardTitle>
              <CardDescription className="text-slate-300">Fleet units available for assignment.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2 p-4 sm:p-5">
              {assets.length === 0 ? (
                <p className="text-sm text-slate-300">No assets on file.</p>
              ) : (
                assets.map((a) => (
                  <div
                    key={a.id}
                    className="rounded-xl border border-sky-800/50 bg-sky-950/35 px-3.5 py-3 text-sm shadow-inner sm:px-4"
                  >
                    <span className="font-mono font-bold text-white">{a.unitNumber}</span>
                    <span className="text-slate-500"> · </span>
                    <span className="text-slate-200">{a.type}</span>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
