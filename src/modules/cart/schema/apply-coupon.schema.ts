import { z } from "zod"

export const applyCouponSchema = z.object({
  cartId: z.string(),
  code: z.string().min(1, "Coupon code is required"),
})

export type ApplyCouponDto = z.infer<typeof applyCouponSchema>
