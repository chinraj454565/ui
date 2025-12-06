import { api } from "@/api"
import { IApiParams } from "@/api/types/index"
import { useQuery } from "@tanstack/react-query"

export const useWishLists = (params: IApiParams) => {
  return useQuery({
    queryKey: [
      "wish-lists",
      {
        params: {
          page: 1,
          limit: 10,
          ...params,
        },
      },
    ],
    queryFn: async () => api.wishList.products(params),
  })
}
