import { z } from "zod"

export const updateRewardPointsSchema = z.object({
  cartId: z.string(),
  points: z.number(),
})

export type UpdateRewardPointsDto = z.infer<typeof updateRewardPointsSchema>
