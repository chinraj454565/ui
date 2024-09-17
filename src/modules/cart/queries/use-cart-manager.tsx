import { api } from '@/api';
import { IApiError, IApiResponse } from '@/api/types';
import { useSession } from '@/modules/auth/queries/use-session';
import { ICart, ILineItem } from '@/modules/types/cart';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import {
	IGuestCart,
	IGuestCartItem,
	IGuestProductVariant,
} from '../types/guest-cart';

const LOCAL_STORAGE_CART_KEY = 'guestCart';

export const useCartManager = () => {
	const { user: customer } = useSession();
	const queryClient = useQueryClient();
	const [isInitialized, setIsInitialized] = useState(false);
	const queryKey = customer ? ['cart', customer?.id] : ['cart'];
	const [cart, setCart] = useState<ICart | IGuestCart | undefined | null>(null);

	const { data: cartResponse, isLoading: isCartLoading } = useQuery({
		queryKey: queryKey,
		queryFn: () => {
			console.log('customerrrrrrrrrrrr', customer);
			return customer ? api.cart.findByCustomerId() : getGuestCart();
		},
	});
	// const cart = (customer ? cartResponse?.data?.data : cartResponse) as ICart;

	useEffect(() => {
		if (customer?.id || cartResponse) {
			setCart(
				(customer?.id ? cartResponse?.data?.data : cartResponse) as ICart
			);
		}
	}, [customer, cartResponse]);

	const createCartMutation = useMutation({
		mutationFn: () => api.cart.create({}),
		onSuccess: (response) => {
			queryClient.setQueryData(
				queryKey,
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
			return api.cart.deleteCartItem(cart?.id as string, id);
		},
		onSuccess: (response) => {
			toast.success('Item deleted successfully');
			queryClient.setQueryData(
				queryKey,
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

	const updateCartItemQuantityMutation = useMutation({
		mutationFn: (data: { lineId: string; quantity: number }) => {
			return api.cart.updateCartItemQuantityById(
				cart?.id as string,
				data.lineId,
				data.quantity
			);
		},
		onSuccess: (response) => {
			toast.success('Item quantity updated successfully');
			queryClient.setQueryData(queryKey, () => {
				const d = {
					data: {
						data: response?.data?.data,
					},
				};
				console.log('dafter uuuuuuuuuuuuuuuuuuuu', d);
				return d;
			});
		},
	});

	const addItemToCartMutation = useMutation({
		mutationFn: (data: { variantId: string; quantity: number }) =>
			api.cart.addLineItem(cart?.id as string, data),
		onSuccess: (response) => {
			toast.success('Item added to cart successfully');
			queryClient.setQueryData(
				queryKey,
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
		onError: (error: IApiError) => {
			console.log('error', error);
			toast.error(
				error?.response?.data?.message || 'Failed to add item to basket'
			);
		},
	});

	const getGuestCart = (): IGuestCart => {
		const storedCart = localStorage.getItem(LOCAL_STORAGE_CART_KEY);
		return storedCart
			? JSON.parse(storedCart)
			: { lineItems: [], totalItems: 0 };
	};

	const saveGuestCart = (cart: IGuestCart) => {
		localStorage.setItem(LOCAL_STORAGE_CART_KEY, JSON.stringify(cart));
		queryClient.setQueryData(queryKey, () => {
			return cart;
		});
	};

	const updateCartItemQuantity = async (lineId: string, quantity: number) => {
		if (customer) {
			await updateCartItemQuantityMutation.mutateAsync({ lineId, quantity });
		} else {
			const guestCart = getGuestCart();
			const item = guestCart.lineItems.find((item) => item?.id === lineId);
			if (item) {
				item.quantity = quantity;
				guestCart.total_items = guestCart.lineItems.reduce(
					(total, item) => total + item.quantity,
					0
				);
				saveGuestCart(guestCart);
			}
			toast.success('Item quantity updated successfully');
		}
	};

	const removeCartItem = async (itemId: string) => {
		if (customer) {
			await deleteMutation.mutateAsync(itemId);
		} else {
			const guestCart = getGuestCart();
			guestCart.lineItems = guestCart.lineItems.filter(
				(item) => item?.id !== itemId
			);
			guestCart.total_items = guestCart.lineItems.reduce(
				(total, item) => total + item.quantity,
				0
			);
			saveGuestCart(guestCart);
			toast.success('Item removed from cart successfully');
		}
	};

	const addItemToCart = async (
		variant: IGuestProductVariant | string,
		quantity: number
	) => {
		console.log('userrr', customer);
		console.log('variant', variant);
		const variantId = typeof variant === 'string' ? variant : variant.id;
		if (customer) {
			await addItemToCartMutation.mutateAsync({
				variantId,
				quantity,
			});
		} else {
			const guestCart = getGuestCart();
			console.log('guestCart', guestCart);
			console.log('variantId', variantId);
			const existingItem = guestCart?.lineItems?.find(
				(item) => item?.id === variantId
			);

			if (existingItem && existingItem.quantity + quantity <= 10) {
				existingItem.quantity += quantity;
			} else if (!existingItem) {
				if (typeof variant !== 'string') {
					variant.quantity = quantity;
				}
				guestCart?.lineItems?.push(variant as unknown as IGuestCartItem);
			}
			guestCart.total_items = guestCart.lineItems.reduce(
				(total, item) => total + item.quantity,
				0
			);
			toast.success('Item added to cart successfully');
			saveGuestCart(guestCart);
		}
	};

	useEffect(() => {
		const syncGuestCartWithUserCart = async () => {
			console.log('logs 99999 cart', cart, 'customer', customer);
			if (customer?.id && cart?.id) {
				const guestCart = getGuestCart();
				for (const item of guestCart.lineItems) {
					console.log('logs 9999 item adding to cart from localstorage', item);
					await addItemToCartMutation.mutateAsync({
						variantId: item.id as string,
						quantity: item.quantity,
					});
				}
				localStorage.removeItem(LOCAL_STORAGE_CART_KEY);
			}
		};
		// if (customer && isInitialized) {
		syncGuestCartWithUserCart();
		// }
	}, [customer, cart, isInitialized]);

	useEffect(() => {
		console.log('is loading', isCartLoading);
		console.log('cartResponse', cartResponse);
		const initializeCart = async () => {
			if (customer && !isCartLoading && !cartResponse?.data?.data) {
				await createCartMutation.mutateAsync();
			}
		};

		initializeCart();
	}, [customer, isCartLoading, cartResponse]);

	return {
		cart,
		addItemToCart,
		updateCartItemQuantity,
		removeCartItem,
		isLoading:
			!isInitialized ||
			createCartMutation.isLoading ||
			addItemToCartMutation.isLoading,
	};
};
