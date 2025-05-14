import { api } from "@/api"
import { useQuery } from "@tanstack/react-query"

export const useAccountStatus = () => {
  return useQuery({
    queryKey: ["account-status"],
    queryFn: async () => {
      const response = await api.auth.getAccountStatus()
      return response.data?.data
    },
    // Only fetch when needed, not automatically
    enabled: false,
  })
}
