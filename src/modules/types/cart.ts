import { IProductVariant } from './product';

export interface ICart {
	id: string;
	email?: string | null;
	billingAddressId?: string | null;
	shippingAddressId?: string | null;
	customerId: string;
	paymentId?: string | null;
	type: string;
	completedAt?: Date | null;
	createdAt: Date;
	updatedAt: Date;
	deletedAt?: Date | null;
	metadata?: Record<string, any> | null;
	idempotencyKey?: string | null;
	context?: any | null;
	paymentAuthorizedAt?: Date | null;
	billingAddress?: IAddress | null;
	shippingAddress?: IAddress | null;
	lineItems: ILineItem[];
	customer: ICustomer;
	cartDiscounts: IDiscount[];
	payment?: IPayment | null;
	shippingMethods: IShippingMethod[];
	shipping_total: number;
	discount_total: number;
	raw_discount_total: number;
	item_tax_total: number;
	shipping_tax_total: number;
	tax_total: number;
	refunded_total: number;
	total: number;
	subtotal: number;
	total_items: number;
	refundable_amount: number;
}

export interface ILineItem {
	id: string;
	title?: string | null;
	cartId: string;
	orderId?: string | null;
	description?: string | null;
	thumbnail?: string | null;
	allowDiscounts: boolean;
	hasShipping?: boolean | null;
	unitPrice?: number | null;
	variantId: string;
	quantity: number;
	fulfilledQuantity?: number | null;
	returnedQuantity?: number | null;
	shippedQuantity?: number | null;
	createdAt?: Date;
	updatedAt?: Date;
	metadata?: Record<string, any>;
	claimOrderId?: string | null;
	isReturn: boolean;
	originalItemId?: string | null;
	productVariant: IProductVariant;
}

export interface IPrice {
	s: number; // Standard price
	e: number; // Extended price
	d: number[]; // Discounts
}

export interface ICustomer {
	id: string;
	firstName: string;
	middleName?: string | null;
	lastName: string;
	email: string;
	phone?: string | null;
	provider?: string | null;
	providerId?: string | null;
	password: string;
	avatarUrl?: string | null;
	addresses?: IAddress[];
	metadata?: Record<string, any> | null;
	createdAt: Date;
	updatedAt: Date;
	bannedAt?: Date | null;
	bannedById?: string | null;
	bannedReason?: string | null;
	verifiedAt?: Date | null;
}

export interface IAddress {
	id: string;
	customerId?: string;
	company?: string | null;
	firstName?: string | null;
	lastName?: string | null;
	address1?: string | null;
	address2?: string | null;
	city?: string | null;
	isDefault?: boolean | null;
	province?: string | null;
	postalCode?: string | null;
	phone?: string | null;
	metadata?: Record<string, any> | null;
}

export interface IDiscount {
	id: string;
	code: string;
	amount: number;
	type: 'percentage' | 'fixed_amount';
	description?: string | null;
	metadata?: Record<string, any> | null;
}

export interface IPayment {
	id: string;
	amount: number;
	currency: string;
	paymentMethod: string;
	status: 'pending' | 'completed' | 'failed';
	metadata?: Record<string, any> | null;
}

export interface IShippingMethod {
	id: string;
	name: string;
	price: number;
	estimatedDeliveryTime?: string | null;
	metadata?: Record<string, any> | null;
}

export interface ICreateAddress {
	company?: string | null;
	firstName?: string | null;
	lastName?: string | null;
	address1?: string | null;
	address2?: string | null;
	city?: string | null;
	isDefault?: boolean | null;
	country?: string | null;
	province?: string | null;
	postalCode?: string | null;
	phone?: string | null;
	metadata?: Record<string, any> | null;
}
