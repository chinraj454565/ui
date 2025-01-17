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
        inStock: params.inStock === "true" ? "true" : "false",
      }),
    getNextPageParam: (lastPage, allPages) => {
      const nextPage = allPages.length + 1
      return lastPage?.data?.meta?.items
        ? lastPage?.data?.meta?.items < 20
          ? undefined
          : nextPage
        : undefined
    },
    initialPageParam: 1,
  })
}
