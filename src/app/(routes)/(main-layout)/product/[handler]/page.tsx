import ProductTemplate from '@/modules/product/templates';
import type { FC } from 'react';

interface ProductPageProps {
	params: {
		handler: string;
	};
}

const ProductPage: FC<ProductPageProps> = async ({ params }) => {
	const { handler } = params;

	return (
		<div className=' mb-10'>
			<ProductTemplate handler={handler} />
		</div>
	);
};

export default ProductPage;
