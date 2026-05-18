import { BannerEntity, BannerPlatform, IBanner } from "@/modules/types/banner";
import { CrudClient } from "./templates/CrudClient";

type SlugBannerEntity =
  | BannerEntity.CATEGORY
  | BannerEntity.BRAND
  | BannerEntity.TAG
  | BannerEntity.INGREDIENT;

export class BannerClient extends CrudClient<IBanner> {
  constructor() {
<<<<<<< HEAD
    super("store/banners")
  }

  async findByEntity(entity: BannerEntity, value: string) {
    return this.get<IBanner>(`/${entity}/slug/${value}`, {
=======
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
>>>>>>> feat/vendor-login
      params: { platform: BannerPlatform.WEB },
    });
  }
}
