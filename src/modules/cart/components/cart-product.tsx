import { api } from '@/api';
import { IApiResponse } from '@/api/types';
import { ICart, ILineItem } from '@/modules/types/cart';
import { ActionIcon, Button } from '@mantine/core';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';
import Image from 'next/image';
import Link from 'next/link';
import type { FC } from 'react';
import { IoTrashOutline } from 'react-icons/io5';
import { toast } from 'react-toastify';
import { useCart } from '../queries/use-cart';
import { calculateFinalPrice } from '../utils';

interface CartProductProps {
	product: ILineItem;
}

const CartProduct: FC<CartProductProps> = (props) => {
	const { product } = props;
	const variant = product?.productVariant;

	const cartData = useCart();
	const queryClient = useQueryClient();

	const mutation = useMutation({
		mutationFn: (data: { id: string; quantity: number }) => {
			if (!cartData?.cart?.id) {
				throw new Error('Cart ID is missing');
			}

			return api.cart.updateCartItemQuantityById(
				cartData?.cart?.id,
				data.id,
				data.quantity
			);
		},
		onSuccess: (response) => {
			toast.success('Item quantity updated successfully');
			queryClient.setQueryData(
				['cart'],
				(oldData?: AxiosResponse<IApiResponse<ICart>>) => {
					if (!oldData) return oldData;
					return {
						...oldData,
						data: {
							...oldData.data,
							data: response?.data?.data,
						},
					};
				}
			);
		},
	});

	const deleteMutation = useMutation({
		mutationFn: (id: string) => {
			if (!cartData?.cart?.id) {
				throw new Error('Cart ID is missing');
			}

			return api.cart.deleteCartItem(cartData?.cart?.id, id);
		},
		onSuccess: (response) => {
			toast.success('Item deleted successfully');
			queryClient.setQueryData(
				['cart'],
				(oldData?: AxiosResponse<IApiResponse<ICart>>) => {
					if (!oldData) return oldData;
					return {
						...oldData,
						data: {
							...oldData.data,
							data: response?.data?.data,
						},
					};
				}
			);
		},
	});

	const addItemToWishlistMutation = useMutation({
		mutationFn: (lineId: string) => {
			if (!cartData?.cart?.id) {
				throw new Error('Cart ID is missing');
			}

			return api.cart.addItemToWishlist({
				id: cartData?.cart?.id,
				lineId,
				productId: product?.productVariant?.productId,
			});
		},
		onSuccess: (response) => {
			toast.success('Item added to wishlist successfully');
			queryClient.setQueryData(
				['cart'],
				(oldData?: AxiosResponse<IApiResponse<ICart>>) => {
					if (!oldData) return oldData;
					return {
						...oldData,
						data: response?.data,
					};
				}
			);
		},
	});

	const updateProductQuantity = (productId: string, newQuantity: number) => {
		mutation.mutate({
			id: productId,
			quantity: newQuantity,
		});
	};

	return (
		<div className='grid md:grid-cols-[1fr_300px] w-full grid-cols-1 p-3'>
			<div className='pr-4 space-y-3'>
				<div className='flex gap-2'>
					<div className='md:w-[190px] w-[74px] h-[74px] md:h-[190px]'>
						<Image
							className='w-full h-full object-cover'
							src={variant?.thumbnail ?? ''}
							alt='Product Image'
							width={100}
							height={100}
						/>
					</div>
					<div className='flex flex-col justify-between flex-1'>
						<div>
							<Link href='/product/1' className='text-sm'>
								<strong className='text-xs md:text-sm'>{variant?.title}</strong>
								<h3 className='text-xs md:text-sm font-medium text-gray-700'>
									{product?.description}
								</h3>
							</Link>
							{variant?.weight && (
								<p className='text-gray-400 text-xs'>
									SIZE {variant?.weight ? `${variant.weight} oz` : 'N/A'}
								</p>
							)}
							<p className='text-xs'>Color: Taming Wind</p>

							<p className='mt-3 '>
								<strong>{calculateFinalPrice(variant?.price)}</strong>
							</p>
						</div>
						<div className=' mt-auto hidden lg:flex justify-between items-center'>
							<div className='items-center flex gap-2'>
								<select
									value={product.quantity}
									onChange={(e) => {
										const newQuantity = parseInt(e.target.value, 10);
										updateProductQuantity(product.id, newQuantity);
									}}
									className='text-xs border w-[40px] py-1 px-2 rounded-full'
								>
									{Array.from({ length: 10 }, (_, i) => (
										<option key={i} value={i + 1}>
											{i + 1}
										</option>
									))}
								</select>
								<ActionIcon
									variant='outline'
									onClick={(e) => {
										deleteMutation.mutate(product.id);
									}}
									color='gray'
									size='sm'
									radius='xl'
								>
									<IoTrashOutline className=' w-4 h-4' />
								</ActionIcon>
							</div>
							<Button
								className=''
								onClick={(e) => addItemToWishlistMutation.mutate(product.id)}
								variant='outline'
								color='gray'
								size='compact-xs'
								radius='xl'
							>
								Move to loves
							</Button>
						</div>
					</div>
				</div>
				<div className=' mt-auto flex lg:hidden justify-between items-center'>
					<div className='items-center flex gap-2'>
						<select className='text-xs border w-[40px] py-1 px-2 rounded-full'>
							{Array.from({ length: 10 }, (_, i) => (
								<option key={i} value={i + 1}>
									{i + 1}
								</option>
							))}
						</select>
						<ActionIcon variant='outline' color='gray' size='sm' radius='xl'>
							<IoTrashOutline className=' w-4 h-4' />
						</ActionIcon>
					</div>
					<div className='gap-3 flex'>
						<Button
							className=''
							variant='outline'
							color='gray'
							size='compact-xs'
							radius='xl'
						>
							Move to loves
						</Button>
						<Button
							className=''
							variant='outline'
							color='gray'
							size='compact-xs'
							radius='xl'
						>
							Get it Sooner
						</Button>
					</div>
				</div>
			</div>
			{/* <Radio.Group defaultValue='get-shipped'>
				<div className='p-4 md:flex flex-col hidden gap-2'>
					<Radio
						value='same-day'
						classNames={{
							labelWrapper: 'flex-1',
						}}
						label={
							<>
								<div className='flex w-full justify-between'>
									<button className='flex-col flex group text-left'>
										<p className='text-sm font-semibold group-hover:underline'>
											Same-Day Delivery
										</p>
										<p className='text-xs inline group-hover:underline'>
											Select to see availability for
											<strong>your location</strong>
											<IoChevronDown className='inline ml-1' />
										</p>
										<p className='text-blue-500 text-xs'>Change Location</p>
									</button>
									<IconStandardCart size={24} color='#000000' />
								</div>
							</>
						}
					/>
					<Radio
						value='get-shipped'
						classNames={{
							labelWrapper: 'flex-1',
						}}
						label={
							<>
								<div className='flex w-full justify-between'>
									<button className='flex-col flex group text-left'>
										<p className='text-sm font-semibold group-hover:underline'>
											Get it shipped
										</p>
									</button>
									<IconDelivery size={24} color='#000000' />
								</div>
							</>
						}
					/>
					<Radio
						disabled
						value='online-pickup'
						classNames={{
							labelWrapper: 'flex-1',
						}}
						label={
							<>
								<div className='flex w-full justify-between'>
									<button className='flex-col flex group text-left'>
										<p className='text-sm font-semibold group-hover:underline'>
											Buy Online and Pick Up
										</p>
										<p className='text-xs inline group-hover:underline'>
											<strong className='text-red-500'>Out of Stock</strong> at
											stores near you <IoChevronDown className='inline ml-1' />
										</p>
										<p className='text-blue-500 text-xs'>Change Location</p>
									</button>
									<IconStore size={24} color='#000000' />
								</div>
							</>
						}
					/>
					<Radio
						disabled
						value='auto-replenish'
						classNames={{
							labelWrapper: 'flex-1',
						}}
						label={
							<>
								<div className='flex w-full justify-between'>
									<button className='flex-col flex group text-left'>
										<p className='text-sm font-semibold group-hover:underline'>
											Auto-Replenish
										</p>
										<p className='text-xs inline group-hover:underline'>
											Please enroll from the product page.
										</p>
									</button>
									<IconReplenish size={24} color='#000000' />
								</div>
							</>
						}
					/>
				</div>
			</Radio.Group> */}
		</div>
	);
};

export default CartProduct;
