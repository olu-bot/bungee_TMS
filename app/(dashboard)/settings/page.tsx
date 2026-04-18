import { requirePermission } from "@/lib/auth-server";
import { prisma } from "@/lib/db";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default async function SettingsPage() {
  const session = await requirePermission("settings:read");
  const org = await prisma.organization.findUnique({
    where: { id: session.user.organizationId },
    include: {
      settings: true,
      users: { select: { id: true, email: true, name: true, role: true }, orderBy: { email: "asc" } },
    },
  });

  if (!org) return null;

  let integrationsPreview: Record<string, unknown> = {};
  if (org.settings?.integrations) {
    try {
      integrationsPreview = JSON.parse(org.settings.integrations) as Record<string, unknown>;
    } catch {
      integrationsPreview = { raw: org.settings.integrations };
    }
  }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">Settings</h1>
        <p className="text-sm font-bold text-neutral-500 dark:text-white/85">Organization profile, roles, and integration placeholders.</p>
      </header>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Organization</CardTitle>
            <CardDescription>Core tenant record for all TMS entities.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-slate-200">
            <div>
              <span className="text-slate-400">Name:</span> {org.name}
            </div>
            <div>
              <span className="text-slate-400">Timezone:</span> {org.settings?.timezone ?? "—"}
            </div>
            <Separator className="my-3 bg-white/10" />
            <div className="text-xs text-slate-400">
              Integrations JSON (placeholder):{" "}
              <pre className="mt-2 max-h-40 overflow-auto rounded-lg border border-white/10 bg-sky-950/50 p-3 text-[11px] text-slate-200">
                {JSON.stringify(integrationsPreview, null, 2)}
              </pre>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Users & roles</CardTitle>
            <CardDescription>RBAC roles: Admin, Dispatcher, Billing, Driver Manager, Read-only.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {org.users.map((u) => (
              <div
                key={u.id}
                className="flex items-center justify-between rounded-lg border border-sky-800/50 bg-sky-950/35 px-3 py-2 text-sm text-slate-100"
              >
                <div>
                  <div className="font-bold text-white">{u.name}</div>
                  <div className="text-xs text-slate-400">{u.email}</div>
                </div>
                <span className="rounded-lg border border-white/10 bg-sky-950/60 px-2 py-1 text-xs font-bold text-slate-200">{u.role}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
