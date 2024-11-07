import { z } from "zod";
import { isPossibleNumber } from "libphonenumber-js";

export const phoneFormSchema = z.object({
  phone: z.string().refine(
    (value) => {
      const val = "+91 " + value;
      if (isPossibleNumber(val)) {
        return true;
      }
    },
    {
      message: "Invalid phone number",
    }
  ),
});

export type PhoneFormSchema = z.infer<typeof phoneFormSchema>;
