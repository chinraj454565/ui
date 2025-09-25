import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const BASE = process.env.NEXT_PUBLIC_BASE_URL!;
  const STATIC: string[] = [
    "/",
    "/cart",
    "/categories",
    "/brands",
    "/rewards",
    "/sale",
    "/search",
    "/wish-list",
  ];
  const now = new Date();
  return STATIC.map((p) => ({ url: `${BASE}${p}`, lastModified: now }));
}
