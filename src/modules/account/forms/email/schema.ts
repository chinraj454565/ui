import { z } from "zod"

export const emailFormSchema = z.object({
  email: z.string().email(),
})

export type EmailFormSchema = z.infer<typeof emailFormSchema>
