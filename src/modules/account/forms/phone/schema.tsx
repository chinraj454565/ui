import { z } from "zod"

const phoneRegex = /^[6-9]\d{9}$/

export const phoneFormSchema = z.object({
  phone: z.string().refine(
    (value) => {
      const cleaned = value.replace(/\s|-/g, "")
      const fullNumber = "+91" + cleaned
      return phoneRegex.test(cleaned) && fullNumber.length <= 13
    },
    {
      message: "Invalid Indian phone number",
    }
  ),
})

export type PhoneFormSchema = z.infer<typeof phoneFormSchema>
