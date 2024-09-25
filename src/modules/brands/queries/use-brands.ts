import { api } from '@/api';
import { IApiParams } from '@/api/types';
import { useQuery } from '@tanstack/react-query';

export const useBrands = (params: IApiParams) => {
	const { data, isLoading } = useQuery({
		queryKey: ['brands', params],
		queryFn: () => api.brand.all(params),
	});

	return { data: data?.data?.data, isLoading };
};
