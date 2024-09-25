import { api } from '@/api';
import { useQuery } from '@tanstack/react-query';

export const useCheckReview = (productId: string, customerId: string) => {
	const { data, isLoading } = useQuery({
		queryKey: ['checkReview', productId],
		queryFn: () => api.productReview.hasCustomerReviewedProduct(productId),
		enabled: !!productId && !!customerId,
	});

	return {
		data: data?.data?.data,
		isLoading,
	};
};
