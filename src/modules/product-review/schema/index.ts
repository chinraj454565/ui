import { z } from "zod";

export const reviewSchema = z.object({
  title: z.string().optional(),
  rating: z.number().min(1, "Please select a rating").max(5),
  review: z.string().optional(),
  imagePaths: z.array(z.string()).optional(),
});

export type ReviewFormValues = z.infer<typeof reviewSchema>;
