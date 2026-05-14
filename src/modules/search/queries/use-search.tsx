import { api } from "@/api"
import { ISearchProductsParams } from "@/modules/types/search"
import { useInfiniteQuery } from "@tanstack/react-query"

export const useSearchProducts = (params: ISearchProductsParams) => {
  return useInfiniteQuery({
    queryKey: ["search-products", params],
    queryFn: ({ pageParam = 1 }) =>
      api.product.search({
        ...params,
        page: pageParam.toString(),
        inStock:
          params.inStock === "true" || params.inStock === "false"
            ? params.inStock
            : undefined,
      }),
    getNextPageParam: (lastPage, allPages) => {
      const nextPage = allPages.length + 1
      const meta = lastPage?.data?.meta
      return meta && meta.currentPage < meta.lastPage ? nextPage : undefined
    },
    initialPageParam: 1,
  })
}
