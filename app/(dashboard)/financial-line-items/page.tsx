import { requirePermission } from "@/lib/auth-server";
import { ModulePlaceholder } from "@/components/layout/module-placeholder";

export default async function FinancialLineItemsPage() {
  await requirePermission("billing:read");
  return (
    <ModulePlaceholder
      eyebrow="Finance"
      title="Financial line items"
      description="Granular accruals, adjustments, and allocation before they roll into invoices and receivables."
    />
  );
}
