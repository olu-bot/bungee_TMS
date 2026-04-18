import { requirePermission } from "@/lib/auth-server";
import { prisma } from "@/lib/db";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default async function PayrollPage() {
  const session = await requirePermission("payroll:read");
  const stubs = await prisma.payStub.findMany({
    where: { organizationId: session.user.organizationId },
    orderBy: { periodEnd: "desc" },
    include: { items: { include: { driver: { select: { name: true } } } } },
    take: 12,
  });

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">Payroll</h1>
        <p className="text-sm font-bold text-neutral-500 dark:text-white/85">Driver pay items roll into period stubs for approval and disbursement.</p>
      </header>

      <div className="grid gap-4 lg:grid-cols-2">
        {stubs.map((stub) => (
          <Card key={stub.id}>
            <CardHeader>
              <CardTitle>
                {stub.periodStart.toLocaleDateString()} — {stub.periodEnd.toLocaleDateString()}
              </CardTitle>
              <CardDescription>Status: {stub.status}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-slate-200">
              {stub.items.map((item) => (
                <div key={item.id} className="rounded-lg border border-sky-800/50 bg-sky-950/35 p-3">
                  <div className="font-bold text-white">{item.driver.name}</div>
                  <div className="text-xs text-slate-400">{item.description}</div>
                  <div className="mt-2 text-xs text-slate-300">
                    Amount:{" "}
                    <span className="font-bold text-white">
                      {new Intl.NumberFormat(undefined, { style: "currency", currency: "USD" }).format(Number(item.amount))}
                    </span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
