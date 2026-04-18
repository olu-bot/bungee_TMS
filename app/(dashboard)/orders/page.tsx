import { requirePermission } from "@/lib/auth-server";
import { ModulePlaceholder } from "@/components/layout/module-placeholder";

export default async function OrdersPage() {
  await requirePermission("loads:read");
  return (
    <ModulePlaceholder
      eyebrow="Operations"
      title="Orders"
      description="Centralize order capture, amendments, and status across every lane you run."
    />
  );
}
