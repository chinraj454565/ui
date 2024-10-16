import { api } from "@/api"
import { useQuery } from "@tanstack/react-query"

const useOrder = (orderId: string) => {
  return useQuery({
    queryKey: ["order", orderId],
    queryFn: async () => {
      // Fetch data here
      return await api.order.one(orderId)
    },
  })
}

export default useOrder
