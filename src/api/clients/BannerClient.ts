import { BannerEntity, BannerPlatform, IBanner } from "@/modules/types/banner";
import { CrudClient } from "./templates/CrudClient";

type SlugBannerEntity =
  | BannerEntity.CATEGORY
  | BannerEntity.BRAND
  | BannerEntity.TAG
  | BannerEntity.INGREDIENT;

export class BannerClient extends CrudClient<IBanner> {
  constructor() {
    super("store/banners");
  }

  private entityTypeMap = {
    [BannerEntity.CATEGORY]: "category",
    [BannerEntity.BRAND]: "brand",
    [BannerEntity.TAG]: "tag",
    [BannerEntity.INGREDIENT]: "ingredient",
  } as const;

  async findByEntity(entity: SlugBannerEntity, slug: string) {
    const entityType = this.entityTypeMap[entity];

    return this.get<IBanner[]>(`/${entityType}/slug/${encodeURIComponent(slug)}`, {
      params: { platform: BannerPlatform.WEB },
    });
  }
}
