import { requirePermission } from "@/lib/auth-server";
import { ModulePlaceholder } from "@/components/layout/module-placeholder";

export default async function QuotesPage() {
  await requirePermission("loads:read");
  return (
    <ModulePlaceholder
      eyebrow="Commercial"
      title="Quotes"
      description="Structured quoting, approvals, and conversion into committed freight."
    />
  );
}
