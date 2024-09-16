import { IApiResponse } from '@/api/types';
import { QueryClient, QueryKey } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';

export const setQueryDataOnUpdate = <T = any>(
	queryClient: QueryClient,
	key: QueryKey,
	newData: T & { id: string }
) => {
	queryClient.setQueryData(
		key,
		(data: AxiosResponse<IApiResponse<T & { id: string }[]>>) => {
			console.log(
				'dataaa updateeeeee',
				data?.data?.data?.lineItems[0].quantity
			);
			return {
				...data,
				data: {
					...data?.data,
					data: data?.data?.data?.map((c) =>
						c.id === newData?.id ? newData : c
					),
				},
			};
		}
	);
};

export const setQueryDataOnCreate = <T = any>(
	queryClient: QueryClient,
	key: QueryKey,
	newData: T
) => {
	console.log(key);
	console.log(newData);

	queryClient.setQueryData(key, (oldData: AxiosResponse<IApiResponse<T[]>>) => {
		console.log(oldData);
		return {
			...oldData,
			data: {
				...oldData?.data,
				data: [newData, ...(oldData?.data?.data || [])],
			},
		};
	});
};

export const setQueryDataOnDelete = <T extends { id: string } = any>(
	queryClient: QueryClient,
	key: QueryKey,
	id: string
) => {
	queryClient.setQueryData(key, (oldData: AxiosResponse<IApiResponse<T[]>>) => {
		return {
			...oldData,
			data: {
				...oldData?.data,
				data: oldData?.data?.data?.filter((c) => c.id !== id),
			},
		};
	});
};
