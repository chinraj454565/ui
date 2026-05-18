import { api } from "@/api";
import { useQuery } from "@tanstack/react-query";

export const useAverageRating = (productId: string) => {
  const { data, isLoading } = useQuery({
    queryKey: ["averageRating", productId],
    queryFn: () => api.productReview.getStoreProductReviewAggregate(productId),

    enabled: !!productId,
  });

  return {
    averageRating: data?.data?.data,
    isLoading,
  };
};
