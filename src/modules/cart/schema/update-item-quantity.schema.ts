import { z } from "zod";

export const updateItemQuantitySchema = z.object({
  itemId: z.string(),
  quantity: z.number(),
  cartId: z.string().optional(),
});

export type UpdateItemQuantityDto = z.infer<typeof updateItemQuantitySchema>;
