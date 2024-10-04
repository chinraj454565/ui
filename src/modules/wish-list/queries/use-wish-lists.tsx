import { api } from "@/api"
import { IApiParams } from "@/api/types"
import { useQuery } from "@tanstack/react-query"

export const useWishLists = (params: IApiParams) => {
  return useQuery({
    queryKey: ["wish-lists", params],
    queryFn: async () => api.wishList.products(params),
  })
}
