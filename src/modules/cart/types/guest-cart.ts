import { ILineItem, IProductVariant } from '@/modules/types/cart';

export interface IGuestCartItem {
	id?: string;
	quantity: number;
	productVariant?: {
		id: string;
		title: string;
		price: number;
		thumbnail?: string;
		productId: string;
	};
}

export interface IGuestCart {
	id?: string;
	lineItems: IGuestCartItem[];
	total?: number;
	subtotal?: number;
	total_items?: number;
}

export interface IGuestProductVariant extends IProductVariant {
	quantity?: number;
}
