"use client"

import { AffiliateLink } from "@/modules/types/affiliate"
import { api } from "@/api"
import { IApiParams, IApiResponse } from "@/api/types"
import { useQuery } from "@tanstack/react-query"

export const useAffiliateLinks = (
  params?: IApiParams,
  options?: { enabled?: boolean }
) => {
  return useQuery<IApiResponse<AffiliateLink[]>>({
    queryKey: ["affiliate", "links", params],
    enabled: options?.enabled ?? true,
    queryFn: async () => {
      const response = await api.affiliate.getLinks(params)
      return response.data
    },
  })
}
