import { api } from '@/api';
import { IApiParams } from '@/api/types';
import { useQuery } from '@tanstack/react-query';

export const useParentCategory = (params: IApiParams) => {
	const { data, isLoading } = useQuery({
		queryKey: ['parentcategories', params],
		queryFn: () => api.category.getParentCategories(params),
	});

	console.log("useParentCategory data: ", data);


	return { data: data?.data?.data, isLoading };
};
