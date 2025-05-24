import CartTemplate from '@/modules/cart/template';
import type { FC } from 'react';
import { Metadata } from "next"
// export const metadata: Metadata = {
//   title: "Cart",
// }

interface CartPageProps {}

const CartPage: FC<CartPageProps> = () => {
	return (
		<>
			<div className='container'>
				<CartTemplate />
			</div>
		</>
	);
};

export default CartPage;
