import { z } from "zod"

export const rewardPointFormSchema = z.object({
  rewardPoints: z.coerce.number().min(1, "Minimum 1 point required"),
})

export type RewardPointFormData = z.infer<typeof rewardPointFormSchema>
