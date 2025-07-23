import { z } from "zod"

export const profileFormSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().optional(),

  email: z.string().email(),
  phone: z.string().optional(),
})

export type ProfileFormSchema = z.infer<typeof profileFormSchema>
