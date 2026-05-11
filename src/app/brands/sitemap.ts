import type { MetadataRoute } from "next";
import { BrandKyClient } from "@/api/clients/BrandKyClient";

const client = new BrandKyClient();
const PAGE_SIZE = 1000;

export async function generateSitemaps() {
  try {
    const r = await client.all({ limit: 1, page: 1 });
    const total = r.meta?.total ?? r.data?.length ?? 0;
    const count = Math.max(1, Math.ceil(total / PAGE_SIZE));
    return Array.from({ length: count }, (_, id) => ({ id }));
  } catch (err) {
    console.warn(
      "[brands sitemap] generateSitemaps failed, emitting empty sitemap:",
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
    const r = await client.all({ limit: PAGE_SIZE, page });
    const items = r.data ?? [];
    const BASE = process.env.NEXT_PUBLIC_BASE_URL!;
    return items
      .filter((b: any) => !!b?.handle)
      .map((b: any) => ({
        url: `${BASE}/brands/${b.handle}`,
        lastModified: b?.updatedAt ? new Date(b.updatedAt) : undefined,
      }));
  } catch (err) {
    console.warn(
      "[brands sitemap] sitemap fetch failed, emitting empty sitemap:",
      (err as any)?.message ?? err,
    );
    return [];
  }
}
