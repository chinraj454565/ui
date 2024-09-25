import { z } from 'zod';

export const shippingAddressFormSchema = z.object({
	firstName: z.string().min(1, 'First name is required'),
	lastName: z.string().min(1, 'Last name is required'),
	phone: z.string().min(10, 'Valid phone number is required'),
	street: z.string().min(1, 'Street address is required'),
	additionalInfo: z.string().optional(),
	zipCode: z.string().min(5, 'Valid ZIP code is required'),
	city: z.string().min(1, 'City is required'),
	// state: z.string().min(1, 'State is required'),
	isDefault: z.boolean(),
});

export type ShippingAddressFormSchema = z.infer<
	typeof shippingAddressFormSchema
>;
