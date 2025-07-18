import { z } from "zod"

export const removeItemFromCartSchema = z.object({
  cartId: z.string(),
  itemId: z.string(),
})

export type RemoveItemFromCartDto = z.infer<typeof removeItemFromCartSchema>
