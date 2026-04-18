import { requirePermission } from "@/lib/auth-server";
import { prisma } from "@/lib/db";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function AssetsPage() {
  const session = await requirePermission("assets:read");
  const assets = await prisma.asset.findMany({
    where: { organizationId: session.user.organizationId },
    orderBy: { unitNumber: "asc" },
  });

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">Assets</h1>
        <p className="text-sm font-bold text-neutral-500 dark:text-white/85">Power units and trailing equipment tied to dispatch.</p>
      </header>
      <Card>
        <CardHeader>
          <CardTitle>Fleet inventory</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-2">
          {assets.map((a) => (
            <div key={a.id} className="rounded-xl border border-sky-800/50 bg-sky-950/35 p-4 shadow-inner">
              <div className="text-sm font-bold text-white">{a.unitNumber}</div>
              <div className="text-xs text-slate-400">{a.type}</div>
              <div className="mt-2 text-xs text-slate-300">VIN: {a.vin ?? "—"}</div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
