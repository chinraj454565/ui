import { api } from "@/api";
import { useSession } from "@/modules/auth/queries/use-session";
import { useQuery } from "@tanstack/react-query";

export const useIsProductInWishList = (productId?: string) => {
  const { isAuthenticated } = useSession();
  const { data, ...toReturn } = useQuery({
    queryKey: ["product-in-wishlist", productId],
    enabled: isAuthenticated && !!productId, // ✅ Only run query when productId is defined
    queryFn: async () => {
      const res = await api.wishList.isProductInWishlist(productId!);
      return res.data;
    },
  });

  return { data: data?.data?.inWishlist, ...toReturn };
};
