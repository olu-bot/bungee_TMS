import { requirePermission } from "@/lib/auth-server";
import { prisma } from "@/lib/db";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function CarriersPage() {
  const session = await requirePermission("carriers:read");
  const carriers = await prisma.carrier.findMany({
    where: { organizationId: session.user.organizationId },
    orderBy: { name: "asc" },
  });

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">Carriers</h1>
        <p className="text-sm font-bold text-neutral-500 dark:text-white/85">Partner capacity and compliance identifiers.</p>
      </header>
      <Card>
        <CardHeader>
          <CardTitle>Carrier roster</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-2">
          {carriers.map((c) => (
            <div key={c.id} className="rounded-xl border border-sky-800/50 bg-sky-950/35 p-4 shadow-inner">
              <div className="font-bold text-white">{c.name}</div>
              <div className="mt-2 text-xs text-slate-300">MC: {c.mcNumber ?? "—"}</div>
              <div className="text-xs text-slate-300">DOT: {c.dotNumber ?? "—"}</div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
