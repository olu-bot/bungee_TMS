"use client";

import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import type { ColumnDef } from "@tanstack/react-table";
import type { Load, Customer, Driver } from "@prisma/client";
import type { LoadStatus } from "@/lib/tms-enums";
import { DataTable } from "@/components/ui/data-table";
import { StatusChip } from "@/components/ui/status-chip";
import { Button } from "@/components/ui/button";
import { nextStatus } from "@/features/loads/lib/load-status-pipeline";
import { roleHasPermission } from "@/lib/rbac";
import type { UserRole } from "@/lib/tms-enums";

export type LoadRow = Load & {
  customer: Pick<Customer, "name">;
  driver: Pick<Driver, "name"> | null;
};

async function fetchLoads(): Promise<{ items: LoadRow[]; total: number }> {
  const res = await fetch("/api/loads", { credentials: "include" });
  if (!res.ok) throw new Error("Failed to load loads");
  return res.json();
}

export function LoadsTable() {
  const query = useQuery({ queryKey: ["loads"], queryFn: fetchLoads });
  const { data: session } = useSession();
  const role = session?.user?.role as UserRole | undefined;
  const canWriteLoads = role ? roleHasPermission(role, "loads:write") : false;

  const columns = useMemo<ColumnDef<LoadRow>[]>(
    () => [
      { accessorKey: "referenceNo", header: "Reference", cell: ({ getValue }) => <span className="font-medium">{String(getValue())}</span> },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => <StatusChip status={row.original.status as LoadStatus} />,
      },
      { accessorKey: "pickupCity", header: "Pickup" },
      { accessorKey: "deliveryCity", header: "Delivery" },
      {
        accessorKey: "customer.name",
        header: "Customer",
        cell: ({ row }) => row.original.customer.name,
      },
      {
        accessorKey: "driver",
        header: "Driver",
        cell: ({ row }) => row.original.driver?.name ?? "—",
      },
      {
        accessorKey: "amount",
        header: "Amount",
        cell: ({ getValue }) =>
          new Intl.NumberFormat(undefined, { style: "currency", currency: "USD" }).format(Number(getValue())),
      },
      {
        id: "actions",
        header: "",
        cell: ({ row }) =>
          canWriteLoads ? <AdvanceStatusButton load={row.original} onDone={() => query.refetch()} /> : null,
      },
    ],
    [query, canWriteLoads],
  );

  if (query.isLoading) {
    return <div className="rounded-xl border border-sky-800/50 bg-card-deep p-8 text-sm font-bold text-slate-300 shadow-inner">Loading loads…</div>;
  }

  if (query.isError) {
    return (
      <div className="rounded-xl border border-rose-500/40 bg-rose-950/40 p-4 text-sm font-bold text-rose-200">
        Unable to load data. Ensure you are signed in with a role that can view loads.
      </div>
    );
  }

  return <DataTable columns={columns} data={query.data?.items ?? []} />;
}

function AdvanceStatusButton({ load, onDone }: { load: LoadRow; onDone: () => void }) {
  const next = nextStatus(load.status as LoadStatus);
  if (!next) return <span className="text-xs font-bold text-slate-400">Terminal</span>;

  return (
    <Button
      size="sm"
      variant="secondary"
      type="button"
      onClick={async () => {
        await fetch(`/api/loads/${load.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ status: next }),
        });
        onDone();
      }}
    >
      Advance
    </Button>
  );
}
