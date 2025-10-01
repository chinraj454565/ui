import { api } from '@/api';
import { useQuery } from '@tanstack/react-query';

export const useAverageRating = (productId: string) => {
	
	const { data, isLoading } = useQuery({
		queryKey: ['averageRating', productId],
		queryFn: () => api.productReview.getAverageRating(productId),
		enabled: !!productId,
	});

	

	return {
		averageRating: data?.data?.data,
		isLoading,
	};
};
