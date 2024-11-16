import { z } from "zod"

export const applyRewardPointsSchema = z.object({
  cartId: z.string(),
  points: z.number(),
})

export type ApplyRewardPointsDto = z.infer<typeof applyRewardPointsSchema>
