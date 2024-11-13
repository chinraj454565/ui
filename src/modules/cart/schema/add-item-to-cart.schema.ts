import { z } from "zod"

export const addItemToCartSchema = z.object({
  productId: z.string(),
  variantId: z.string(),
  quantity: z.number(),
})

export type AddItemToCartDto = z.infer<typeof addItemToCartSchema>
