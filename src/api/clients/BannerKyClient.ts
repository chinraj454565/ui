import { BannerEntity, BannerPlatform, IBanner } from "@/modules/types/banner";
import { KyCrudClient } from "./templates/KyCrudClient";

export class BannerClient extends KyCrudClient<IBanner> {
  constructor() {
    super("store/banners");
  }

<<<<<<< HEAD
  async findByEntity(entity: BannerEntity, value: string) {
    return this.get<IBanner[]>(`/${entity}/slug/${value}`, {
      searchParams: { platform: BannerPlatform.WEB },
      next: {
        revalidate: 10,
        tags: ["banner"],
=======
  entityTypeMap = {
    [BannerEntity.CATEGORY]: "category",
    [BannerEntity.BRAND]: "brand",
    [BannerEntity.TAG]: "tag",
    [BannerEntity.INGREDIENT]: "ingredient",
  } as const;

  async findByEntity(
    entity:
      | BannerEntity.CATEGORY
      | BannerEntity.BRAND
      | BannerEntity.TAG
      | BannerEntity.INGREDIENT,
    slug: string,
  ) {
    const entityType = this.entityTypeMap[entity];

    return this.get<IBanner[]>(
      `/${entityType}/slug/${encodeURIComponent(slug)}`,
      {
        searchParams: { platform: BannerPlatform.WEB },
        next: {
          revalidate: 10,
          tags: [`banner/${entityType}/${slug}`, "banner"],
        },
>>>>>>> feat/vendor-login
      },
    );
  }
}
