import { useDynamicLink } from "@/modules/dynamic-link/queries/use-dynamic-link";
import { useMemo } from "react";

export const useDynamicFooterLinks = (
  slug: string,
  fallbackTitle: string
) => {
  const { data, isLoading } = useDynamicLink({ slug });
  const links = useMemo(() => data?.data?.links ?? [], [data?.data?.links]);
  const title = data?.data?.title || fallbackTitle;
  return { links, title, isLoading };
};
