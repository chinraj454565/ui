// import { api } from "@/api"
// import { useMutation, useQueryClient } from "@tanstack/react-query"
// import { toast } from "react-toastify"

// export const useRemoveFromWishList = ({
//   onSuccess,
// }: {
//   onSuccess?: () => void
// } = {}) => {
//   const queryClient = useQueryClient()
//   return useMutation({
//     mutationFn: (productId: string) => {
//       return api.wishList.removeFromWishlist(productId)
//     },
//     onSuccess: (res) => {
//       if (res?.data?.data) {
//         const path = res?.data?.path.split("/")
//         const productId = path[path.length - 1]
//         queryClient.invalidateQueries({
//           queryKey: ["product-in-wishlist", productId],
//         })
//         queryClient.invalidateQueries({
//           queryKey: ["wish-lists", "count"],
//           type: "all",
//           refetchType: "all",
//         })
//         queryClient.invalidateQueries({
//           queryKey: ["wish-lists"],
//           type: "all",
//         })
//         toast.success("Product removed from wishlist")
//         onSuccess?.()
//       }
//     },
//   })
// }

import { api } from "@/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

export const useRemoveFromWishList = ({
  onSuccess,
}: {
  onSuccess?: () => void;
} = {}) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (variantId: string) =>
      api.wishList.removeFromWishlist(variantId),
    onSuccess: (_res, variantId) => {
      queryClient.invalidateQueries({
        queryKey: ["product-in-wishlist", variantId],
      });
      queryClient.invalidateQueries({
        queryKey: ["wish-lists", "count"],
        type: "all",
        refetchType: "all",
      });
      queryClient.invalidateQueries({
        queryKey: ["wish-lists"],
        type: "all",
      });
      toast.success("Product removed from wishlist");
      onSuccess?.();
    },
  });
};
