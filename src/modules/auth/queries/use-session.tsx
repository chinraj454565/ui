import { api } from "@/api"
import { useQuery } from "@tanstack/react-query"

export const useSession = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["session"],
    queryFn: () => api.auth.session(),
    retry: false,
  })

  return {
    customer: data?.data?.data?.customer,
    isAuthenticated: !!data?.data?.data?.customer,
    isLoading,
  }
}
