import { z } from "zod"

export const rewardPointFormSchema = z.object({
  rewardPoints: z
    .number()
    .min(1, "Minimum 1 point required")
    .max(10000, "Maximum 10000 points allowed"),
})

export type RewardPointFormData = z.infer<typeof rewardPointFormSchema>
