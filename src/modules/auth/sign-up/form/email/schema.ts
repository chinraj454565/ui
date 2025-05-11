import { isPossiblePhoneNumber } from "libphonenumber-js"
import { z } from "zod"

export const signUpEmailFormSchema = z.object({
  firstName: z
    .string()
    .min(1, { message: "First name is required" })
    .max(15, { message: "First name must be at most 15 characters" }),

  lastName: z
    .string()
    .min(1, { message: "Last name is required" })
    .max(15, { message: "Last name must be at most 15 characters" }),

  phone: z.string().refine(
    (value) => {
      if (value) {
        const val = "+91" + value
        if (!isPossiblePhoneNumber(val)) {
          return false
        }
      }
      return true
    },
    { message: "Phone number is invalid" }
  ),

  email: z.string().email({ message: "Email is invalid" }),

  password: z
    .string()
    .min(8, { message: "Password must be at least 8 characters" }),
})

export type SignUpEmailFormSchema = z.infer<typeof signUpEmailFormSchema>
