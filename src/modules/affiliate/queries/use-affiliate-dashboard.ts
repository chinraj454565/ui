"use client"

import { api } from "@/api"
import { useQuery } from "@tanstack/react-query"

export const useAffiliateDashboard = () => {
  return useQuery({
    queryKey: ["affiliate", "dashboard"],
    queryFn: async () => {
      const response = await api.affiliate.getDashboard()
      return response.data.data
    },
    retry: false,
  })
}
