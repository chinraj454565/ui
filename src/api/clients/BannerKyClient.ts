import {
  CatalogBannerEntity,
  BannerPlatform,
  IBanner,
} from "@/modules/types/banner";
import { KyCrudClient } from "./templates/KyCrudClient";

export class BannerClient extends KyCrudClient<IBanner> {
  constructor() {
    super("store/banners");
  }

  async findByEntity(entity: CatalogBannerEntity, value: string) {
    return this.get<IBanner[]>(`/${entity}/slug/${value}`, {
      searchParams: { platform: BannerPlatform.WEB },
      next: {
        revalidate: 10,
        tags: ["banner"],
      },
    });
  }
}
