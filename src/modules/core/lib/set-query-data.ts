import { IApiResponse } from "@/api/types/index";
import { QueryClient, QueryKey } from "@tanstack/react-query";
import { AxiosResponse } from "axios";

export const setQueryDataOnUpdate = <T = any>(
  queryClient: QueryClient,
  key: QueryKey,
  newData: T & { id: string },
) => {
  queryClient.setQueryData(key, (data?: any) => {
    if (!data) return data;
    return {
      ...data,
      data: {
        ...data.data,
        data:
          data.data.data?.map((c: any) =>
            c.id === newData?.id ? newData : c,
          ) || [],
      },
    };
  });
};

export const setQueryDataOnCreate = <T = any>(
  queryClient: QueryClient,
  key: QueryKey,
  newData: T,
) => {
  queryClient.setQueryData(
    key,
    (oldData?: AxiosResponse<IApiResponse<T[]>>) => {
      if (!oldData) return oldData;
      return {
        ...oldData,
        data: {
          ...oldData?.data,
          data: [newData, ...(oldData?.data?.data || [])],
        },
      };
    },
  );
};

export const setQueryDataOnDelete = <T extends { id: string } = any>(
  queryClient: QueryClient,
  key: QueryKey,
  id: string,
) => {
  queryClient.setQueryData(key, (oldData: any) => {
    if (!oldData) return oldData;

    return {
      ...oldData,
      data: {
        ...oldData?.data,
        data: oldData?.data?.data?.filter((c: any) => c.id !== id),
      },
    };
  });
};
