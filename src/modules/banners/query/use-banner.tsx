import { BannerClient } from "@/api/clients/BannerClient"
import { BannerEntity } from "@/modules/types/banner"
import { useQuery } from "@tanstack/react-query"

export const useBanner = (entity: BannerEntity, value: string) => {
  const bannerClient = new BannerClient()
  return useQuery({
    queryKey: ["banner", entity, value],
    queryFn: () => bannerClient.findByEntity(entity, value),
  })
}
