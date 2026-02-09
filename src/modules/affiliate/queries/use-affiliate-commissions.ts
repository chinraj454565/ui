"use client"

import { api } from "@/api"
import { IApiParams } from "@/api/types"
import { useQuery } from "@tanstack/react-query"

export const useAffiliateCommissions = (params?: IApiParams & { status?: string }) => {
  return useQuery({
    queryKey: ["affiliate", "commissions", params],
    queryFn: async () => {
      const response = await api.affiliate.getCommissions(params)
      return response.data.data
    },
  })
}
