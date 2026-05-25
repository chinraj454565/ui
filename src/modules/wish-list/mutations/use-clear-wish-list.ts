import { api } from "@/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

export const useClearWishList = ({
  onSuccess,
}: {
  onSuccess?: () => void;
} = {}) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => api.wishList.clearWishlist(),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["wish-lists"],
        type: "all",
      });

      queryClient.invalidateQueries({
        queryKey: ["wish-lists", "count"],
        type: "all",
        refetchType: "all",
      });

      queryClient.invalidateQueries({
        queryKey: ["product-in-wishlist"],
        type: "all",
      });

      toast.success("Wishlist cleared");
      onSuccess?.();
    },
    onError: () => {
      toast.error("Failed to clear wishlist");
    },
  });
};
