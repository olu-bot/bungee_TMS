import { requirePermission } from "@/lib/auth-server";
import { prisma } from "@/lib/db";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Timeline } from "@/components/ui/timeline";

export default async function AuditPage() {
  const session = await requirePermission("audit:read");
  const logs = await prisma.auditLog.findMany({
    where: { organizationId: session.user.organizationId },
    orderBy: { createdAt: "desc" },
    take: 40,
    include: { actor: { select: { name: true, email: true } } },
  });

  const items = logs.map((log) => ({
    id: log.id,
    title: `${log.action.replaceAll("_", " ")} · ${log.summary}`,
    time: log.createdAt.toLocaleString(),
    meta: log.actor ? `${log.actor.name} (${log.actor.email})` : "System",
  }));

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">Audit & activity</h1>
        <p className="text-sm font-bold text-neutral-500 dark:text-white/85">Immutable trail across operational, billing, and access events.</p>
      </header>

      <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <CardHeader>
            <CardTitle>Timeline</CardTitle>
            <CardDescription>Visual language tuned for B2B review — soft panels, clear hierarchy.</CardDescription>
          </CardHeader>
          <CardContent>
            <Timeline items={items} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Raw feed</CardTitle>
            <CardDescription>High-density table for exports and investigations.</CardDescription>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-xs">
              <thead className="uppercase text-slate-400">
                <tr className="border-b border-white/10">
                  <th className="py-2 pr-3">Action</th>
                  <th className="py-2 pr-3">Entity</th>
                  <th className="py-2">When</th>
                </tr>
              </thead>
              <tbody>
                {logs.map((log) => (
                  <tr key={log.id} className="border-b border-white/[0.06] last:border-0">
                    <td className="py-2 pr-3 font-bold text-slate-100">{log.action}</td>
                    <td className="py-2 pr-3 text-slate-300">
                      {log.entityType} {log.entityId ? `· ${log.entityId.slice(0, 8)}…` : ""}
                    </td>
                    <td className="py-2 text-slate-400">{log.createdAt.toISOString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
