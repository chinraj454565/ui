// import { api } from "@/api";
// import { IApiParams } from "@/api/types";
// import { useQuery } from "@tanstack/react-query";

// export const useDynamicProductListing = (slug: string) => {
//  return useQuery({
//     queryKey: ["dynamicProductListing", slug],
//     queryFn: () => api.dynamicProductListing.findBySlug(slug),
//   });
// };

import { api } from "@/api";
import { useQuery } from "@tanstack/react-query";
export const useDynamicProductListing = (slug?: string) => {
  const query = useQuery({
    queryKey: ["dynamicProductListing", slug],
    enabled: !!slug,
    queryFn: () => api.dynamicProductListing.findBySlug(slug!),
  });

  return {
    ...query,
    isLoading: !slug ? true : query.isLoading,
  };
};

// import { api } from "@/api";
// import { useQuery } from "@tanstack/react-query";

// export const useDynamicProductListing = (slug?: string) => {
//   return useQuery({
//     queryKey: ["dynamicProductListing", slug],
//     enabled: !!slug, // 🚀 IMPORTANT FIX
//     queryFn: () => api.dynamicProductListing.findBySlug(slug!),
//   });
// };
