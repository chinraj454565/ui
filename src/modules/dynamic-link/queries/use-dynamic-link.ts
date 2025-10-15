import { api } from "@/api";
import { useQuery } from "@tanstack/react-query";

interface UseDynamicLinkProps {
  slug: string;
  enabled?: boolean;
}

export const useDynamicLink = ({ slug, enabled = true }: UseDynamicLinkProps) => {
  return useQuery({
    queryKey: ["dynamic-link", slug],
    queryFn: async () => {
      const response = await api.dynamicLink.findBySlug(slug);
      return response.data;
    },
    enabled: enabled && !!slug,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

