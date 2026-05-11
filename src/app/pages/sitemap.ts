import type { MetadataRoute } from "next";
import { PageClient } from "@/api/clients/PageKyClient";
import { PageStatusEnum } from "@/modules/types/page";

const client = new PageClient();

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  try {
    const r = await client.all();
    const items = r.data ?? [];
    const BASE = process.env.NEXT_PUBLIC_BASE_URL!;
    return items
      .filter((p: any) => p?.status === PageStatusEnum.PUBLISHED)
      .map((p: any) => ({
        url: `${BASE}/${p.handle}`,
        lastModified: p?.updatedAt ? new Date(p.updatedAt) : undefined,
      }));
  } catch (err) {
    console.warn(
      "[pages sitemap] sitemap fetch failed, emitting empty sitemap:",
      (err as any)?.message ?? err,
    );
    return [];
  }
}
