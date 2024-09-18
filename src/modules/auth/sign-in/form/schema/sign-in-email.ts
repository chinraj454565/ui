import { z } from 'zod';

export const signinEmailFormSchema = z.object({
	email: z.string().email(),
	password: z.string().min(8),
});

export type SigninEmailFormSchema = z.infer<typeof signinEmailFormSchema>;
