import { api } from '@/api';
import { IApiParams } from '@/api/types';
import { useQuery } from '@tanstack/react-query';

export const useCategories = (params: IApiParams) => {
	const { data, isLoading } = useQuery({
		queryKey: ['categories', params],
		queryFn: () => api.category.all(params),
	});

	return {
		categories: data?.data?.data,
		isLoading,
	};
};
