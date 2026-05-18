import { api } from "@/api";
import { useQuery } from "@tanstack/react-query";
import { getAsset } from "@/libs/util";

interface UseDynamicLinkProps {
  slug: string;
  enabled?: boolean;
}

export const useDynamicLink = ({ slug, enabled = true }: UseDynamicLinkProps) => {
  return useQuery({
    queryKey: ["dynamic-link", slug],
    queryFn: async () => {
      const response = await api.dynamicLink.findBySlug(slug);
      const data = response.data;

      if (data?.links) {
        data.links = data.links.map((link: any) => ({
          ...link,
          image: link.image
            ? link.image.startsWith("http://") || link.image.startsWith("https://")
              ? link.image
              : getAsset(link.image)
            : "",
        }));
      }

      return data;
    },
    enabled: enabled && !!slug,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

