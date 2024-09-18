import { IPrice } from '@/modules/types/cart';

export function calculateFinalPrice(price: IPrice | undefined): string {
	console.log('price', price);
	if (!price?.d[0]) return '0';

	return new Intl.NumberFormat('en-IN', {
		style: 'currency',
		currency: 'INR',
		minimumFractionDigits: 2,
		maximumFractionDigits: 2,
	}).format(price.d[0]);
}
