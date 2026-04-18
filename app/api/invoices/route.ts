import { NextRequest } from "next/server";
import { AuditActions } from "@/lib/tms-enums";
import { auth } from "@/auth";
import { prisma } from "@/lib/db";
import { roleHasPermission } from "@/lib/rbac";
import { createInvoiceSchema, computeInvoiceTotals } from "@/lib/schemas/invoice.schema";
import { paginationSchema } from "@/lib/schemas/api.schema";
import { jsonError, jsonZodError } from "@/lib/api-response";

export async function GET(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.organizationId) return jsonError("Unauthorized", 401);
  if (!roleHasPermission(session.user.role, "billing:read")) return jsonError("Forbidden", 403);

  const { searchParams } = new URL(req.url);
  const parsed = paginationSchema.safeParse({
    take: searchParams.get("take") ?? undefined,
    skip: searchParams.get("skip") ?? undefined,
  });
  if (!parsed.success) return jsonZodError(parsed.error);

  const { take, skip } = parsed.data;

  const [items, total] = await Promise.all([
    prisma.invoice.findMany({
      where: { organizationId: session.user.organizationId },
      orderBy: { issueDate: "desc" },
      take,
      skip,
      include: { customer: { select: { name: true } }, lineItems: true },
    }),
    prisma.invoice.count({ where: { organizationId: session.user.organizationId } }),
  ]);

  return Response.json({ items, total });
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.organizationId) return jsonError("Unauthorized", 401);
  if (!roleHasPermission(session.user.role, "billing:write")) return jsonError("Forbidden", 403);

  const body = await req.json().catch(() => null);
  const parsed = createInvoiceSchema.safeParse(body);
  if (!parsed.success) return jsonZodError(parsed.error);

  const input = { ...parsed.data, tax: parsed.data.tax ?? 0 };
  const customer = await prisma.customer.findFirst({
    where: { id: input.customerId, organizationId: session.user.organizationId },
  });
  if (!customer) return jsonError("Customer not found", 404);

  const { subtotal, total } = computeInvoiceTotals(input);

  const invoice = await prisma.invoice.create({
    data: {
      number: input.number,
      customerId: input.customerId,
      organizationId: session.user.organizationId,
      dueDate: input.dueDate,
      subtotal,
      tax: input.tax,
      total,
      lineItems: {
        create: input.lineItems.map((li) => ({
          description: li.description,
          quantity: li.quantity,
          unitPrice: li.unitPrice,
          amount: Number(li.quantity) * Number(li.unitPrice),
          loadId: li.loadId,
        })),
      },
    },
    include: { lineItems: true, customer: { select: { name: true } } },
  });

  await prisma.auditLog.create({
    data: {
      action: AuditActions.CREATE,
      entityType: "Invoice",
      entityId: invoice.id,
      summary: `Invoice ${invoice.number} created`,
      organizationId: session.user.organizationId,
      actorUserId: session.user.id,
    },
  });

  return Response.json(invoice, { status: 201 });
}
