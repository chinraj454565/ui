import { api } from "@/api"
import { ISearchProductsParams } from "@/modules/types/search"
import { useQuery } from "@tanstack/react-query"

export const useSearchProducts = (params: ISearchProductsParams) => {
  return useQuery({
    queryKey: ["search-products", params],
    queryFn: () => api.product.search(params),
  })
}
