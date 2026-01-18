"use client"

import { api } from "@/api"
import { useQuery } from "@tanstack/react-query"

export const useAffiliateSettings = () => {
  return useQuery({
    queryKey: ["affiliate", "settings"],
    queryFn: async () => {
      const response = await api.affiliate.getSettings()
      return response.data.data
    },
    staleTime: 1000 * 60 * 60, // 1 hour
  })
}
