import {
  CatalogBannerEntity,
  BannerPlatform,
  IBanner,
} from "@/modules/types/banner";
import { CrudClient } from "./templates/CrudClient";

export class BannerClient extends CrudClient<IBanner> {
  constructor() {
    super("store/banners");
  }

  async findByEntity(entity: CatalogBannerEntity, value: string) {
    return this.get<IBanner[]>(`/${entity}/slug/${value}`, {
      params: { platform: BannerPlatform.WEB },
    });
  }
}
