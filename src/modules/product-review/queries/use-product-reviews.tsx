import { api } from "@/api";
import { useQuery } from "@tanstack/react-query";
import { IApiParams } from "../../../api/types/index";

export const useProductReviews = (productId: string, params: IApiParams) => {
  const { data, isLoading } = useQuery({
    queryKey: ["product-reviews", productId, params],
    queryFn: () =>
      api.productReview.getStoreProductReviews(productId, {
        ...params,
        orderBy: "newest",
      }),
    enabled: !!productId,
  });

  return {
    reviews: data?.data?.data,
    meta: data?.data?.meta,
    isLoading,
  };
};
