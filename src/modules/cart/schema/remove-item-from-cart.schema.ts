import { z } from "zod";

export const removeItemFromCartSchema = z.object({
  itemId: z.string(),
  cartId: z.string().optional(),
});

export type RemoveItemFromCartDto = z.infer<typeof removeItemFromCartSchema>;
