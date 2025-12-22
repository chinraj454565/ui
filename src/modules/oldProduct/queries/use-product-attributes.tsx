import { api } from "@/api";
import { IApiParams } from "@/api/types/index";
import { useQuery } from "@tanstack/react-query";

export const useProductAttributes = (params: IApiParams) => {
  return useQuery({
    queryKey: ["product-attributes", params],
    queryFn: () => api.productAttribute.all(params),
  });
};
