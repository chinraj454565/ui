import { api } from '@/api';
import { useQuery } from '@tanstack/react-query';

export const useCart = () => {
	const { data, isLoading } = useQuery({
		queryKey: ['cart'],
		queryFn: () => api.cart.findByCustomerId(),
	});
	return {
		cart: data?.data?.data,
		isLoading,
	};
};
