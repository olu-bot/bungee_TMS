import { requirePermission } from "@/lib/auth-server";
import { ModulePlaceholder } from "@/components/layout/module-placeholder";

export default async function AnalyticsPage() {
  await requirePermission("loads:read");
  return (
    <ModulePlaceholder
      eyebrow="Insight"
      title="Analytics"
      description="Operational and commercial KPIs across loads, revenue, and service quality."
    />
  );
}
