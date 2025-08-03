import { z } from "zod"

export const updateItemQuantitySchema = z.object({
  cartId: z.string(),
  itemId: z.string(),
  quantity: z.number(),
})

export type UpdateItemQuantityDto = z.infer<typeof updateItemQuantitySchema>
