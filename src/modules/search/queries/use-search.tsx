import { api } from "@/api"
import { ISearchProductsResponse } from "@/api/clients/ProductClient"
import { IApiResponse } from "@/api/types"
import { ISearchProductsParams } from "@/modules/types/search"
import { useQuery } from "@tanstack/react-query"
import { AxiosResponse } from "axios"
import { useEffect, useState } from "react"

export const useSearchProducts = (params: ISearchProductsParams) => {
  const [searchResult, setSearchResult] =
    useState<AxiosResponse<IApiResponse<ISearchProductsResponse>>>()
  const { data, isLoading, ...query } = useQuery({
    queryKey: ["search-products", params],
    queryFn: () => api.product.search(params),
    initialData: searchResult,
  })
  useEffect(() => {
    if (data) {
      setSearchResult(data)
    }
  }, [data])
  return { data: searchResult, isLoading, ...query }
}
