import { requirePermission } from "@/lib/auth-server";
import { prisma } from "@/lib/db";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, MapPin } from "lucide-react";

export default async function CustomersPage() {
  const session = await requirePermission("customers:read");
  const customers = await prisma.customer.findMany({
    where: { organizationId: session.user.organizationId },
    orderBy: { name: "asc" },
  });

  return (
    <div className="space-y-6 sm:space-y-8">
      <header className="space-y-2 border-b border-neutral-200/80 pb-6 dark:border-neutral-700/60">
        <p className="bg-gradient-to-r from-shine-violet via-shine-purple to-shine-blue bg-clip-text text-[11px] font-bold uppercase tracking-[0.2em] text-transparent dark:from-violet-300 dark:via-fuchsia-300 dark:to-blue-300">
          Network
        </p>
        <h1 className="text-balance text-2xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-3xl">Customers</h1>
        <p className="max-w-2xl text-sm font-bold leading-relaxed text-neutral-600 dark:text-white/85 sm:text-base">
          Shippers and consignees tied to your organization.
        </p>
      </header>

      <Card className="overflow-hidden shadow-soft">
        <CardHeader className="border-b border-l-4 border-white/10 border-l-violet-500 bg-gradient-to-br from-card-deep to-violet-950/40 pb-4 pt-5">
          <CardTitle className="text-lg">Directory</CardTitle>
          <CardDescription className="text-slate-300">
            Primary contact email and location for each shipper or consignee on your tenant.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-4 sm:p-6">
          {customers.length === 0 ? (
            <p className="rounded-xl border border-dashed border-sky-700/50 bg-sky-950/30 px-4 py-10 text-center text-sm text-slate-300">
              No customers on file. Run{" "}
              <code className="rounded bg-sky-950/80 px-1.5 py-0.5 font-mono text-xs text-slate-200 ring-1 ring-white/10">npm run db:seed</code>{" "}
              for demo records.
            </p>
          ) : (
            <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3">
              {customers.map((c) => (
                <li key={c.id}>
                  <article className="flex h-full flex-col rounded-2xl border border-sky-800/50 bg-sky-950/35 p-4 shadow-inner ring-1 ring-white/[0.04] transition-shadow hover:shadow-md sm:p-5">
                    <h2 className="text-base font-bold leading-snug text-white">{c.name}</h2>

                    <div className="mt-4 space-y-3 border-t border-white/10 pt-4">
                      <div className="flex gap-2.5">
                        <Mail className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" aria-hidden />
                        <div className="min-w-0">
                          <p className="text-[11px] font-bold uppercase tracking-wide text-slate-400">Email</p>
                          {c.email ? (
                            <a
                              href={`mailto:${c.email}`}
                              className="mt-0.5 block truncate text-sm font-bold text-brand-300 underline-offset-2 hover:underline"
                            >
                              {c.email}
                            </a>
                          ) : (
                            <p className="mt-0.5 text-sm font-bold text-amber-300">Not on file</p>
                          )}
                        </div>
                      </div>

                      <div className="flex gap-2.5">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" aria-hidden />
                        <div className="min-w-0">
                          <p className="text-[11px] font-bold uppercase tracking-wide text-slate-400">Location</p>
                          <p className="mt-0.5 text-sm font-bold text-slate-100">
                            {[c.city, c.state].filter(Boolean).join(", ") || (
                              <span className="text-amber-300">Not on file</span>
                            )}
                          </p>
                        </div>
                      </div>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
