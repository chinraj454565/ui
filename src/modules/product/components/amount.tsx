import { IProductVariant } from '@/modules/types/product';
import type { FC } from 'react';

interface AmountProps {
	variant: IProductVariant | null | undefined;
}

const Amount: FC<AmountProps> = ({ variant }) => {
	if (!variant || !variant.price) {
		return <div>Price not available</div>;
	}
	console.log('variant price', variant.price);

	const price = variant.price.d[0] ?? 0;
	const originalPrice = variant.price.d[0] ?? 0;
	const salePrice = variant.price.d[0] ?? null;

	// const displayPrice = salePrice ?? price;
	// const discount = salePrice
	// 	? Math.round(((originalPrice - salePrice) / originalPrice) * 100)
	// 	: 0;

	const displayPrice = price;
	const discount = 0;

	return (
		<div className='flex gap-2'>
			<p className='text-2xl font-semibold'>
				₹ {(displayPrice ?? 0).toFixed(2)}
			</p>
			{salePrice && salePrice < originalPrice && (
				<>
					<p className='line-through text-gray-400 font-semibold'>
						₹ {originalPrice.toFixed(2)}
					</p>
					<p className='text-green-500 font-semibold'>({discount}% off)</p>
				</>
			)}
		</div>
	);
};

export default Amount;
