import { requirePermission } from "@/lib/auth-server";
import { ModulePlaceholder } from "@/components/layout/module-placeholder";

export default async function SharedWithMePage() {
  await requirePermission("loads:read");
  return (
    <ModulePlaceholder
      eyebrow="Workspace"
      title="Shared with me"
      description="Views, filters, and saved boards teammates pinned for your role — always in context of the tenant."
    />
  );
}
