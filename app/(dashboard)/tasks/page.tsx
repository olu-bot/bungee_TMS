import { requirePermission } from "@/lib/auth-server";
import { ModulePlaceholder } from "@/components/layout/module-placeholder";

export default async function TasksPage() {
  await requirePermission("loads:read");
  return (
    <ModulePlaceholder
      eyebrow="Workspace"
      title="Tasks"
      description="Action inbox tied to loads, customers, and exceptions — nothing slips through ad hoc email."
    />
  );
}
