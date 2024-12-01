import { z } from "zod"

export const addressFormSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  countryCode: z.string().min(1),
  phone: z.coerce.string().min(1).regex(/^\d+$/, "Invalid phone number"),
  street: z.string().min(1),
  city: z.string().min(1),
  state: z.string().min(1),
  zipCode: z
    .string()
    .min(6, {
      message: "Zip code must be at least 6 digits long",
    })
    .regex(/^[1-9][0-9]{5}$/, "Invalid zip code"),
  isDefault: z.boolean().optional(),
})

export type AddressFormSchema = z.infer<typeof addressFormSchema>
