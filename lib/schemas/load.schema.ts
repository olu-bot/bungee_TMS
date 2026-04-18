import { z } from "zod";
import { loadStatusZod } from "@/lib/tms-enums";

export const loadStatusSchema = loadStatusZod;

const loadFieldsSchema = z.object({
  referenceNo: z.string().min(3).max(32),
  pickupCity: z.string().min(1).max(120),
  deliveryCity: z.string().min(1).max(120),
  pickupDate: z.coerce.date(),
  deliveryDate: z.coerce.date(),
  amount: z.coerce.number().nonnegative(),
  customerId: z.string().cuid(),
  notes: z.string().max(2000).optional(),
});

export const createLoadSchema = loadFieldsSchema.refine((data) => data.deliveryDate >= data.pickupDate, {
  message: "deliveryDate must be on or after pickupDate",
  path: ["deliveryDate"],
});

export const updateLoadSchema = loadFieldsSchema
  .partial()
  .extend({
    status: loadStatusSchema.optional(),
    driverId: z.string().cuid().nullable().optional(),
    assetId: z.string().cuid().nullable().optional(),
  })
  .refine(
    (data) => {
      if (data.pickupDate && data.deliveryDate) {
        return data.deliveryDate >= data.pickupDate;
      }
      return true;
    },
    { message: "deliveryDate must be on or after pickupDate", path: ["deliveryDate"] },
  );

export type CreateLoadInput = z.infer<typeof createLoadSchema>;
export type UpdateLoadInput = z.infer<typeof updateLoadSchema>;
