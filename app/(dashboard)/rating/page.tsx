import { requirePermission } from "@/lib/auth-server";
import { ModulePlaceholder } from "@/components/layout/module-placeholder";

export default async function RatingPage() {
  await requirePermission("drivers:read");
  return (
    <ModulePlaceholder
      eyebrow="Fleet"
      title="Rating"
      description="Driver and carrier scorecards with structured feedback tied to real trips."
    />
  );
}
