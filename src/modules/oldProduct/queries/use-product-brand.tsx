import { api } from "@/api"
import { useQuery } from "@tanstack/react-query"

export const useProductBrand = (handle: string) => {
  return useQuery({
    queryKey: ["product-brand", handle],
    queryFn: () => api.product.getBrand(handle),
  })
}
