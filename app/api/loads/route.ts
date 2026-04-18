import { NextRequest } from "next/server";
import { AuditActions } from "@/lib/tms-enums";
import { auth } from "@/auth";
import { prisma } from "@/lib/db";
import { roleHasPermission } from "@/lib/rbac";
import { createLoadSchema } from "@/lib/schemas/load.schema";
import { paginationSchema } from "@/lib/schemas/api.schema";
import { jsonError, jsonZodError } from "@/lib/api-response";

export async function GET(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.organizationId) return jsonError("Unauthorized", 401);
  if (!roleHasPermission(session.user.role, "loads:read")) return jsonError("Forbidden", 403);

  const { searchParams } = new URL(req.url);
  const parsed = paginationSchema.safeParse({
    take: searchParams.get("take") ?? undefined,
    skip: searchParams.get("skip") ?? undefined,
  });
  if (!parsed.success) return jsonZodError(parsed.error);

  const { take, skip } = parsed.data;

  const [items, total] = await Promise.all([
    prisma.load.findMany({
      where: { organizationId: session.user.organizationId },
      orderBy: { updatedAt: "desc" },
      take,
      skip,
      include: { customer: { select: { name: true } }, driver: { select: { name: true } } },
    }),
    prisma.load.count({ where: { organizationId: session.user.organizationId } }),
  ]);

  return Response.json({ items, total });
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.organizationId) return jsonError("Unauthorized", 401);
  if (!roleHasPermission(session.user.role, "loads:write")) return jsonError("Forbidden", 403);

  const body = await req.json().catch(() => null);
  const parsed = createLoadSchema.safeParse(body);
  if (!parsed.success) return jsonZodError(parsed.error);

  const data = parsed.data;

  const customer = await prisma.customer.findFirst({
    where: { id: data.customerId, organizationId: session.user.organizationId },
  });
  if (!customer) return jsonError("Customer not found", 404);

  const load = await prisma.load.create({
    data: {
      referenceNo: data.referenceNo,
      pickupCity: data.pickupCity,
      deliveryCity: data.deliveryCity,
      pickupDate: data.pickupDate,
      deliveryDate: data.deliveryDate,
      amount: data.amount,
      notes: data.notes,
      organizationId: session.user.organizationId,
      customerId: data.customerId,
    },
    include: { customer: { select: { name: true } } },
  });

  await prisma.auditLog.create({
    data: {
      action: AuditActions.CREATE,
      entityType: "Load",
      entityId: load.id,
      summary: `Load ${load.referenceNo} created`,
      organizationId: session.user.organizationId,
      actorUserId: session.user.id,
    },
  });

  return Response.json(load, { status: 201 });
}
