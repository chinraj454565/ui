'use client';
import { Card } from '@mantine/core';
import type { FC } from 'react';
import CartSummary from '../components/cart-summary';
import Delivery from '../sections/delivery';
import PaymentMethod from '../sections/payment-method';
import ShippingDetail from '../sections/shipping-detail';
import { useCartManager } from '@/modules/cart/queries/use-cart-manager';

interface CheckoutTemplateProps {}

const CheckoutTemplate: FC<CheckoutTemplateProps> = () => {
	const { cart } = useCartManager();

	if (!cart) {
		return <div>Loading...</div>;
	}

	return (
		<div className='max-w-6xl mx-auto lg:px-4  '>
			<div className='flex lg:flex-row flex-col lg:px-6'>
				<div className='flex-1 p-6 space-y-6 divide-y-2 divide-black'>
					<h1 className='text-3xl font-serif'>Checkout</h1>
					<ShippingDetail cart={cart} />
					<PaymentMethod />
					<Delivery />
				</div>
				<div className='lg:w-[295px] mb-36 lg:mb-0 w-full lg:p-6 lg:px-6'>
					<Card withBorder>
						<CartSummary />
					</Card>
				</div>
			</div>
		</div>
	);
};

export default CheckoutTemplate;
