import { api } from "@/api"
import { useQuery } from "@tanstack/react-query"

const useAddresses = () => {
  return useQuery({
    queryKey: ["addresses"],
    queryFn: async () => {
      return await api.customer.addresses()
    },
  })
}

export default useAddresses
