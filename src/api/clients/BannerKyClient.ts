import { BannerEntity, IBanner } from "@/modules/types/banner"
import { KyCrudClient } from "./templates/KyCrudClient"

export class BannerClient extends KyCrudClient<IBanner> {
  constructor() {
    super("store/banner")
  }

  async findByEntity(entity: BannerEntity, value: string) {
    return this.get<IBanner>(`/by-entity/${entity}/${value}`)
  }
}
