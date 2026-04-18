import { requirePermission } from "@/lib/auth-server";
import { ModulePlaceholder } from "@/components/layout/module-placeholder";

export default async function PartnersPage() {
  await requirePermission("carriers:read");
  return (
    <ModulePlaceholder
      eyebrow="Network"
      title="Partners"
      description="3PL, broker, and capacity relationships with contracts, lanes, and performance history."
    />
  );
}
