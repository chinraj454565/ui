import { api } from '@/api';
import { useSession } from '@/modules/auth/queries/use-session';
import { useQuery } from '@tanstack/react-query';

export const useCart = () => {
	const { user } = useSession();

	const { data, isLoading } = useQuery({
		queryKey: ['cart'],
		queryFn: () => api.cart.findByCustomerId(),
		enabled: !!user,
	});
	return {
		cart: data?.data?.data,
		isLoading,
	};
};
	
