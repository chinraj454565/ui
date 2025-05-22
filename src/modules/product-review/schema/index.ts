import { z } from "zod"

export const reviewSchema = z.object({
  rating: z.number().min(1, "Please select a rating").max(5),
  review: z.string().min(50, "Review must be at least 50 characters long"),
  title: z
    .string()
    .max(200, "Title must be less than 200 characters")
    .optional(),
})

export type ReviewFormValues = z.infer<typeof reviewSchema>
