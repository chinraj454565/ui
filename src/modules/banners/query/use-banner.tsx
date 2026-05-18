import { BannerClient } from "@/api/clients/BannerClient"
import { BannerEntity } from "@/modules/types/banner"
import { useQuery } from "@tanstack/react-query"

type SlugBannerEntity =
  | BannerEntity.CATEGORY
  | BannerEntity.BRAND
  | BannerEntity.TAG
  | BannerEntity.INGREDIENT

export const useBanner = (entity: SlugBannerEntity, value: string) => {
  const bannerClient = new BannerClient()
  return useQuery({
    queryKey: ["banner", entity, value],
    queryFn: () => bannerClient.findByEntity(entity, value),
  })
}
