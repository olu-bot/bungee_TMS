import { requirePermission } from "@/lib/auth-server";
import { ModulePlaceholder } from "@/components/layout/module-placeholder";

export default async function ManifestsPage() {
  await requirePermission("loads:read");
  return (
    <ModulePlaceholder
      eyebrow="Operations"
      title="Manifests"
      description="Build, validate, and publish manifests with load-level traceability."
    />
  );
}
