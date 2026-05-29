import type { MetadataRoute } from "next";
import { CategoryClient } from "@/api/clients/CategoryClient";

const client = new CategoryClient();
const PAGE_SIZE = 500;

export async function generateSitemaps() {
  try {
    const r = await client.all({ limit: 1, page: 1 });
    const total = r.data?.meta?.total ?? r.data?.data?.length ?? 0;
    const count = Math.max(1, Math.ceil(total / PAGE_SIZE));
    return Array.from({ length: count }, (_, id) => ({ id }));
  } catch (err) {
    console.warn(
      "[product-category sitemap] generateSitemaps failed, emitting empty sitemap:",
      (err as any)?.message ?? err,
    );
    return [{ id: 0 }];
  }
}

export default async function sitemap({
  id,
}: {
  id: Promise<number>;
}): Promise<MetadataRoute.Sitemap> {
  const page = (await id) + 1;
  const BASE = process.env.NEXT_PUBLIC_BASE_URL!;
  try {
    const r = await client.all({ limit: PAGE_SIZE, page });
    const items = r.data?.data ?? [];
    return items
      .filter((c: any) => !!c?.handle)
      .map((c: any) => ({
        url: `${BASE}/product-category/${c.handle}`,
        lastModified: c?.updatedAt ? new Date(c.updatedAt) : undefined,
      }));
  } catch (err) {
    console.warn(
      "[product-category sitemap] page fetch failed, emitting empty sitemap:",
      (err as any)?.message ?? err,
    );
    return [];
  }
}
