'use client';
import { Divider } from '@mantine/core';
import { useEffect, type FC } from 'react';
import CompareProduct from '../components/compare-product';
import ProductDescription from '../components/product-description';
import ProductDetail from '../components/product-detail';
import ProductImages from '../components/product-images';
import ProductProvider from '../provider/product-provider';
import AboutBrand from '../sections/about-brand';
import Questions from '../sections/questions';
import Reallife from '../sections/reallife';
import RelatedContent from '../sections/related-content';
import Reviews from '../sections/reviews';
import SimilarProducts from '../sections/similar-products';
import { useProduct } from '../queries/use-product';
import { useProduct as useProductContext } from '../provider/product-provider';
import { IProductVariant } from '@/modules/types/product';
interface ProductTemplateProps {
	handler: string;
}

const ProductTemplate: FC<ProductTemplateProps> = ({ handler }) => {
	const { product } = useProduct(handler);
	const { currentVariant, setCurrentVariant } = useProductContext();

	useEffect(() => {
		if (product && !currentVariant) {
			setCurrentVariant(product.variants[0] as unknown as IProductVariant);
		}
	}, [product, currentVariant]);

	return (
		<ProductProvider product={product} variant={currentVariant}>
			<div className='grid lg:grid-cols-2 container px-0 md:px-4 gap-4 grid-cols-1'>
				<ProductImages />
				<ProductDetail />
			</div>
			<div className='container'>
				<ProductDescription />
				<CompareProduct />
				<SimilarProducts />
				<Divider className='my-4' />
				<Questions />
				<Divider className='my-4' />
				<Reviews handler={handler} />
				<Divider className='my-4 mb-8' />
				<Reallife />
				<Divider className='mt-10' />
				<AboutBrand />
				<RelatedContent />
			</div>
		</ProductProvider>
	);
};

export default ProductTemplate;
