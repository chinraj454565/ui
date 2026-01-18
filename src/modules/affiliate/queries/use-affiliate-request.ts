"use client"

import { api } from "@/api"
import { useQuery } from "@tanstack/react-query"

export const useAffiliateRequest = () => {
  return useQuery({
    queryKey: ["affiliate", "request"],
    queryFn: async () => {
      const response = await api.affiliate.getMyRequest()
      return response.data.data
    },
    retry: false,
  })
}
