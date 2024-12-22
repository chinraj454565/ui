import { BannerClient } from "@/api/clients/BannerKyClient"
import { BannerEntity } from "@/modules/types/banner"

export const getBanner = async (entity: BannerEntity, value: string) => {
  const banner = await new BannerClient().findByEntity(entity, value)
  return banner
}
