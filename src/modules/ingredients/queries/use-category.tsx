import { api } from "@/api"
import { useQuery } from "@tanstack/react-query"

export const useCategory = (handler: string) => {
  const { data, isLoading } = useQuery({
    queryKey: ["category", handler],
    queryFn: () => api.category.one(handler),
  })
  console.log("data.data===================================", data)
  return {
    category: data?.data?.data,
    isLoading,
  }
}
