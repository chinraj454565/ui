import { api } from "@/api";
import { useQuery } from "@tanstack/react-query";
import { IApiParams } from "../../../api/types/index";
import { ReviewOrderBy } from "@/api/clients/ProductReviewClient";

type ProductReviewParams = IApiParams & { orderBy?: ReviewOrderBy };

export const useProductReviews = (
  productId: string,
  params: ProductReviewParams,
) => {
  const { data, isLoading } = useQuery({
    queryKey: ["product-reviews", productId, params],
    queryFn: () => api.productReview.getStoreProductReviews(productId, params),
    enabled: !!productId,
  });

  return {
    reviews: data?.data?.data,
    // The store reviews list endpoint returns its pagination under
    // `metadata` (ApiWrappedPaginatedResponse); fall back to `meta`.
    meta: data?.data?.metadata ?? data?.data?.meta,
    isLoading,
  };
};
