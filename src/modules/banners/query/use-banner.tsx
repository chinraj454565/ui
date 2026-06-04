import { BannerClient } from "@/api/clients/BannerClient"
import { CatalogBannerEntity } from "@/modules/types/banner"
import { useQuery } from "@tanstack/react-query"

export const useBanner = (entity: CatalogBannerEntity, value: string) => {
  const bannerClient = new BannerClient()
  return useQuery({
    queryKey: ["banner", entity, value],
    queryFn: () => bannerClient.findByEntity(entity, value),
  })
}
