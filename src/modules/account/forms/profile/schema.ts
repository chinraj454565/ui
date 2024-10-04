import { z } from "zod"

export const profileFormSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  middleName: z.string().optional(),
})

export type ProfileFormSchema = z.infer<typeof profileFormSchema>
