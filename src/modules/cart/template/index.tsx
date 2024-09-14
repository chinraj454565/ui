'use client';
import { useAuthModalStore } from '@/modules/auth/store';
import { Button } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { type FC } from 'react';
import { PiInfoLight, PiPackageThin } from 'react-icons/pi';

import { useSession } from '@/modules/auth/queries/use-session';
import { useQueryClient } from '@tanstack/react-query';
import { Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import AddAGiftMessage from '../components/add-a-gift-message';
import BeautyInsiderBenefits from '../components/beauty-insider-benefits';
import CostSummary from '../components/cost-summary';
import RelatedProductCard from '../components/related-product-card';
import StandardCart from '../components/standard-cart';
import FreeReturnsModal from '../models/free-returns-modal';
import { useCart } from '../queries/use-cart';

interface CartTemplateProps {}

const CartTemplate: FC<CartTemplateProps> = () => {
	const { setCurrentView } = useAuthModalStore();
	const [
		freeReturnsModalOpened,
		{ close: closeFreeReturnsModal, open: openFreeReturnsModal },
	] = useDisclosure(false);

	// const { user, isAuthenticated, isLoading } = useSession();
	// const queryClient = useQueryClient();
	// const data = useCart(user?.id);
	// const cart = data.cart;
	const cart = {};

	// const mutation = useMutation({
	// 	mutationFn: () => api.cart.create({}),
	// 	onSuccess: (response) => {
	// 		setQueryDataOnCreate(
	// 			queryClient,
	// 			['cart'],
	// 			response?.data?.data as ICart
	// 		);
	// 		queryClient.invalidateQueries(['cart']);
	// 		console.log('Cart created successfully:', response);
	// 	},
	// 	onError: (err) => {
	// 		console.error('Error creating cart:', err);
	// 	},
	// });

	// useEffect(() => {
	// 	mutation.mutate();
	// }, []);

	return (
		<>
			<FreeReturnsModal
				opened={freeReturnsModalOpened}
				onClose={closeFreeReturnsModal}
			/>
			<div className='grid xl:grid-cols-[1fr_400px] gap-10'>
				<div className='flex flex-col  gap-6 mb-5'>
					<h1 className='md:text-2xl text-xl font-bold'>
						Shipping and Delivery Basket ({cart?.lineItems?.length})
					</h1>
					<div className='flex flex-col gap-2'>
						<div className='bg-secondary flex items-center justify-between py-3 px-4'>
							<p className='text-sm'>
								Beauty Insiders enjoy <strong>FREE Standard Shipping</strong> on
								all orders.
							</p>
							<Button
								color='primary'
								onClick={() => setCurrentView('sign-in-email')}
								radius='xl'
								size='sm'
							>
								Sign In
							</Button>
						</div>
						<div className='bg-secondary flex items-center gap-2 py-3 px-4'>
							<PiPackageThin className='w-6 h-6' />
							<p className='text-sm'>Free returns on all purchases*</p>
							<button onClick={openFreeReturnsModal}>
								<PiInfoLight className='w-6 h-6' />
							</button>
						</div>
					</div>
					<StandardCart />
					<AddAGiftMessage />
				</div>
				<div className='xl:flex flex-col hidden  gap-6 mb-5'>
					<CostSummary />
					<BeautyInsiderBenefits />
				</div>
			</div>

			<div className=''>
				<h2 className='md:text-xl text-base font-bold'>Add These Under ₹15</h2>
				<div className='mt-2'>
					<Swiper
						modules={[Navigation]}
						navigation
						slidesPerView={'auto'}
						spaceBetween={10}
					>
						{Array.from({ length: 10 }).map((_, index) => (
							<SwiperSlide
								className='md:w-[408px] w-[287px] py-3 px-3'
								key={index}
							>
								<RelatedProductCard />
							</SwiperSlide>
						))}
					</Swiper>
				</div>
				<div className='mt-3'>
					<h2 className='md:text-xl text-base  font-bold'>
						Recommended For You
					</h2>
					<div className='mt-2'>
						<Swiper
							modules={[Navigation]}
							navigation
							slidesPerView={'auto'}
							spaceBetween={10}
						>
							{Array.from({ length: 10 }).map((_, index) => (
								<SwiperSlide
									className='md:w-[408px] w-[287px] py-3 px-3'
									key={index}
								>
									<RelatedProductCard />
								</SwiperSlide>
							))}
						</Swiper>
					</div>
				</div>
			</div>
			<div className='xl:hidden flex-col flex  gap-6 mb-5'>
				<CostSummary />
				<BeautyInsiderBenefits />
			</div>
		</>
	);
};

export default CartTemplate;
