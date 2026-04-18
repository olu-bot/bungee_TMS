import { requirePermission } from "@/lib/auth-server";
import { ModulePlaceholder } from "@/components/layout/module-placeholder";

export default async function ReceivablesPage() {
  await requirePermission("billing:read");
  return (
    <ModulePlaceholder
      eyebrow="Finance"
      title="Receivables"
      description="Aging, collections touchpoints, and cash application in one ledger-aligned surface."
    />
  );
}
