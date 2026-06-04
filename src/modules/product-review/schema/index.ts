import { z } from "zod";

export const reviewSchema = z.object({
  title: z.string().max(200, "Title must be 200 characters or fewer").optional(),
  rating: z.number().min(1, "Please select a rating").max(5),
  review: z.string().min(1).max(5000),
  imagePaths: z.array(z.string()).optional(),
});

export type ReviewFormValues = z.infer<typeof reviewSchema>;
