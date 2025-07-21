import { z } from "zod"

export const shippingAddressFormSchema = z.object({
  firstName: z.string().min(1, "First name is required").max(50),
  lastName: z.string().min(1, "Last name is required").max(50),
  countryCode: z.string().min(1, "Country is required"),
  phone: z.coerce
    .string()
    .min(10, "Valid phone number is required")
    .max(12)
    .regex(/^\d+$/, "Invalid phone number"),
  street: z.string().min(1, "Street address is required").max(100),
  city: z
    .string()
    .min(1, "City is required")
    .max(50)
    .regex(/^[^0-9]*$/, "City name cannot contain numbers"),
  state: z
    .string()
    .min(1, "State is required")
    .max(50)
    .regex(/^[^0-9]*$/, "State name cannot contain numbers"),
  zipCode: z
    .string()
    .min(6, "Zip code must be at least 6 digits long")
    .regex(/^[1-9][0-9]{5}$/, "Invalid zip code"),
  isDefault: z.boolean().optional(),
})

export type ShippingAddressFormSchema = z.infer<
  typeof shippingAddressFormSchema
>
