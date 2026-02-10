"use client"

import { api } from "@/api"
import { IApiParams } from "@/api/types"
import { useQuery } from "@tanstack/react-query"

export const useAffiliateLinks = (params?: IApiParams) => {
  return useQuery({
    queryKey: ["affiliate", "links", params],
    queryFn: async () => {
      const response = await api.affiliate.getLinks(params)
      return response.data.data
    },
  })
}
