import { api } from "@/api"
import { useQuery } from "@tanstack/react-query"

export const useIsProductInWishList = (productId?: string) => {
  const { data, ...toReturn } = useQuery({
    queryKey: ["product-in-wishlist", productId],
    enabled: !!productId, // ✅ Only run query when productId is defined
    queryFn: async () => {
      const res = await api.wishList.isProductInWishlist(productId!)
      return res.data
    },
  })

  return { data: data?.data?.inWishlist, ...toReturn }
}
