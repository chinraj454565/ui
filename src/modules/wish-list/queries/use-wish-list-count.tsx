import { api } from "@/api"
import { useQuery } from "@tanstack/react-query"

export const useWishListsCount = () => {
  return useQuery({
    queryKey: ["wish-lists", "count"],
    queryFn: async () => api.wishList.count(),
  })
}
