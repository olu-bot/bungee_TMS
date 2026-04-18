import { NextRequest } from "next/server";
import { Prisma } from "@prisma/client";
import type { LoadStatus } from "@/lib/tms-enums";
import { AuditActions } from "@/lib/tms-enums";
import { auth } from "@/auth";
import { prisma } from "@/lib/db";
import { roleHasPermission } from "@/lib/rbac";
import { updateLoadSchema } from "@/lib/schemas/load.schema";
import { jsonError, jsonZodError } from "@/lib/api-response";
import { isValidStatusTransition } from "@/features/loads/lib/load-status-pipeline";
import { omitUndefined } from "@/lib/object";

type RouteParams = { params: Promise<{ id: string }> };

export async function PATCH(req: NextRequest, { params }: RouteParams) {
  const session = await auth();
  if (!session?.user?.organizationId) return jsonError("Unauthorized", 401);
  if (!roleHasPermission(session.user.role, "loads:write")) return jsonError("Forbidden", 403);

  const { id } = await params;
  const body = await req.json().catch(() => null);
  const parsed = updateLoadSchema.safeParse(body);
  if (!parsed.success) return jsonZodError(parsed.error);
  if (Object.keys(parsed.data).length === 0) return jsonError("No changes supplied", 400);

  const existing = await prisma.load.findFirst({
    where: { id, organizationId: session.user.organizationId },
  });
  if (!existing) return jsonError("Not found", 404);

  if (parsed.data.status && parsed.data.status !== existing.status) {
    if (!isValidStatusTransition(existing.status as LoadStatus, parsed.data.status)) {
      return jsonError("Invalid status transition", 400);
    }
  }

  const raw = { ...parsed.data };
  delete (raw as { customerId?: string }).customerId;
  const data = omitUndefined(raw as Record<string, unknown>);
  const load = await prisma.load.update({
    where: { id },
    data: data as Prisma.LoadUpdateInput,
    include: { customer: { select: { name: true } } },
  });

  if (parsed.data.status && parsed.data.status !== existing.status) {
    await prisma.auditLog.create({
      data: {
        action: AuditActions.STATUS_CHANGE,
        entityType: "Load",
        entityId: load.id,
        summary: `Load ${load.referenceNo} → ${parsed.data.status}`,
        organizationId: session.user.organizationId,
        actorUserId: session.user.id,
        metadata: JSON.stringify({ from: existing.status, to: parsed.data.status }),
      },
    });
  }

  return Response.json(load);
}
