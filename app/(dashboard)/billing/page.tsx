import { requirePermission } from "@/lib/auth-server";
import { prisma } from "@/lib/db";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default async function BillingPage() {
  const session = await requirePermission("billing:read");
  const invoices = await prisma.invoice.findMany({
    where: { organizationId: session.user.organizationId },
    orderBy: { issueDate: "desc" },
    include: { customer: { select: { name: true } }, lineItems: true },
    take: 25,
  });

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">Billing</h1>
        <p className="text-sm font-bold text-neutral-500 dark:text-white/85">Invoice items roll up into customer invoices with audit-friendly totals.</p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Recent invoices</CardTitle>
          <CardDescription>Backed by Prisma models `Invoice` and `InvoiceLineItem` — POST via `/api/invoices` with Zod validation.</CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="text-xs uppercase text-slate-400">
              <tr className="border-b border-white/10">
                <th className="py-2 pr-4">Number</th>
                <th className="py-2 pr-4">Customer</th>
                <th className="py-2 pr-4">Status</th>
                <th className="py-2 pr-4">Lines</th>
                <th className="py-2 text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((inv) => (
                <tr key={inv.id} className="border-b border-white/[0.06] last:border-0">
                  <td className="py-3 pr-4 font-bold text-white">{inv.number}</td>
                  <td className="py-3 pr-4 text-slate-200">{inv.customer.name}</td>
                  <td className="py-3 pr-4 text-slate-300">{inv.status}</td>
                  <td className="py-3 pr-4 text-slate-300">{inv.lineItems.length}</td>
                  <td className="py-3 text-right font-bold text-white">
                    {new Intl.NumberFormat(undefined, { style: "currency", currency: "USD" }).format(Number(inv.total))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
