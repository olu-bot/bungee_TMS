import { LoadsTable } from "@/features/loads/components/loads-table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function LoadsPage() {
  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">Loads</h1>
          <p className="text-sm font-bold text-neutral-500 dark:text-white/85">Create, monitor, and advance freight through the operational pipeline.</p>
        </div>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Active freight</CardTitle>
          <CardDescription>Data grid backed by TanStack Table + React Query against validated API routes.</CardDescription>
        </CardHeader>
        <CardContent className="p-0 sm:p-0">
          <div className="p-5 pt-0">
            <LoadsTable />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
