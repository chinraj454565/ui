import { api } from "@/api";
import { useQuery } from "@tanstack/react-query";

type Listing = {
  slug: string;
  title: string;
};

export const useDynamicProductGroups = (groupSlug: string) => {
  return useQuery<Listing[]>({
    queryKey: ["dynamic-product-group", groupSlug],
    enabled: !!groupSlug,

    queryFn: async () => {
      const res = await api.dynamicProductListingGroups.findBySlug(groupSlug);
      return res?.data?.data?.listings ?? [];
    },
  });
};
