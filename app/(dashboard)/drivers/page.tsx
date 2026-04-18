import { requirePermission } from "@/lib/auth-server";
import { prisma } from "@/lib/db";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function DriversPage() {
  const session = await requirePermission("drivers:read");
  const drivers = await prisma.driver.findMany({
    where: { organizationId: session.user.organizationId },
    orderBy: { name: "asc" },
  });

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">Drivers</h1>
        <p className="text-sm font-bold text-neutral-500 dark:text-white/85">Operational profiles for dispatch and payroll alignment.</p>
      </header>
      <Card>
        <CardHeader>
          <CardTitle>Driver roster</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="text-xs uppercase text-slate-400">
              <tr className="border-b border-white/10">
                <th className="py-2 pr-4">Name</th>
                <th className="py-2 pr-4">Phone</th>
                <th className="py-2">License</th>
              </tr>
            </thead>
            <tbody>
              {drivers.map((d) => (
                <tr key={d.id} className="border-b border-white/[0.06] last:border-0">
                  <td className="py-3 pr-4 font-bold text-white">{d.name}</td>
                  <td className="py-3 pr-4 text-slate-300">{d.phone ?? "—"}</td>
                  <td className="py-3 text-slate-300">{d.licenseNumber ?? "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
