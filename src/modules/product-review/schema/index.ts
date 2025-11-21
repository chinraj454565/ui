import { z } from "zod";

export const reviewSchema = z.object({
  rating: z.number().min(1, "Please select a rating").max(5),
  review: z.string().optional(),
});

export type ReviewFormValues = z.infer<typeof reviewSchema>;
