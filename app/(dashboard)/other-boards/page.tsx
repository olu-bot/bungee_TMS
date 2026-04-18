import { requirePermission } from "@/lib/auth-server";
import { ModulePlaceholder } from "@/components/layout/module-placeholder";

export default async function OtherBoardsPage() {
  await requirePermission("dispatch:board");
  return (
    <ModulePlaceholder
      eyebrow="Dispatch"
      title="Other boards"
      description="Alternate dispatch lenses — yards, modes, and partner-specific boards without losing the canonical load record."
    />
  );
}
