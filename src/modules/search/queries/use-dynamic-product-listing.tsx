import { api } from "@/api";
import { IApiParams } from "@/api/types";
import { useQuery } from "@tanstack/react-query";

export const useDynamicProductListing = (slug: string) => {
 return useQuery({
    queryKey: ["dynamicProductListing", slug],
    queryFn: () => api.dynamicProductListing.findBySlug(slug),
  });
};
