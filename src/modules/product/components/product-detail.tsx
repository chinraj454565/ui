'use client';
import { cn } from '@/libs/cn';
import { ILineItem, IProductVariant } from '@/modules/types/cart';
import {
	ActionIcon,
	Button,
	ColorSwatch,
	Divider,
	NativeSelect,
	Rating,
} from '@mantine/core';
import { useEffect, useState, type FC } from 'react';
import { CiHeart } from 'react-icons/ci';
import { FaCheck } from 'react-icons/fa6';
import { IoChevronDown, IoHeart } from 'react-icons/io5';
import { useCartManager } from '../../cart/queries/use-cart-manager';
import { useProduct } from '../provider/product-provider';
import { useSession } from '@/modules/auth/queries/use-session';
import Amount from './amount';
import { IProduct } from '@/modules/types/product';

interface ProductDetailProps {}

const ProductDetail: FC<ProductDetailProps> = () => {
	const { product } = useProduct();
	const { user } = useSession();
	const [quantity, setQuantity] = useState('1');
	const [selectedVariant, setSelectedVariant] = useState<IProductVariant>(
		product?.variants[0] as unknown as IProductVariant
	);
	const { addItemToCart } = useCartManager();

	useEffect(() => {
		if (!selectedVariant && product?.variants?.length) {
			setSelectedVariant(product?.variants[0] as unknown as IProductVariant);
		}
	}, [selectedVariant, product]);

	console.log('product', product);
	console.log('selectedVariant', selectedVariant);

	const handleAddToBasket = () => {
		addItemToCart(
			user?.id
				? selectedVariant?.id
				: {
						selectedVariant,
						product: product as IProduct,
				  },
			parseInt(quantity)
		);
	};

	return (
		<div className='flex gap-2 px-1 flex-col h-full justify-between'>
			<div className='flex flex-col gap-2'>
				<h1 className='text-2xl font-bold'>{product?.title}</h1>
				<div className='flex items-center gap-2'>
					<Rating value={4.9} fractions={2} readOnly />
					<p className='text-sm text-gray-500'>4.9/5.0</p>
					<p className='text-sm text-gray-500'>(169 ratings)</p>
				</div>
				<p className='text-sm text-gray-500 font-medium'>
					Highly rated by customers for:{' '}
					<strong className='text-primary'>smell, satisfaction, frizz</strong>
				</p>
				<div className='flex gap-2'>
					<p className='text-sm text-gray-500 font-medium'>
						<button className='underline'>Ask Questions</button>
						(343 Questions)
					</p>
					<Divider orientation='vertical' />
					<div className='flex items-center'>
						<IoHeart className='w-5 h-5' />
						<span className='text-sm text-gray-500 font-medium'>53K</span>
					</div>
				</div>
			</div>
			<div className='flex max-w-md flex-col gap-2'>
				<Amount variant={selectedVariant} />
			</div>

			<div>
				<p className='text-sm text-gray-500 font-medium'>Shades</p>
				<div className='flex gap-2 mt-2'>
					{product?.variants.map((variant) => (
						<div key={variant.id} className='relative'>
							<ColorSwatch
								onClick={() =>
									setSelectedVariant(variant as unknown as IProductVariant)
								}
								color={variant.title as string}
								className={cn('cursor-pointer', {
									'ring-4 ring-primary/50': selectedVariant?.id === variant?.id,
								})}
							/>
							<div
								className={cn(
									'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2  opacity-0',
									{
										'opacity-100': selectedVariant?.id === variant.id,
									}
								)}
							>
								<FaCheck className='w-4 h-4 text-gray-200' />
							</div>
						</div>
					))}
				</div>
			</div>

			<div className='md:flex items-center justify-between hidden'>
				<div className='flex flex-1 max-w-md'>
					<NativeSelect
						classNames={{
							wrapper: 'h-full',
							input:
								'h-full bg-[#AE235B] hover:bg-[#77183E] rounded-none rounded-l-full w-[60px] pl-[15px] text-white',
						}}
						rightSection={<IoChevronDown className='w-5 text-white h-5' />}
						variant='unstyled'
						value={quantity}
						onChange={(event) => setQuantity(event.currentTarget.value)}
						data={['1', '2', '3', '4', '5', '6', '7', '8', '9', '10']}
					/>
					<Divider orientation='vertical' />
					<Button
						variant='filled'
						radius={0}
						size='lg'
						classNames={{
							inner: 'justify-start',
						}}
						// loading={addToCartMutation.isLoading}
						onClick={handleAddToBasket}
						className='w-full rounded-r-full text-left  uppercase tracking-wide font-normal text-sm'
						color='primary'
					>
						Add to Basket
					</Button>
				</div>
				<ActionIcon variant='subtle' size='lg' color='primary'>
					<CiHeart className='w-7 h-7' />
				</ActionIcon>
			</div>

			<div className='bottom-[64px] md:hidden shadow-[0_0px_20px_0px_rgba(0,0,0,0.5)] bg-white z-[10] py-2 fixed left-0 w-full px-10'>
				<div className='flex'>
					<NativeSelect
						classNames={{
							wrapper: 'h-full',
							input:
								'h-full bg-[#AE235B] hover:bg-[#77183E] rounded-none rounded-l-full w-[60px] pl-[15px] text-white',
						}}
						rightSection={<IoChevronDown className='w-5 text-white h-5' />}
						variant='unstyled'
						value={quantity}
						onChange={(event) => setQuantity(event.currentTarget.value)}
						data={['1', '2', '3', '4', '5', '6', '7', '8', '9', '10']}
					/>
					<Divider orientation='vertical' />
					<Button
						variant='filled'
						radius={0}
						size='md'
						classNames={{
							inner: 'justify-start',
						}}
						onClick={handleAddToBasket}
						className='w-full rounded-r-full text-left  uppercase tracking-wide font-normal text-sm'
						color='primary'
					>
						Add to Basket
					</Button>
				</div>
			</div>
		</div>
	);
};

export default ProductDetail;
