import { z } from "zod"

export const forgotPasswordEmailFormSchema = z.object({
  email: z.string().email("Invalid email address"),
})

export type ForgotPasswordEmailFormSchema = z.infer<
  typeof forgotPasswordEmailFormSchema
>
