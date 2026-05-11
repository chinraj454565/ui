import type { MetadataRoute } from "next";
import { kyApi } from "@/api/ky-api";

const PAGE_SIZE = 2000;

export async function generateSitemaps() {
  try {
    const res = await kyApi.product.all({ limit: 1, page: 1 });
    const total = res.meta?.total ?? res.data?.length ?? 0;
    const count = Math.max(1, Math.ceil(total / PAGE_SIZE));
    return Array.from({ length: count }, (_, id) => ({ id }));
  } catch (err) {
    console.warn(
      "[product sitemap] generateSitemaps failed, emitting empty sitemap:",
      (err as any)?.message ?? err,
    );
    return [{ id: 0 }];
  }
}

export default async function sitemap({
  id,
}: {
  id: number;
}): Promise<MetadataRoute.Sitemap> {
  const page = id + 1;
  try {
    const res = await kyApi.product.all({ limit: PAGE_SIZE, page });
    const items = res.data ?? [];
    const BASE = process.env.NEXT_PUBLIC_BASE_URL!;
    return items
      .filter((p: any) => !!p?.handle)
      .map((p: any) => ({
        url: `${BASE}/product/${p.handle}`,
        lastModified: p?.updatedAt ? new Date(p.updatedAt) : undefined,
      }));
  } catch (err) {
    console.warn(
      "[product sitemap] sitemap fetch failed, emitting empty sitemap:",
      (err as any)?.message ?? err,
    );
    return [];
  }
}
