import { api } from "@/api";
import { useQuery } from "@tanstack/react-query";

export const useIngredient = (handler: string) => {
  const { data, isLoading } = useQuery({
    queryKey: ["ingredient", handler],
    queryFn: async () => {
      const result = await api.ingredient.one(handler);
      return result;
    },
    enabled: !!handler,
  });

  return {
    ingredient: data?.data?.data,
    isLoading,
  };
};
