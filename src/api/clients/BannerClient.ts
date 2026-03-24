import { BannerEntity, BannerPlatform, IBanner } from "@/modules/types/banner"
import { CrudClient } from "./templates/CrudClient"

export class BannerClient extends CrudClient<IBanner> {
  constructor() {
    super("store/banner")
  }

  async findByEntity(entity: BannerEntity, value: string) {
    return this.get<IBanner>(`/by-entity/${entity}/${value}`, {
      params: { platform: BannerPlatform.WEB },
    })
  }
}
