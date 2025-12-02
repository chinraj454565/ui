import { api } from "@/api"
import { useQuery } from "@tanstack/react-query"

export const useIngredient = (handler: string) => {
  const { data, isLoading } = useQuery({
    queryKey: ["ingredient", handler],
    queryFn: () => api.ingredient.one(handler),
  })
  console.log("useIngredient data===================================", data)
  return {
    ingredient: data?.data?.data,
    isLoading,
  }
}

