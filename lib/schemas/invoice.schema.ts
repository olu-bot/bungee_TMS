import { z } from "zod";
import { invoiceStatusZod } from "@/lib/tms-enums";

export const invoiceStatusSchema = invoiceStatusZod;

export const createInvoiceSchema = z.object({
  number: z.string().min(3).max(40),
  customerId: z.string().cuid(),
  dueDate: z.coerce.date(),
  tax: z.coerce.number().nonnegative().default(0),
  lineItems: z
    .array(
      z.object({
        description: z.string().min(1).max(500),
        quantity: z.coerce.number().positive(),
        unitPrice: z.coerce.number().nonnegative(),
        loadId: z.string().cuid().optional(),
      }),
    )
    .min(1),
});

export type CreateInvoiceInput = z.infer<typeof createInvoiceSchema>;

export function computeInvoiceTotals(input: CreateInvoiceInput) {
  const subtotal = input.lineItems.reduce((sum, li) => sum + Number(li.quantity) * Number(li.unitPrice), 0);
  const total = subtotal + input.tax;
  return { subtotal, total };
}
